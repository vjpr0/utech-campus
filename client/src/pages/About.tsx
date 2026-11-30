import React from 'react';
import { Link } from 'react-router-dom';
import { Target, Eye, Shield, Award, Users, Check, ArrowRight } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <div>
      <section style={{ backgroundColor: '#f0f7f3', padding: '50px 0 60px', borderBottom: '1px solid var(--line)' }}>
        <div className="container">
          <span className="eyebrow">GIỚI THIỆU UTECH</span>
          <h1>Trường Đại học Kỹ thuật – Công nghệ Bách Khoa</h1>
          <p style={{ maxWidth: '720px', marginTop: '14px', fontSize: '1.1rem' }}>
            UTECH được kiến tạo với sứ mệnh trở thành trung tâm đào tạo và nghiên cứu khoa học công nghệ xuất sắc, cung cấp nguồn nhân lực kỹ thuật chất lượng cao cho cuộc cách mạng công nghiệp 4.0.
          </p>
        </div>
      </section>

      {/* Tầm nhìn - Sứ mệnh - Giá trị cốt lõi */}
      <section className="section">
        <div className="container">
          <div className="grid-3">
            <div className="card" style={{ padding: '32px' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#e8f5ee', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                <Eye size={24} color="#08734d" />
              </div>
              <h3 style={{ fontSize: '1.3rem', color: '#073f30' }}>Tầm nhìn</h3>
              <p>
                Trở thành đại học kỹ thuật công nghệ định hướng ứng dụng hàng đầu khu vực, đạt chuẩn kiểm định quốc tế ABET, tiên phong chuyển giao giải pháp công nghệ cao cho cộng đồng và doanh nghiệp.
              </p>
            </div>

            <div className="card" style={{ padding: '32px' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#fff5d6', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                <Target size={24} color="#b38600" />
              </div>
              <h3 style={{ fontSize: '1.3rem', color: '#073f30' }}>Sứ mệnh</h3>
              <p>
                Kiến tạo môi trường giáo dục khai phóng, gắn liền học thuật chuyên sâu với thực hành doanh nghiệp; đào tạo thế hệ kỹ sư có tư duy đổi mới, đạo đức nghề nghiệp và năng lực hội nhập toàn cầu.
              </p>
            </div>

            <div className="card" style={{ padding: '32px' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#f0f4ff', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                <Award size={24} color="#2b53b8" />
              </div>
              <h3 style={{ fontSize: '1.3rem', color: '#073f30' }}>Giá trị cốt lõi</h3>
              <p>
                <strong>Thực chiến – Đổi mới – Trách nhiệm</strong>. Mọi chương trình học đều đo lường bằng năng lực giải quyết bài toán kỹ thuật thực tế và phụng sự sự phát triển của xã hội.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Triết lý đào tạo & Mô hình Campus */}
      <section className="section tint">
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '50px', alignItems: 'center' }}>
          <div>
            <span className="eyebrow">TRIẾT LÝ GIÁO DỤC</span>
            <h2>Học tập gắn liền với trải nghiệm thực chiến</h2>
            <p style={{ marginBottom: '20px' }}>
              Tại UTECH, sinh viên không chỉ học lý thuyết trong giảng đường mà dành hơn 50% thời lượng trong hệ thống phòng thí nghiệm hiện đại và tham gia trực tiếp vào các dự án R&D cùng doanh nghiệp.
            </p>
            <div style={{ display: 'grid', gap: '12px', marginBottom: '30px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Check size={20} color="#08734d" />
                <span style={{ fontWeight: 600 }}>100% đồ án tốt nghiệp giải quyết đề bài từ đối tác doanh nghiệp</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Check size={20} color="#08734d" />
                <span style={{ fontWeight: 600 }}>Đội ngũ giảng viên kết hợp giữa giáo sư học thuật & chuyên gia công nghiệp</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Check size={20} color="#08734d" />
                <span style={{ fontWeight: 600 }}>Không gian Innovation Hub ươm mầm khởi nghiệp công nghệ</span>
              </div>
            </div>
            <Link to="/nganh-dao-tao" className="btn btn-primary">
              Khám phá các ngành học
              <ArrowRight size={18} />
            </Link>
          </div>
          <div>
            <img 
              src="https://images.unsplash.com/photo-1562774053-701939374585?w=1200&q=85" 
              alt="Cơ sở vật chất UTECH" 
              style={{ width: '100%', height: '380px', objectFit: 'cover', borderRadius: '18px', boxShadow: 'var(--shadow-lg)' }} 
            />
          </div>
        </div>
      </section>
    </div>
  );
};
