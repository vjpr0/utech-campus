import { MOCK_TAG } from './config.mjs';

const SURNAMES = [
  'Nguyễn', 'Trần', 'Lê', 'Phạm', 'Hoàng', 'Huỳnh', 'Phan', 'Vũ',
  'Võ', 'Đặng', 'Bùi', 'Đỗ', 'Hồ', 'Ngô', 'Dương', 'Lý',
];

const MIDDLE_NAMES = [
  'Văn', 'Thị', 'Minh', 'Quốc', 'Gia', 'Thanh', 'Đức', 'Anh', 'Hoàng', 'Ngọc',
];

const FIRST_NAMES = [
  'An', 'Bình', 'Cường', 'Dũng', 'Hùng', 'Huy', 'Khang', 'Khánh',
  'Linh', 'Long', 'Nam', 'Ngân', 'Nhi', 'Phong', 'Phúc', 'Quân',
  'Sơn', 'Thảo', 'Trang', 'Tuấn', 'Tùng', 'Vinh', 'Vy', 'Yến',
];

export const CTECH_MAJORS = [
  'Công nghệ thông tin',
  'Ứng dụng phần mềm',
  'Thiết kế đồ họa',
  'Công nghệ ô tô',
  'Công nghệ kỹ thuật điện, điện tử',
  'Kỹ thuật điều khiển và tự động hóa',
  'Công nghệ vi mạch bán dẫn',
  'Cơ điện tử',
  'Kỹ thuật máy lạnh và điều hòa không khí',
  'Quản trị kinh doanh',
  'Digital Marketing',
  'Thương mại điện tử',
  'Logistics và quản lý chuỗi cung ứng',
  'Kế toán doanh nghiệp',
  'Tài chính ngân hàng',
  'Quản trị khách sạn',
  'Quản trị dịch vụ du lịch và lữ hành',
  'Hướng dẫn du lịch',
  'Kỹ thuật chế biến món ăn',
  'Truyền thông đa phương tiện',
  'Điều dưỡng',
  'Dược',
  'Chăm sóc sắc đẹp',
  'Tạo mẫu và chăm sóc sắc đẹp',
  'Ngôn ngữ Anh',
  'Tiếng Anh',
  'Tiếng Trung Quốc',
  'Tiếng Hàn Quốc',
  'Tiếng Nhật',
  'Tiếng Đức',
  'Kỹ thuật xây dựng',
  'Kiến trúc',
  'Quản lý đất đai',
  'Nông nghiệp công nghệ cao',
];

export const REALISTIC_SEARCH_QUERIES = [
  'o to',
  'cong nghe',
  'ban dan',
  'dieu duong',
  'tieng nhat',
  'lap trinh',
  'dien tu',
  'du lich',
  'marketing',
  'xay dung',
  'co khi',
  'ke toan',
  'logistics',
  'tieng han',
  'tham my',
  'Công nghệ thông tin',
  'vi mach',
  'tu dong hoa',
  'am thuc',
  'kien truc',
];

export const READ_PATHS = [
  '/api/majors',
  '/api/news',
  '/api/lecturers',
  '/api/reviews',
  '/api/settings',
];

const GRADUATION_YEARS = ['2024', '2025', '2026', '2027'];

function pickRandom(list) {
  return list[Math.floor(Math.random() * list.length)];
}

export function generateFullName() {
  return `${pickRandom(SURNAMES)} ${pickRandom(MIDDLE_NAMES)} ${pickRandom(FIRST_NAMES)}`;
}

export function generatePhone(seedIdx = Math.floor(Math.random() * 1_000_000)) {
  const prefixes = ['090', '091', '093', '096', '097', '098', '032', '035', '038', '086'];
  const prefix = prefixes[seedIdx % prefixes.length];
  const tail = String((1_000_000 + ((seedIdx * 7919) % 8_999_999))).padStart(7, '0');
  return `${prefix}${tail}`;
}

export function generateRegistration(idx = 0) {
  const fullName = generateFullName();
  const suffix = `${idx}_${Math.floor(Math.random() * 10000)}`;
  return {
    full_name: fullName,
    phone: generatePhone(idx + Math.floor(Math.random() * 500)),
    email: `loadtest.sv.${suffix}@ctech-mock.edu.vn`,
    major_interest: pickRandom(CTECH_MAJORS),
    graduation_year: pickRandom(GRADUATION_YEARS),
    notes: `${MOCK_TAG} Ho so gia lap kiem thu chiu tai #${idx}`,
  };
}

export function generateContact(idx = 0) {
  const fullName = generateFullName();
  const suffix = `${idx}_${Math.floor(Math.random() * 10000)}`;
  return {
    full_name: fullName,
    email: `loadtest.ph.${suffix}@ctech-mock.edu.vn`,
    phone: generatePhone(idx + 1000),
    subject: `${MOCK_TAG} Tu van tuyen sinh dot ${idx % 5 + 1}`,
    message: `Noi dung lien he gia lap phuc vu do hieu nang he thong (${MOCK_TAG}) #${idx}.`,
  };
}

export function pickSearchQuery() {
  // 20% random noise queries to verify anti-cache-pollution protections
  if (Math.random() < 0.2) {
    const rand = Math.random().toString(36).slice(2, 8);
    return `zzz_noise_${rand}`;
  }
  return pickRandom(REALISTIC_SEARCH_QUERIES);
}

export function pickReadPath() {
  return pickRandom(READ_PATHS);
}
