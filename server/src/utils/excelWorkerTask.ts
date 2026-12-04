import { parentPort, workerData } from 'node:worker_threads';
import * as XLSX from 'xlsx';

/**
 * Prevent CSV/Excel Formula Injection by prefixing dangerous leading characters with an apostrophe.
 */
export function sanitizeExcelCell(val: unknown): string {
  const str = String(val ?? '').replace(/\0/g, '');
  if (/^\s*[=+\-@\t\r]/.test(str)) {
    return `'${str}`;
  }
  return str;
}

const SCHOOL_LABELS: Record<string, string> = {
  ctech: 'CTECH',
  utech: 'UTECH',
  thpt: 'THPT Hà Nội',
};

export function generateRegistrationsXlsxBytes(rows: Record<string, unknown>[]): Uint8Array {
  const excelData = rows.map((r) => {
    const rawSchool = typeof r.school === 'string' ? r.school.toLowerCase() : 'ctech';
    return {
      'Mã hồ sơ': r.id,
      'Đơn vị / Trường': SCHOOL_LABELS[rawSchool] || 'CTECH',
      'Họ và tên thí sinh': sanitizeExcelCell(r.full_name),
      'Số điện thoại / Zalo': sanitizeExcelCell(r.phone),
      'Địa chỉ Email': sanitizeExcelCell(r.email),
      'Ngành quan tâm': sanitizeExcelCell(r.major_interest),
      'Năm tốt nghiệp THPT': sanitizeExcelCell(r.graduation_year),
      'Ghi chú': sanitizeExcelCell(r.notes),
      'Trạng thái':
        r.status === 'NEW'
          ? 'Mới tiếp nhận'
          : r.status === 'CONTACTED'
            ? 'Đang tư vấn'
            : 'Hoàn tất',
      'Thời gian đăng ký': new Date(String(r.created_at)).toLocaleString('vi-VN'),
    };
  });

  const worksheet = XLSX.utils.json_to_sheet(excelData);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Danh_Sach_Thi_Sinh');

  worksheet['!cols'] = [
    { wch: 10 },
    { wch: 16 },
    { wch: 25 },
    { wch: 18 },
    { wch: 28 },
    { wch: 30 },
    { wch: 15 },
    { wch: 35 },
    { wch: 16 },
    { wch: 22 },
  ];

  const buf = XLSX.write(workbook, { type: 'buffer', bookType: 'xlsx' }) as Buffer;
  return new Uint8Array(buf);
}

if (parentPort) {
  const payload = workerData as { rows: Record<string, unknown>[] };
  const bytes = generateRegistrationsXlsxBytes(payload?.rows || []);
  parentPort.postMessage(bytes);
}
