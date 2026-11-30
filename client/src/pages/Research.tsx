import React from 'react';
import { Microscope, Award, FileCode, Cpu, Lightbulb, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Research: React.FC = () => {
  return (
    <div>
      <section style={{ backgroundColor: '#f0f7f3', padding: '50px 0 60px', borderBottom: '1px solid var(--line)' }}>
        <div className="container">
          <span className="eyebrow">KHOA HỌC & CÔNG NGHỆ</span>
          <h1>Nghiên cứu & Đổi mới sáng tạo</h1>
          <p style={{ maxWidth: '680px', marginTop: '12px' }}>
            Hệ sinh thái nghiên cứu ứng dụng định hướng giải quyết các thách thức công nghệ quốc gia và nâng tầm năng lực đổi mới sáng tạo.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-3">
            <div className="card" style={{ padding: '28px' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#e8f5ee', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                <Cpu size={24} color="#08734d" />
              </div>
              <h3>Vi mạch bán dẫn & IoT</h3>
              <p>Nghiên cứu thiết kế vi mạch tích hợp, chip chuyên dụng và các thiết bị cảm biến thông minh thế hệ mới.</p>
            </div>

            <div className="card" style={{ padding: '28px' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#e8f5ee', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                <Lightbulb size={24} color="#08734d" />
              </div>
              <h3>AI & Hệ thống tự hành</h3>
              <p>Phát triển thuật toán học sâu, thị giác máy tính và hệ thống điều khiển tự động cho xe điện và robot công nghiệp.</p>
            </div>

            <div className="card" style={{ padding: '28px' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#e8f5ee', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
                <Microscope size={24} color="#08734d" />
              </div>
              <h3>Năng lượng xanh & Vật liệu mới</h3>
              <p>Nghiên cứu pin mặt trời hiệu suất cao, vật liệu composite siêu bền và các giải pháp lưu trữ năng lượng tái tạo.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
