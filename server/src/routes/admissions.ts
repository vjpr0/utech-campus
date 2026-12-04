import { Router, type Request, type Response } from 'express';
import { dbAdapter } from '../db.js';
import { SCHOOL_META, parseOptionalSchoolFilter, parseSchoolParam } from '../schools.js';
import { apiCache } from '../utils/cache.js';
import { buildRegistrationsExcelBuffer } from '../utils/excelWorker.js';
import { requireAdminAuth } from '../middleware/auth.js';
import { createRateLimiter } from '../middleware/rateLimit.js';

export const admissionsRouter = Router();

const formSubmitRateLimit = createRateLimiter({
  keyPrefix: 'admissions-submit',
  windowSeconds: 10 * 60,
  maxRequests: 8,
  message: 'Bạn gửi biểu mẫu quá nhiều lần. Vui lòng thử lại sau ít phút.',
});

const exportRateLimit = createRateLimiter({
  keyPrefix: 'admissions-export',
  windowSeconds: 60,
  maxRequests: 4,
  message: 'Đang xuất tệp Excel quá nhanh. Vui lòng đợi 1 phút trước khi xuất lại.',
});

// POST new student registration (supports school: 'ctech' | 'utech' | 'thpt', defaults to 'ctech')
admissionsRouter.post('/register', formSubmitRateLimit, async (req: Request, res: Response) => {
  const { school, full_name, phone, email, major_interest, graduation_year, notes } = req.body as {
    school?: string;
    full_name?: string;
    phone?: string;
    email?: string;
    major_interest?: string;
    graduation_year?: string;
    notes?: string;
  };
  const parsedSchool = parseSchoolParam(school, 'ctech');

  if (!full_name || !phone || !email || !major_interest) {
    res.status(400).json({
      success: false,
      message: 'Vui lòng điền đầy đủ họ tên, số điện thoại, email và ngành học quan tâm!',
    });
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.trim())) {
    res.status(400).json({
      success: false,
      message: 'Địa chỉ Email không đúng định dạng!',
    });
    return;
  }

  if (phone.trim().replace(/\D/g, '').length < 9) {
    res.status(400).json({
      success: false,
      message: 'Số điện thoại không hợp lệ (cần ít nhất 9 chữ số)!',
    });
    return;
  }

  try {
    const result = await dbAdapter.createRegistration({
      school: parsedSchool,
      full_name: String(full_name).trim().slice(0, 120),
      phone: String(phone).trim().slice(0, 20),
      email: String(email).trim().slice(0, 120),
      major_interest: String(major_interest).trim().slice(0, 120),
      graduation_year: graduation_year ? String(graduation_year).trim().slice(0, 10) : '2026',
      notes: notes ? String(notes).trim().slice(0, 500) : '',
    });

    // O(1) namespace version bump (zero SCAN)
    await apiCache.bumpVersion('admissions:registrations');

    res.json({
      success: true,
      message: `Đăng ký tư vấn tuyển sinh thành công! Ban tư vấn ${SCHOOL_META[parsedSchool].shortName} sẽ liên hệ sớm nhất.`,
      data: { id: result.id, school: parsedSchool },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: (error as Error).message });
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
      const status = (error as { statusCode?: number }).statusCode === 503 ? 503 : 500;
      res.status(status).json({ success: false, message: (error as Error).message });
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
      res.status(500).json({ success: false, message: (error as Error).message });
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
      res.status(500).json({ success: false, message: (error as Error).message });
    }
  }
);

// POST contact inquiry message (supports school: 'ctech' | 'utech' | 'thpt', defaults to 'ctech')
admissionsRouter.post('/contact', formSubmitRateLimit, async (req: Request, res: Response) => {
  const { school, full_name, email, phone, subject, message } = req.body as {
    school?: string;
    full_name?: string;
    email?: string;
    phone?: string;
    subject?: string;
    message?: string;
  };
  const parsedSchool = parseSchoolParam(school, 'ctech');

  if (!full_name || !email || !subject || !message) {
    res.status(400).json({
      success: false,
      message: 'Vui lòng cung cấp đầy đủ họ tên, email, tiêu đề và nội dung tin nhắn!',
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
    res.status(500).json({ success: false, message: (error as Error).message });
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
    res.status(500).json({ success: false, message: (error as Error).message });
  }
});
