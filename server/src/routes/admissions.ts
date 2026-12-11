import { Router, type Request, type Response } from 'express';
import { dbAdapter } from '../db.js';
import { SCHOOL_META, parseOptionalSchoolFilter, parseSchoolParam } from '../schools.js';
import { apiCache } from '../utils/cache.js';
import { buildRegistrationsExcelBuffer } from '../utils/excelWorker.js';
import { sendInternalError } from '../utils/safeError.js';
import { requireAdminAuth } from '../middleware/auth.js';
import { checkRateLimitBucket, createRateLimiter } from '../middleware/rateLimit.js';

export const admissionsRouter = Router();

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Friendly IP limits so 50-100+ students sharing one school WiFi IP are never falsely blocked
const registerIpRateLimit = createRateLimiter({
  keyPrefix: 'admissions-register-ip',
  windowSeconds: 10 * 60,
  maxRequests: 80,
  message: 'Hệ thống đang tiếp nhận nhiều hồ sơ từ mạng này. Vui lòng thử lại sau ít phút.',
});

const contactIpRateLimit = createRateLimiter({
  keyPrefix: 'admissions-contact-ip',
  windowSeconds: 10 * 60,
  maxRequests: 30,
  message: 'Bạn gửi liên hệ quá nhiều lần. Vui lòng thử lại sau ít phút.',
});

const exportRateLimit = createRateLimiter({
  keyPrefix: 'admissions-export',
  windowSeconds: 60,
  maxRequests: 4,
  message: 'Đang xuất tệp Excel quá nhanh. Vui lòng đợi 1 phút trước khi xuất lại.',
});

/**
 * Normalize Vietnamese phone numbers (+84 / 84 prefix -> 0xxxxxxxxx, digits only).
 * Returns null if invalid.
 */
function normalizeVnPhone(raw: string): string | null {
  let digits = raw.trim().replace(/[\s.\-()]/g, '');
  if (digits.startsWith('+84')) {
    digits = `0${digits.slice(3)}`;
  } else if (digits.startsWith('84') && (digits.length === 11 || digits.length === 12)) {
    digits = `0${digits.slice(2)}`;
  }
  digits = digits.replace(/\D/g, '');
  if (!/^0[2-9]\d{8,9}$/.test(digits)) {
    return null;
  }
  return digits;
}

function sanitizeRefCode(raw?: unknown): string {
  if (typeof raw !== 'string') return '';
  return raw.trim().replace(/[^a-zA-Z0-9._-]/g, '').slice(0, 40);
}

function appendRefToNotes(notes: string, refCode: string): string {
  if (!refCode) return notes.slice(0, 500);
  const tag = `[REF:${refCode}]`;
  if (!notes) return tag;
  if (notes.includes(tag)) return notes.slice(0, 500);
  const maxNoteLen = Math.max(0, 500 - tag.length - 1);
  return `${notes.slice(0, maxNoteLen)} ${tag}`.trim();
}

// POST new student registration (supports school: 'ctech' | 'utech' | 'thpt', defaults to 'ctech')
admissionsRouter.post('/register', registerIpRateLimit, async (req: Request, res: Response) => {
  const { school, full_name, phone, email, major_interest, graduation_year, notes, ref_code, website } =
    req.body as {
      school?: string;
      full_name?: string;
      phone?: string;
      email?: string;
      major_interest?: string;
      graduation_year?: string;
      notes?: string;
      ref_code?: string;
      website?: string;
    };
  const parsedSchool = parseSchoolParam(school, 'ctech');

  // Invisible honeypot trap for automated form bots: return silent 200 without DB writes
  if (typeof website === 'string' && website.trim().length > 0) {
    res.json({
      success: true,
      message: `Đăng ký tư vấn tuyển sinh thành công! Ban tư vấn ${SCHOOL_META[parsedSchool].shortName} sẽ liên hệ sớm nhất.`,
      data: { id: 0, school: parsedSchool },
    });
    return;
  }

  const cleanName = typeof full_name === 'string' ? full_name.trim().slice(0, 120) : '';
  const cleanMajor = typeof major_interest === 'string' ? major_interest.trim().slice(0, 120) : '';
  const cleanEmail = typeof email === 'string' ? email.trim().slice(0, 120) : '';
  const rawPhone = typeof phone === 'string' ? phone : '';

  if (!cleanName || !rawPhone.trim() || !cleanMajor) {
    res.status(400).json({
      success: false,
      message: 'Vui lòng điền đầy đủ họ tên, số điện thoại và ngành học quan tâm!',
    });
    return;
  }

  if (cleanEmail.length > 0 && !EMAIL_REGEX.test(cleanEmail)) {
    res.status(400).json({
      success: false,
      message: 'Địa chỉ Email không đúng định dạng!',
    });
    return;
  }

  const normalizedPhone = normalizeVnPhone(rawPhone);
  if (!normalizedPhone) {
    res.status(400).json({
      success: false,
      message: 'Số điện thoại Việt Nam không hợp lệ (ví dụ: 0912345678)!',
    });
    return;
  }

  // Per-phone burst guard (protects backend while keeping shared school WiFi wide open)
  const phoneLimit = await checkRateLimitBucket({
    key: `rl:admissions-phone:${normalizedPhone}`,
    windowSeconds: 15 * 60,
    maxRequests: 4,
  });
  if (!phoneLimit.allowed) {
    res.setHeader('Retry-After', String(phoneLimit.retryAfter));
    res.status(429).json({
      success: false,
      message: `Số điện thoại này vừa gửi quá nhiều lượt. Vui lòng thử lại sau ${Math.ceil(phoneLimit.retryAfter / 60)} phút.`,
    });
    return;
  }

  const cleanRef = sanitizeRefCode(ref_code);
  const cleanNotes = appendRefToNotes(typeof notes === 'string' ? notes.trim() : '', cleanRef);
  const cleanGradYear = graduation_year ? String(graduation_year).trim().slice(0, 10) : '2026';

  try {
    // 10-minute dedup for weak mobile connections (double taps / retries)
    const existing = await dbAdapter.findRecentRegistration({
      school: parsedSchool,
      phone: normalizedPhone,
      major_interest: cleanMajor,
      withinMinutes: 10,
    });
    if (existing) {
      res.json({
        success: true,
        deduplicated: true,
        message: `Hồ sơ của bạn đã được hệ thống ghi nhận trước đó. Ban tư vấn ${SCHOOL_META[parsedSchool].shortName} sẽ liên hệ sớm nhất!`,
        data: { id: existing.id, school: parsedSchool },
      });
      return;
    }

    const result = await dbAdapter.createRegistration({
      school: parsedSchool,
      full_name: cleanName,
      phone: normalizedPhone,
      email: cleanEmail,
      major_interest: cleanMajor,
      graduation_year: cleanGradYear,
      notes: cleanNotes,
    });

    // O(1) namespace version bump (zero SCAN)
    await apiCache.bumpVersion('admissions:registrations');

    res.json({
      success: true,
      message: `Đăng ký tư vấn tuyển sinh thành công! Ban tư vấn ${SCHOOL_META[parsedSchool].shortName} sẽ liên hệ sớm nhất.`,
      data: { id: result.id, school: parsedSchool },
    });
  } catch (error) {
    sendInternalError(res, error, 'admissions:register');
  }
});

// GET export registrations to Excel file (offloaded to Worker Thread + Rate Limited)
admissionsRouter.get(
  '/registrations/export',
  requireAdminAuth,
  exportRateLimit,
  async (req: Request, res: Response) => {
    const schoolFilter = parseOptionalSchoolFilter(req.query.school);
    const filePrefix = schoolFilter ? SCHOOL_META[schoolFilter].excelFilePrefix : 'HAIPHONG_GROUP';
    try {
      const { rows } = await dbAdapter.getRegistrations({ maxRows: 5000, school: schoolFilter });
      const buffer = await buildRegistrationsExcelBuffer(rows);

      res.setHeader(
        'Content-Type',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      );
      res.setHeader(
        'Content-Disposition',
        `attachment; filename="${filePrefix}_Danh_Sach_Thi_Sinh_2026.xlsx"`
      );
      res.setHeader('Cache-Control', 'private, no-store');
      res.send(buffer);
    } catch (error) {
      sendInternalError(res, error, 'admissions:export');
    }
  }
);

// GET registrations (Admin, O(1) versioned Redis cache, supports optional ?school=ctech|utech|thpt)
admissionsRouter.get(
  '/registrations',
  requireAdminAuth,
  async (req: Request, res: Response) => {
    const { page, limit } = req.query;
    const schoolFilter = parseOptionalSchoolFilter(req.query.school);
    const schoolKey = schoolFilter || 'all';
    res.setHeader('Cache-Control', 'private, no-store');

    try {
      const ver = await apiCache.getVersion('admissions:registrations');

      if (page || limit) {
        const pageNum = Math.min(1000, Math.max(1, parseInt(String(page), 10) || 1));
        const limitNum = Math.max(1, Math.min(100, parseInt(String(limit), 10) || 20));
        const cacheKey = `admissions:registrations:v${ver}:s${schoolKey}:p${pageNum}:l${limitNum}`;

        const { data } = await apiCache.getOrSet(
          cacheKey,
          () => dbAdapter.getRegistrations({ page: pageNum, limit: limitNum, school: schoolFilter }),
          { l1TtlSec: 0, l2TtlSec: 15 }
        );

        const total = data.total ?? data.rows.length;
        res.json({
          success: true,
          data: data.rows,
          meta: {
            total,
            page: pageNum,
            limit: limitNum,
            totalPages: Math.ceil(total / limitNum),
          },
        });
        return;
      }

      const { data } = await apiCache.getOrSet(
        `admissions:registrations:v${ver}:s${schoolKey}:all`,
        () => dbAdapter.getRegistrations({ maxRows: 500, school: schoolFilter }),
        { l1TtlSec: 0, l2TtlSec: 15 }
      );
      res.json({ success: true, data: data.rows });
    } catch (error) {
      sendInternalError(res, error, 'admissions:registrations');
    }
  }
);

// PUT update registration status (Admin)
admissionsRouter.put(
  '/registrations/:id/status',
  requireAdminAuth,
  async (req: Request, res: Response) => {
    const id = parseInt(String(req.params.id), 10);
    const { status } = req.body as { status?: string };
    const normalizedStatus = typeof status === 'string' ? status.trim().toUpperCase() : '';
    const ALLOWED_STATUSES = new Set(['NEW', 'CONTACTED', 'COMPLETED']);

    if (!Number.isFinite(id) || id <= 0 || !ALLOWED_STATUSES.has(normalizedStatus)) {
      res.status(400).json({ success: false, message: 'Mã hồ sơ hoặc trạng thái không hợp lệ' });
      return;
    }

    try {
      await dbAdapter.updateRegistrationStatus(id, normalizedStatus);
      await apiCache.bumpVersion('admissions:registrations');
      res.json({ success: true, message: 'Cập nhật trạng thái thành công' });
    } catch (error) {
      sendInternalError(res, error, 'admissions:updateStatus');
    }
  }
);

// POST contact inquiry message (supports school: 'ctech' | 'utech' | 'thpt', defaults to 'ctech')
admissionsRouter.post('/contact', contactIpRateLimit, async (req: Request, res: Response) => {
  const { school, full_name, email, phone, subject, message, website } = req.body as {
    school?: string;
    full_name?: string;
    email?: string;
    phone?: string;
    subject?: string;
    message?: string;
    website?: string;
  };
  const parsedSchool = parseSchoolParam(school, 'ctech');

  if (typeof website === 'string' && website.trim().length > 0) {
    res.json({
      success: true,
      message: `Cảm ơn bạn đã liên hệ với ${SCHOOL_META[parsedSchool].shortName}. Bộ phận hỗ trợ sẽ phản hồi trong 24 giờ làm việc.`,
      data: { id: 0, school: parsedSchool },
    });
    return;
  }

  if (!full_name || !email || !subject || !message) {
    res.status(400).json({
      success: false,
      message: 'Vui lòng cung cấp đầy đủ họ tên, email, tiêu đề và nội dung tin nhắn!',
    });
    return;
  }

  if (!EMAIL_REGEX.test(String(email).trim())) {
    res.status(400).json({
      success: false,
      message: 'Địa chỉ Email không đúng định dạng!',
    });
    return;
  }

  try {
    const result = await dbAdapter.createContact({
      school: parsedSchool,
      full_name: String(full_name).trim().slice(0, 120),
      email: String(email).trim().slice(0, 120),
      phone: phone ? String(phone).trim().slice(0, 20) : '',
      subject: String(subject).trim().slice(0, 150),
      message: String(message).trim().slice(0, 1500),
    });

    await apiCache.bumpVersion('admissions:contacts');

    res.json({
      success: true,
      message: `Cảm ơn bạn đã liên hệ với ${SCHOOL_META[parsedSchool].shortName}. Bộ phận hỗ trợ sẽ phản hồi trong 24 giờ làm việc.`,
      data: { id: result.id, school: parsedSchool },
    });
  } catch (error) {
    sendInternalError(res, error, 'admissions:contact');
  }
});

// GET contacts (Admin, O(1) versioned Redis cache, supports optional ?school=ctech|utech|thpt)
admissionsRouter.get('/contacts', requireAdminAuth, async (req: Request, res: Response) => {
  const { page, limit } = req.query;
  const schoolFilter = parseOptionalSchoolFilter(req.query.school);
  const schoolKey = schoolFilter || 'all';
  res.setHeader('Cache-Control', 'private, no-store');

  try {
    const ver = await apiCache.getVersion('admissions:contacts');

    if (page || limit) {
      const pageNum = Math.min(1000, Math.max(1, parseInt(String(page), 10) || 1));
      const limitNum = Math.max(1, Math.min(100, parseInt(String(limit), 10) || 20));
      const cacheKey = `admissions:contacts:v${ver}:s${schoolKey}:p${pageNum}:l${limitNum}`;

      const { data } = await apiCache.getOrSet(
        cacheKey,
        () => dbAdapter.getContacts({ page: pageNum, limit: limitNum, school: schoolFilter }),
        { l1TtlSec: 0, l2TtlSec: 15 }
      );

      const total = data.total ?? data.rows.length;
      res.json({
        success: true,
        data: data.rows,
        meta: {
          total,
          page: pageNum,
          limit: limitNum,
          totalPages: Math.ceil(total / limitNum),
        },
      });
      return;
    }

    const { data } = await apiCache.getOrSet(
      `admissions:contacts:v${ver}:s${schoolKey}:all`,
      () => dbAdapter.getContacts({ maxRows: 500, school: schoolFilter }),
      { l1TtlSec: 0, l2TtlSec: 15 }
    );
    res.json({ success: true, data: data.rows });
  } catch (error) {
    sendInternalError(res, error, 'admissions:contacts');
  }
});
