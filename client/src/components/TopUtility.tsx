import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, Award, MapPin } from 'lucide-react';

export const TopUtility: React.FC = () => {
  return (
    <div className="top-utility">
      <div className="container">
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Award size={14} color="#f9c640" /> Hệ sinh thái Giáo dục Hải Phong Group (THPT Hà Nội · CTECH · UTECH)
          </span>
          <span style={{ opacity: 0.6 }}>|</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <MapPin size={14} /> 60 QL1A, Thường Tín, Hà Nội
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <a href="tel:0986301916" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Phone size={13} color="#f9c640" /> Hotline: 0986 301 916
          </a>
          <Link to="/salekit" style={{ color: '#9de5bf', fontWeight: 'bold' }}>Salekit Dual-Mode</Link>
          <Link to="/salekit/flipbook">Sách lật 3D</Link>
          <Link to="/dang-ky">Tư vấn tuyển sinh</Link>
          <Link to="/admin" style={{ color: '#f9c640', fontWeight: 'bold' }}>Quản trị</Link>
        </div>
      </div>
    </div>
  );
};
