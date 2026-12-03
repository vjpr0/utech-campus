import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle, Clock, DollarSign, Award, BookOpen, Briefcase, Sparkles } from 'lucide-react';
import type { Major } from '../types';
import { apiFetch } from '../utils/apiClient';

export const MajorDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [major, setMajor] = useState<Major | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    apiFetch<Major>(`/api/majors/${slug}`, { signal: controller.signal })
      .then(data => {
        if (data.success && data.data) {
          setMajor(data.data);
        }
        setLoading(false);
      })
      .catch((err) => {
        if (err?.name !== 'AbortError') {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [slug]);

  if (loading) {
    return (
      <div className="container" style={{ padding: '80px 0', textAlign: 'center' }}>
        <p>Đang tải thông tin ngành học...</p>
      </div>
    );
  }

  if (!major) {
    return (
      <div className="container" style={{ padding: '80px 0', textAlign: 'center' }}>
        <h2>Không tìm thấy ngành đào tạo</h2>
        <p>Ngành học này có thể đã được cập nhật hoặc không tồn tại.</p>
        <Link to="/nganh-dao-tao" className="btn btn-outline" style={{ marginTop: '20px' }}>
          Quay lại danh sách ngành
        </Link>
      </div>
    );
  }

  return (
    <div>
      {/* Breadcrumb & Hero */}
      <section style={{ backgroundColor: '#f0f7f3', padding: '40px 0 50px', borderBottom: '1px solid var(--line)' }}>
        <div className="container">
          <Link to="/nganh-dao-tao" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: '#08734d', fontWeight: 700, marginBottom: '16px' }}>
            <ArrowLeft size={16} /> Quay lại danh mục ngành
          </Link>
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '40px', alignItems: 'center' }}>
            <div>
              <span className="eyebrow">{major.faculty_name}</span>
              <h1>{major.name}</h1>
              <p style={{ fontSize: '1.1rem', marginTop: '14px', maxWidth: '640px' }}>
                {major.description}
              </p>
              <div style={{ display: 'flex', gap: '14px', marginTop: '24px', flexWrap: 'wrap' }}>
                <span className="badge">🎓 Bằng cấp: {major.degree}</span>
                <span className="badge">⏱ Thời gian: {major.duration}</span>
                <span className="badge gold">💰 {major.tuition}</span>
              </div>
            </div>
            <div>
              <img 
                src={major.image_url} 
                alt={major.name} 
                style={{ width: '100%', height: '280px', objectFit: 'cover', borderRadius: '16px', boxShadow: 'var(--shadow-md)' }} 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Details */}
      <section className="section">
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1.4fr 0.6fr', gap: '48px' }}>
          <div>
            <div style={{ marginBottom: '40px' }}>
              <h2 style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <BookOpen size={24} color="#08734d" /> Khung chương trình đào tạo cốt lõi
              </h2>
              <p style={{ marginBottom: '20px' }}>
                Chương trình học tập kết hợp 40% lý thuyết nền tảng và 60% thời lượng thực hành tại phòng Lab và đồ án thực tế cùng các kỹ sư doanh nghiệp.
              </p>
              <div style={{ display: 'grid', gap: '12px' }}>
                {major.curriculum?.map((item, idx) => (
                  <div key={idx} style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '14px 18px',
                    borderRadius: '10px',
                    background: '#f6faf7',
                    border: '1px solid var(--line)'
                  }}>
                    <CheckCircle size={20} color="#08734d" />
                    <span style={{ fontWeight: 600, color: '#1a3a2b' }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Briefcase size={24} color="#08734d" /> Cơ hội nghề nghiệp & Vị trí làm việc
              </h2>
              <p style={{ marginBottom: '20px' }}>
                Sinh viên tốt nghiệp ngành {major.name} tại UTECH được các doanh nghiệp công nghệ cao tuyển dụng trực tiếp vào các vị trí:
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
                {major.career_paths?.map((c, idx) => (
                  <div key={idx} className="card" style={{ padding: '20px' }}>
                    <span className="eyebrow">VỊ TRÍ TIÊU BIỂU #{idx + 1}</span>
                    <h3 style={{ fontSize: '1.1rem', margin: '4px 0' }}>{c}</h3>
                    <p style={{ fontSize: '0.85rem', color: '#52685d' }}>
                      Cơ hội làm việc tại các tập đoàn công nghệ đa quốc gia và viện nghiên cứu hàng đầu.
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar CTA Card */}
          <div>
            <div style={{
              background: '#ffffff',
              border: '2px solid #bce0cb',
              borderRadius: '20px',
              padding: '32px',
              boxShadow: 'var(--shadow-md)',
              position: 'sticky',
              top: '110px'
            }}>
              <span className="badge gold" style={{ marginBottom: '12px' }}>
                <Sparkles size={14} /> TUYỂN SINH 2026
              </span>
              <h3>Đăng ký xét tuyển ngành {major.name}</h3>
              <p style={{ fontSize: '0.9rem', margin: '12px 0 24px' }}>
                Nhận tư vấn điểm chuẩn dự kiến, phương thức xét tuyển học bạ/ĐGNL và gói học bổng tài năng lên đến 100%.
              </p>

              <Link 
                to="/dang-ky" 
                className="btn btn-primary" 
                style={{ width: '100%', marginBottom: '12px' }}
              >
                Nộp hồ sơ tư vấn ngay
              </Link>
              <a 
                href="tel:1900888999" 
                className="btn btn-outline" 
                style={{ width: '100%' }}
              >
                Hotline: 1900 888 999
              </a>

              <div style={{ marginTop: '24px', paddingTop: '20px', borderTop: '1px solid var(--line)', fontSize: '0.85rem', color: '#688274' }}>
                ✅ Cam kết đầu ra đạt chuẩn quốc tế<br />
                ✅ 100% sinh viên được bố trí thực tập<br />
                ✅ Hệ thống phòng Lab mở 24/7
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
