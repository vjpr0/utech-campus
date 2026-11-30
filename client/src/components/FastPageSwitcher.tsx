import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Layers } from 'lucide-react';

const PAGES = [
  { path: '/salekit', label: '🚀 [NỀN MÓNG MỚI] Salekit Hệ sinh thái Hải Phong (Dual-Mode)' },
  { path: '/salekit/flipbook', label: '📖 [NỀN MÓNG MỚI] Thư viện Sách lật 3D Tương tác (3 Cuốn mẫu)' },
  { path: '/', label: '1. Trang chủ (Home)' },
  { path: '/gioi-thieu', label: '2. Giới thiệu UTECH (About)' },
  { path: '/nganh-dao-tao', label: '3. Ngành đào tạo (Majors List)' },
  { path: '/nganh-dao-tao/cong-nghe-thong-tin', label: '4. Chi tiết ngành mẫu (Major Detail)' },
  { path: '/tuyen-sinh', label: '5. Tuyển sinh 2026 (Admissions)' },
  { path: '/dang-ky', label: '6. Đăng ký tư vấn trực tuyến (Register Form)' },
  { path: '/tin-tuc', label: '7. Tin tức – Sự kiện (News List)' },
  { path: '/tin-tuc/utech-cong-bo-chi-tieu-tuyen-sinh-2026', label: '8. Chi tiết bài viết (Post Detail)' },
  { path: '/khoa-vien', label: '9. Danh sách Khoa – Viện (Faculties)' },
  { path: '/khoa-vien/khoa-cong-nghe-thong-tin', label: '10. Chi tiết Khoa mẫu (Faculty Detail)' },
  { path: '/nghien-cuu', label: '11. Nghiên cứu & Đổi mới sáng tạo (Research)' },
  { path: '/hop-tac', label: '12. Hợp tác & Doanh nghiệp (Partners)' },
  { path: '/doi-song-sinh-vien', label: '13. Đời sống sinh viên (Student Life)' },
  { path: '/he-sinh-thai', label: '14. Hệ sinh thái Bách Khoa (Ecosystem)' },
  { path: '/lien-he', label: '15. Liên hệ & Campus (Contact)' },
  { path: '/admin', label: '⭐ Trang quản trị hồ sơ tuyển sinh (Admin)' }
];

export const FastPageSwitcher: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="fast-switcher">
      <div className="container">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#073f30', fontWeight: 700 }}>
          <Layers size={16} color="#08734d" />
          <span>Bộ điều hướng 15 trang mẫu:</span>
        </div>
        <select 
          value={location.pathname} 
          onChange={(e) => navigate(e.target.value)}
          aria-label="Chọn trang mẫu để xem nhanh"
        >
          {PAGES.map((p) => (
            <option key={p.path} value={p.path}>
              {p.label}
            </option>
          ))}
        </select>
        <span style={{ fontSize: '0.8rem', color: '#62766b' }}>
          Đường dẫn hiện tại: <code style={{ background: '#ffffff', padding: '2px 8px', borderRadius: '4px', border: '1px solid #c2dbcd' }}>{location.pathname}</code>
        </span>
      </div>
    </div>
  );
};
