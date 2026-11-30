import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Globe, ShieldCheck } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand" style={{ marginBottom: '18px' }}>
              <div className="brand-logo-icon">U</div>
              <div className="brand-text">
                <strong style={{ color: '#ffffff' }}>UTECH</strong>
                <small style={{ color: '#c7ded2' }}>ĐẠI HỌC KỸ THUẬT – CÔNG NGHỆ BÁCH KHOA</small>
              </div>
            </div>
            <p style={{ color: '#a3beaf', fontSize: '0.92rem', marginBottom: '20px' }}>
              Trường Đại học Kỹ thuật – Công nghệ Bách Khoa tiên phong đào tạo thế hệ kỹ sư và chuyên gia công nghệ dẫn dắt chuyển đổi số và đổi mới sáng tạo quốc gia.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.88rem', color: '#c7ded2' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <MapPin size={16} color="#f9c640" /> Khu Công nghệ cao, TP. Hồ Chí Minh
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Phone size={16} color="#f9c640" /> Hotline tuyển sinh: 1900 888 999
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Mail size={16} color="#f9c640" /> Email: tuyensinh@utech.edu.vn
              </span>
            </div>
          </div>

          <div>
            <h4>Về UTECH</h4>
            <Link to="/gioi-thieu">Giới thiệu tổng quan</Link>
            <Link to="/khoa-vien">Cơ cấu Khoa – Viện</Link>
            <Link to="/nghien-cuu">Nghiên cứu & Chuyển giao</Link>
            <Link to="/he-sinh-thai">Hệ sinh thái Bách Khoa</Link>
            <Link to="/doi-song-sinh-vien">Đời sống sinh viên</Link>
          </div>

          <div>
            <h4>Đào tạo & Tuyển sinh</h4>
            <Link to="/nganh-dao-tao">Danh mục ngành đào tạo</Link>
            <Link to="/tuyen-sinh">Đề án tuyển sinh 2026</Link>
            <Link to="/dang-ky">Đăng ký tư vấn trực tuyến</Link>
            <Link to="/nganh-dao-tao/tri-tue-nhan-tao">Trí tuệ nhân tạo & Data</Link>
            <Link to="/nganh-dao-tao/ky-thuat-dien-dien-tu">Vi mạch bán dẫn</Link>
          </div>

          <div>
            <h4>Kết nối & Hợp tác</h4>
            <Link to="/hop-tac">Mạng lưới doanh nghiệp</Link>
            <Link to="/tin-tuc">Tin tức & Sự kiện</Link>
            <Link to="/lien-he">Thông tin liên hệ</Link>
            <Link to="/admin">Cổng quản trị nội bộ</Link>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Trường Đại học Kỹ thuật – Công nghệ Bách Khoa (UTECH). Bản quyền đã được bảo hộ.</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <ShieldCheck size={16} color="#f9c640" /> Phát triển bởi Ban Công nghệ Thông tin UTECH
          </span>
        </div>
      </div>
    </footer>
  );
};
