import { Router, Request, Response } from 'express';
import * as XLSX from 'xlsx';
import { db } from '../db.js';
import { apiCache } from '../utils/cache.js';

export const admissionsRouter = Router();

// Prepared Statements for high performance
const insertRegistrationStmt = db.prepare(`
  INSERT INTO registrations (full_name, phone, email, major_interest, graduation_year, notes, status, created_at)
  VALUES (?, ?, ?, ?, ?, ?, 'NEW', ?)
`);

const insertContactStmt = db.prepare(`
  INSERT INTO contacts (full_name, email, phone, subject, message, created_at)
  VALUES (?, ?, ?, ?, ?, ?)
`);

const updateRegistrationStatusStmt = db.prepare(`
  UPDATE registrations SET status = ? WHERE id = ?
`);

const countRegistrationsStmt = db.prepare('SELECT COUNT(*) as total FROM registrations');
const countContactsStmt = db.prepare('SELECT COUNT(*) as total FROM contacts');

// POST new student registration
admissionsRouter.post('/register', (req: Request, res: Response) => {
  const { full_name, phone, email, major_interest, graduation_year, notes } = req.body;

  if (!full_name || !phone || !email || !major_interest) {
    return res.status(400).json({
      success: false,
      message: 'Vui lòng điền đầy đủ họ tên, số điện thoại, email và ngành học quan tâm!'
    });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.trim())) {
    return res.status(400).json({
      success: false,
      message: 'Địa chỉ Email không đúng định dạng!'
    });
  }

  if (phone.trim().replace(/\D/g, '').length < 9) {
    return res.status(400).json({
      success: false,
      message: 'Số điện thoại không hợp lệ (cần ít nhất 9 chữ số)!'
    });
  }

  try {
    const createdAt = new Date().toISOString();
    const result = insertRegistrationStmt.run(
      full_name.trim(),
      phone.trim(),
      email.trim(),
      major_interest.trim(),
      graduation_year ? graduation_year.trim() : '2026',
      notes ? notes.trim() : '',
      createdAt
    );

    apiCache.invalidate('admissions:registrations');

    res.json({
      success: true,
      message: 'Đăng ký tư vấn tuyển sinh thành công! Ban tư vấn UTECH sẽ liên hệ sớm nhất.',
      data: { id: result.lastInsertRowid }
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET export registrations to Excel file
admissionsRouter.get('/registrations/export', (_req: Request, res: Response) => {
  try {
    const rows = db.prepare('SELECT * FROM registrations ORDER BY id DESC').all() as any[];

    const excelData = rows.map(r => ({
      'Mã hồ sơ': r.id,
      'Họ và tên thí sinh': r.full_name,
      'Số điện thoại / Zalo': r.phone,
      'Địa chỉ Email': r.email,
      'Ngành quan tâm': r.major_interest,
      'Năm tốt nghiệp THPT': r.graduation_year,
      'Ghi chú': r.notes || '',
      'Trạng thái': r.status === 'NEW' ? 'Mới tiếp nhận' : r.status === 'CONTACTED' ? 'Đang tư vấn' : 'Hoàn tất',
      'Thời gian đăng ký': new Date(r.created_at).toLocaleString('vi-VN')
    }));

    const worksheet = XLSX.utils.json_to_sheet(excelData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Thi_Sinh_UTECH');

    worksheet['!cols'] = [
      { wch: 10 }, { wch: 25 }, { wch: 18 }, { wch: 28 }, { wch: 30 }, { wch: 15 }, { wch: 35 }, { wch: 16 }, { wch: 22 }
    ];

    const buffer = XLSX.write(workbook, { type: 'buffer', bookType: 'xlsx' });

    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', 'attachment; filename="UTECH_Danh_Sach_Thi_Sinh_2026.xlsx"');
    res.send(buffer);
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET registrations (with optional pagination & cache)
admissionsRouter.get('/registrations', (req: Request, res: Response) => {
  const { page, limit } = req.query;

  try {
    if (page || limit) {
      const pageNum = Math.max(1, parseInt(String(page)) || 1);
      const limitNum = Math.max(1, Math.min(100, parseInt(String(limit)) || 20));
      const offset = (pageNum - 1) * limitNum;

      const totalRow = countRegistrationsStmt.get() as { total: number };
      const rows = db.prepare('SELECT * FROM registrations ORDER BY id DESC LIMIT ? OFFSET ?').all(limitNum, offset);

      return res.json({
        success: true,
        data: rows,
        meta: {
          total: totalRow.total,
          page: pageNum,
          limit: limitNum,
          totalPages: Math.ceil(totalRow.total / limitNum)
        }
      });
    }

    // Default without pagination (fully backward compatible)
    const rows = db.prepare('SELECT * FROM registrations ORDER BY id DESC').all();
    res.json({ success: true, data: rows });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// PUT update registration status (Admin)
admissionsRouter.put('/registrations/:id/status', (req: Request, res: Response) => {
  const { id } = req.params;
  const { status } = req.body;
  try {
    updateRegistrationStatusStmt.run(String(status), String(id));
    apiCache.invalidate('admissions:registrations');
    res.json({ success: true, message: 'Cập nhật trạng thái thành công' });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// POST contact inquiry message
admissionsRouter.post('/contact', (req: Request, res: Response) => {
  const { full_name, email, phone, subject, message } = req.body;

  if (!full_name || !email || !subject || !message) {
    return res.status(400).json({
      success: false,
      message: 'Vui lòng cung cấp đầy đủ họ tên, email, tiêu đề và nội dung tin nhắn!'
    });
  }

  try {
    const createdAt = new Date().toISOString();
    const result = insertContactStmt.run(
      full_name.trim(),
      email.trim(),
      phone ? phone.trim() : '',
      subject.trim(),
      message.trim(),
      createdAt
    );

    apiCache.invalidate('admissions:contacts');

    res.json({
      success: true,
      message: 'Cảm ơn bạn đã liên hệ với UTECH. Bộ phận hỗ trợ sẽ phản hồi trong 24 giờ làm việc.',
      data: { id: result.lastInsertRowid }
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET contacts (for Admin)
admissionsRouter.get('/contacts', (req: Request, res: Response) => {
  const { page, limit } = req.query;

  try {
    if (page || limit) {
      const pageNum = Math.max(1, parseInt(String(page)) || 1);
      const limitNum = Math.max(1, Math.min(100, parseInt(String(limit)) || 20));
      const offset = (pageNum - 1) * limitNum;

      const totalRow = countContactsStmt.get() as { total: number };
      const rows = db.prepare('SELECT * FROM contacts ORDER BY id DESC LIMIT ? OFFSET ?').all(limitNum, offset);

      return res.json({
        success: true,
        data: rows,
        meta: {
          total: totalRow.total,
          page: pageNum,
          limit: limitNum,
          totalPages: Math.ceil(totalRow.total / limitNum)
        }
      });
    }

    const rows = db.prepare('SELECT * FROM contacts ORDER BY id DESC').all();
    res.json({ success: true, data: rows });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});
