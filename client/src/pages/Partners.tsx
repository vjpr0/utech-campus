import React from 'react';
import { Briefcase, Handshake, Globe2, Building2, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Partners: React.FC = () => {
  return (
    <div>
      <section style={{ backgroundColor: '#f0f7f3', padding: '50px 0 60px', borderBottom: '1px solid var(--line)' }}>
        <div className="container">
          <span className="eyebrow">MẠNG LƯỚI HỢP TÁC</span>
          <h1>Hợp tác doanh nghiệp & Quốc tế</h1>
          <p style={{ maxWidth: '680px', marginTop: '12px' }}>
            UTECH xây dựng liên minh chiến lược cùng hơn 250 tập đoàn công nghệ hàng đầu thế giới và trong nước.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-3">
            <div className="card" style={{ padding: '28px' }}>
              <Building2 size={32} color="#08734d" style={{ marginBottom: '14px' }} />
              <h3>Thực tập & Tuyển dụng</h3>
              <p>Cam kết 100% sinh viên được tham gia kỳ thực tập doanh nghiệp có hưởng lương từ năm thứ 3.</p>
            </div>

            <div className="card" style={{ padding: '28px' }}>
              <Handshake size={32} color="#08734d" style={{ marginBottom: '14px' }} />
              <h3>Đặt hàng đề tài R&D</h3>
              <p>Doanh nghiệp tài trợ kinh phí và chuyên gia cùng sinh viên phát triển các sản phẩm công nghệ thực tế.</p>
            </div>

            <div className="card" style={{ padding: '28px' }}>
              <Globe2 size={32} color="#08734d" style={{ marginBottom: '14px' }} />
              <h3>Trao đổi sinh viên quốc tế</h3>
              <p>Chương trình học kỳ trao đổi (Exchange Semester) tại các đại học đối tác ở Nhật Bản, Hàn Quốc, Đức và Singapore.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
