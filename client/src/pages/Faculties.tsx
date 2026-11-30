import React from 'react';
import { Link } from 'react-router-dom';
import { Cpu, Zap, Cog, Layers, ArrowRight } from 'lucide-react';

const FACULTIES_DATA = [
  {
    slug: 'khoa-cong-nghe-thong-tin',
    name: 'Khoa Công nghệ thông tin',
    icon: <Cpu size={32} color="#08734d" />,
    desc: 'Đào tạo kỹ sư phần mềm, an toàn thông tin, điện toán đám mây và trí tuệ nhân tạo.',
    dean: 'PGS. TS. Trần Quốc Hùng',
    majorsCount: '3 ngành đào tạo',
    img: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&q=85'
  },
  {
    slug: 'khoa-dien-dien-tu',
    name: 'Khoa Điện – Điện tử',
    icon: <Zap size={32} color="#08734d" />,
    desc: 'Đào tạo chuyên sâu về vi mạch bán dẫn, IoT, hệ thống nhúng và năng lượng thông minh.',
    dean: 'TS. Nguyễn Thị Mai Lan',
    majorsCount: '2 ngành đào tạo',
    img: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=1200&q=85'
  },
  {
    slug: 'khoa-co-khi-che-tao',
    name: 'Khoa Cơ khí & Cơ điện tử',
    icon: <Cog size={32} color="#08734d" />,
    desc: 'Tiên phong nghiên cứu chế tạo robot công nghiệp, công nghệ gia công CNC và xe điện.',
    dean: 'TS. Lê Hoàng Bách',
    majorsCount: '2 ngành đào tạo',
    img: 'https://images.unsplash.com/photo-1581092335397-9583fe92d232?w=1200&q=85'
  },
  {
    slug: 'vien-doi-moi-sang-tao',
    name: 'Viện Đổi mới Sáng tạo & Ươm tạo Bách Khoa',
    icon: <Layers size={32} color="#08734d" />,
    desc: 'Không gian kết nối đề tài nghiên cứu, hỗ trợ sinh viên khởi nghiệp và chuyển giao công nghệ.',
    dean: 'ThS. GVC. Phạm Đình Vũ',
    majorsCount: 'Trung tâm R&D',
    img: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1200&q=85'
  }
];

export const Faculties: React.FC = () => {
  return (
    <div>
      <section style={{ backgroundColor: '#f0f7f3', padding: '50px 0 60px', borderBottom: '1px solid var(--line)' }}>
        <div className="container">
          <span className="eyebrow">CƠ CẤU HỌC THUẬT</span>
          <h1>Khoa – Viện đào tạo UTECH</h1>
          <p style={{ maxWidth: '680px', marginTop: '12px' }}>
            Hệ thống các khoa chuyên môn và viện nghiên cứu quy tụ đội ngũ học thuật xuất sắc và cơ sở vật chất thí nghiệm hiện đại.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '28px' }}>
            {FACULTIES_DATA.map(f => (
              <div key={f.slug} className="card" style={{ display: 'flex', flexDirection: 'row' }}>
                <div style={{ width: '40%', minWidth: '180px' }}>
                  <img src={f.img} alt={f.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div className="card-body" style={{ width: '60%' }}>
                  <div style={{ marginBottom: '8px' }}>{f.icon}</div>
                  <h3 style={{ fontSize: '1.25rem' }}>{f.name}</h3>
                  <p style={{ fontSize: '0.9rem', marginBottom: '14px' }}>{f.desc}</p>
                  <div style={{ fontSize: '0.82rem', color: '#08734d', fontWeight: 700, marginBottom: '14px' }}>
                    Trưởng khoa: {f.dean} · {f.majorsCount}
                  </div>
                  <Link to={`/khoa-vien/${f.slug}`} className="text-link" style={{ marginTop: 'auto' }}>
                    Chi tiết Khoa – Viện
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
