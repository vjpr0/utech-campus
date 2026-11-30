import React from 'react';
import { Sparkles, Heart, Activity, Coffee, Home, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

export const StudentLife: React.FC = () => {
  return (
    <div>
      <section style={{ backgroundColor: '#f0f7f3', padding: '50px 0 60px', borderBottom: '1px solid var(--line)' }}>
        <div className="container">
          <span className="eyebrow">ĐỜI SỐNG SINH VIÊN</span>
          <h1>Môi trường học tập & Phát triển toàn diện</h1>
          <p style={{ maxWidth: '680px', marginTop: '12px' }}>
            Tại UTECH, thanh xuân đại học không chỉ là bài giảng trên lớp mà còn là hành trình kết nối đam mê, trải nghiệm cộng đồng và rèn luyện kỹ năng lãnh đạo.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-3">
            <div className="card" style={{ padding: '28px' }}>
              <Users size={32} color="#08734d" style={{ marginBottom: '14px' }} />
              <h3>Hơn 30 Câu lạc bộ</h3>
              <p>Từ CLB Robotics, Lập trình ACM, AI Master đến CLB Âm nhạc, Thể thao điện tử, Tình nguyện vì cộng đồng.</p>
            </div>

            <div className="card" style={{ padding: '28px' }}>
              <Home size={32} color="#08734d" style={{ marginBottom: '14px' }} />
              <h3>Ký túc xá thông minh</h3>
              <p>Khu lưu trú tiện nghi, an ninh 24/7, phòng gym, sân bóng rổ và thư viện tự học ngay trong khuôn viên.</p>
            </div>

            <div className="card" style={{ padding: '28px' }}>
              <Activity size={32} color="#08734d" style={{ marginBottom: '14px' }} />
              <h3>Giải đấu & Hội thao UTECH</h3>
              <p>Giải đấu thể thao thường niên, Hội trại truyền thống Bách Khoa và các cuộc thi Hackathon xuyên đêm.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
