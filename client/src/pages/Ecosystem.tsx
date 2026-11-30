import React from 'react';
import { Network, Rocket, Building, Users, Lightbulb, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Ecosystem: React.FC = () => {
  return (
    <div>
      <section style={{ backgroundColor: '#f0f7f3', padding: '50px 0 60px', borderBottom: '1px solid var(--line)' }}>
        <div className="container">
          <span className="eyebrow">HỆ SINH THÁI ĐỔI MỚI</span>
          <h1>Hệ sinh thái Bách Khoa UTECH</h1>
          <p style={{ maxWidth: '680px', marginTop: '12px' }}>
            Mô hình liên kết ba nhà: Nhà trường – Nhà khoa học – Doanh nghiệp, hình thành chuỗi giá trị từ đào tạo, nghiên cứu đến thương mại hóa sản phẩm.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-3">
            <div className="card" style={{ padding: '28px' }}>
              <Rocket size={32} color="#08734d" style={{ marginBottom: '14px' }} />
              <h3>Vườn ươm UTECH Incubator</h3>
              <p>Hỗ trợ vốn mồi, không gian làm việc và cố vấn pháp lý cho các dự án khởi nghiệp công nghệ sinh viên.</p>
            </div>

            <div className="card" style={{ padding: '28px' }}>
              <Building size={32} color="#08734d" style={{ marginBottom: '14px' }} />
              <h3>Doanh nghiệp Spin-off</h3>
              <p>Thành lập các công ty công nghệ khai thác thương mại các bằng sáng chế và phát minh từ trường.</p>
            </div>

            <div className="card" style={{ padding: '28px' }}>
              <Users size={32} color="#08734d" style={{ marginBottom: '14px' }} />
              <h3>Mạng lưới Cựu sinh viên</h3>
              <p>Hơn 50,000 cựu sinh viên thành đạt tại các cương vị giám đốc công nghệ, chuyên gia và nhà sáng lập.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
