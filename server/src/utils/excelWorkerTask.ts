import { parentPort, workerData } from 'node:worker_threads';
import * as XLSX from 'xlsx';

export function generateRegistrationsXlsxBytes(rows: Record<string, unknown>[]): Uint8Array {
  const excelData = rows.map((r) => ({
    'Mã hồ sơ': r.id,
    'Họ và tên thí sinh': r.full_name,
    'Số điện thoại / Zalo': r.phone,
    'Địa chỉ Email': r.email,
    'Ngành quan tâm': r.major_interest,
    'Năm tốt nghiệp THPT': r.graduation_year,
    'Ghi chú': (r.notes as string) || '',
    'Trạng thái':
      r.status === 'NEW'
        ? 'Mới tiếp nhận'
        : r.status === 'CONTACTED'
          ? 'Đang tư vấn'
          : 'Hoàn tất',
    'Thời gian đăng ký': new Date(String(r.created_at)).toLocaleString('vi-VN'),
  }));

  const worksheet = XLSX.utils.json_to_sheet(excelData);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Thi_Sinh_CTECH');

  worksheet['!cols'] = [
    { wch: 10 },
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
