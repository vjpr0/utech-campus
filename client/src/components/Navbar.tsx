import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { GraduationCap, ArrowUpRight, Menu, X } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="sk-header-shell">
      <header className={`sk-floating-nav ${scrolled ? 'scrolled' : ''}`}>
        <div className="sk-nav-inner">
          <Link to="/salekit" className="brand" onClick={() => setMobileOpen(false)}>
            <div className="brand-logo-icon" style={{ fontSize: '1rem', letterSpacing: '-0.03em' }}>
              HP
            </div>
            <div className="brand-text">
              <strong>HẢI PHONG</strong>
              <small>EDUCATION ECOSYSTEM · THPT HÀ NỘI · CTECH · UTECH</small>
            </div>
          </Link>

          <nav className={`sk-nav-menu ${mobileOpen ? 'open' : ''}`} aria-label="Điều hướng chính">
            <NavLink to="/salekit" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`} end onClick={() => setMobileOpen(false)}>
              Hệ sinh thái
            </NavLink>
            <NavLink to="/salekit/flipbook" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`} onClick={() => setMobileOpen(false)}>
              Ấn phẩm 3D
            </NavLink>
            <NavLink to="/nganh-dao-tao" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`} onClick={() => setMobileOpen(false)}>
              Ngành đào tạo
            </NavLink>
            <NavLink to="/tuyen-sinh" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`} onClick={() => setMobileOpen(false)}>
              Tuyển sinh
            </NavLink>
            <NavLink to="/hop-tac" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`} onClick={() => setMobileOpen(false)}>
              Hợp tác
            </NavLink>
            <NavLink to="/lien-he" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`} onClick={() => setMobileOpen(false)}>
              Liên hệ
            </NavLink>
          </nav>

          <div className="sk-nav-right">
            <Link to="/dao-tao" className="sk-staff-link" title="Khu vực đào tạo cán bộ tuyển sinh" onClick={() => setMobileOpen(false)}>
              <GraduationCap size={15} />
              <span>Cổng cán bộ</span>
            </Link>
            <Link to="/dang-ky" className="btn btn-primary btn-sm" onClick={() => setMobileOpen(false)}>
              <span>Đăng ký tư vấn</span>
              <ArrowUpRight size={15} />
            </Link>
            <button
              type="button"
              className="sk-mobile-toggle"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label="Mở menu điều hướng"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={22} color="#073f30" /> : <Menu size={22} color="#073f30" />}
            </button>
          </div>
        </div>
      </header>
    </div>
  );
};
