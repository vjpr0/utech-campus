import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import type { Major, Lecturer, Review, NewsItem } from '../types';
import { CarouselSlider } from '../components/CarouselSlider';
import { Counter } from '../components/Counter';
import { FacultySpotlight } from '../components/FacultySpotlight';
import { SilhouetteAvatar } from '../components/SilhouetteAvatar';
import { SafeImage } from '../components/SafeImage';
import { ReviewSpotlight } from '../components/ReviewSpotlight';
import { apiFetch } from '../utils/apiClient';

export const Home: React.FC = () => {
  const [majors, setMajors] = useState<Major[]>([]);
  const [lecturers, setLecturers] = useState<Lecturer[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [news, setNews] = useState<NewsItem[]>([]);
  const [reviewTab, setReviewTab] = useState<'all' | 'student' | 'parent'>('all');
  const [settings, setSettings] = useState<Record<string, string>>({});

  useEffect(() => {
    const controller = new AbortController();
    const opts = { signal: controller.signal };

    apiFetch<Major[]>('/api/majors', opts)
      .then(d => { if (d.success && d.data) setMajors(d.data.slice(0, 3)); })
      .catch(() => {});

    apiFetch<Lecturer[]>('/api/lecturers', opts)
      .then(d => { if (d.success && d.data) setLecturers(d.data); })
      .catch(() => {});

    apiFetch<Review[]>('/api/reviews', opts)
      .then(d => { if (d.success && d.data) setReviews(d.data); })
      .catch(() => {});

    apiFetch<NewsItem[]>('/api/news', opts)
      .then(d => { if (d.success && d.data) setNews(d.data.slice(0, 3)); })
      .catch(() => {});

    apiFetch<Record<string, string>>('/api/settings', opts)
      .then(d => { if (d.success && d.data) setSettings(d.data); })
      .catch(() => {});

    return () => controller.abort();
  }, []);

  const filteredReviews = reviewTab === 'all' 
    ? reviews 
    : reviews.filter(r => r.role_type === reviewTab);

  return (
    <div>
      {/* 1. HERO SECTION WITH MESH AURA & COUNTERS */}
      <section className="hero">
        <div className="hero-glow-orb-1" />
        <div className="hero-glow-orb-2" />
        <div className="container hero-grid" style={{ position: 'relative', zIndex: 1 }}>
          <div className="hero-copy">
            <span className="badge">
              <Sparkles size={14} color="#08734d" /> TUYỂN SINH ĐẠI HỌC CHÍNH QUY 2026
            </span>
            <h1 style={{ marginTop: '16px' }}>
              Kiến tạo tri thức.<br />
              <em>Dẫn lối tương lai.</em>
            </h1>
            <p>
              Môi trường đại học công nghệ thế hệ mới – Nơi hội tụ tinh hoa học thuật Bách Khoa, thực hành chuyên sâu và ươm mầm năng lực kiến tạo cho sinh viên thời đại số.
            </p>
            <div className="hero-actions">
              <Link to="/dang-ky" className="btn btn-primary btn-shimmer">
                Đăng ký tư vấn tuyển sinh
                <ArrowRight size={18} />
              </Link>
              <Link to="/nganh-dao-tao" className="btn btn-outline">
                Khám phá ngành học
              </Link>
            </div>
            <div className="hero-stats">
              <div className="hero-stat-item">
                <b><Counter end={12500} suffix="+" /></b>
                <span>Sinh viên & Học viên</span>
              </div>
              <div className="hero-stat-item">
                <b><Counter end={100} suffix="%" /></b>
                <span>Sinh viên ra trường có việc làm</span>
              </div>
              <div className="hero-stat-item">
                <b><Counter end={250} suffix="+" /></b>
                <span>Đối tác doanh nghiệp & Quốc tế</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <SafeImage 
              src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200&q=85" 
              alt="Sinh viên UTECH Bách Khoa" 
              className="hero-main-img"
              fallbackType="campus"
            />
            <div className="floating-badge">
              <b>TOP 1</b>
              <span>Định hướng đào tạo<br />Kỹ sư Công nghệ 4.0</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CAMPUS VIDEO & KHÔNG GIAN HỌC TẬP (#utech-campus) */}
      <section className="section" id="utech-campus">
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px', alignItems: 'center' }}>
          <div>
            <span className="eyebrow">KHÁM PHÁ UTECH CAMPUS</span>
            <h2>Không gian học tập cho thế hệ kiến tạo tương lai</h2>
            <p style={{ marginBottom: '16px' }}>
              UTECH Campus hướng tới một môi trường học tập năng động, nơi tri thức công nghệ gắn liền với trải nghiệm thực hành trong hệ thống phòng thí nghiệm chuẩn quốc tế.
            </p>
            <p style={{ marginBottom: '28px' }}>
              Hệ thống phòng Lab AI, robotics, xưởng cơ khí chính xác và không gian đổi mới sáng tạo mở 24/7 tạo điều kiện tối đa để sinh viên làm chủ công nghệ thực chiến.
            </p>
            <div style={{ display: 'flex', gap: '14px' }}>
              <Link to="/gioi-thieu" className="btn btn-outline">
                Tìm hiểu về UTECH ↗
              </Link>
              <Link to="/doi-song-sinh-vien" className="btn btn-dark">
                Trải nghiệm campus
              </Link>
            </div>
          </div>

          <div style={{
            position: 'relative',
            borderRadius: '18px',
            overflow: 'hidden',
            aspectRatio: '16/9',
            background: 'linear-gradient(135deg, #073f30, #08734d)',
            boxShadow: 'var(--shadow-lg)'
          }}>
            <iframe 
              src={settings.campus_video_url || "https://www.youtube.com/embed/dQw4w9WgXcQ"} 
              title="UTECH Campus Video" 
              style={{ width: '100%', height: '100%', border: 0 }}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen
            />
          </div>
        </div>
      </section>

      {/* 3. NGÀNH ĐÀO TẠO NỔI BẬT */}
      <section className="section tint">
        <div className="container">
          <div className="section-title between">
            <div>
              <span className="eyebrow">CHƯƠNG TRÌNH ĐÀO TẠO</span>
              <h2>Khám phá ngành đào tạo tiêu biểu</h2>
              <p>Chương trình được thiết kế bám sát thực tế doanh nghiệp và tiêu chuẩn kiểm định quốc tế.</p>
            </div>
            <Link to="/nganh-dao-tao" className="btn btn-outline btn-sm">
              Xem tất cả ngành học
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid-3">
            {majors.map(m => (
              <div key={m.id} className="card">
                <div className="card-img-wrap">
                  <SafeImage 
                    src={m.image_url} 
                    alt={m.name} 
                    className="card-img" 
                    fallbackType={m.slug.includes('co-khi') ? 'gear' : m.slug.includes('dien') ? 'circuit' : 'code'} 
                  />
                  <span style={{
                    position: 'absolute',
                    top: '12px',
                    left: '12px',
                    backgroundColor: 'rgba(7, 63, 48, 0.85)',
                    color: '#ffffff',
                    padding: '4px 10px',
                    borderRadius: '6px',
                    fontSize: '0.75rem',
                    fontWeight: 700
                  }}>
                    {m.group_name}
                  </span>
                </div>
                <div className="card-body">
                  <span className="eyebrow">{m.faculty_name}</span>
                  <h3>{m.name}</h3>
                  <p>{m.description}</p>
                  <div className="card-footer">
                    <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#427258' }}>
                      ⏱ {m.duration}
                    </span>
                    <Link to={`/nganh-dao-tao/${m.slug}`} className="text-link">
                      Chi tiết ngành ↗
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ĐỘI NGŨ ĐÀO TẠO (#utech-giang-vien) - SPOTLIGHT BILLBOARD */}
      <section className="section" id="utech-giang-vien">
        <div className="container">
          <div className="section-title">
            <span className="eyebrow">ĐỘI NGŨ ĐÀO TẠO ĐẦU NGÀNH</span>
            <h2>Trưởng khoa & Giảng viên trực tiếp giảng dạy</h2>
            <p>Hội tụ các giáo sư, tiến sĩ đầu ngành với triết lý đào tạo thực chiến và khát vọng dẫn lối thế hệ kỹ sư tương lai.</p>
          </div>

          <FacultySpotlight lecturers={lecturers} />
        </div>
      </section>

      {/* 5. GÓC CHIA SẺ (#utech-cam-nhan) - SPOTLIGHT BILLBOARD */}
      <section className="section tint" id="utech-cam-nhan">
        <div className="container">
          <div className="section-title">
            <span className="eyebrow">GÓC CHIA SẺ CỘNG ĐỒNG</span>
            <h2>Phụ huynh – Sinh viên nói gì về UTECH?</h2>
            <p>Những cảm nhận chân thực về môi trường học tập, cơ sở vật chất và cơ hội phát triển.</p>
          </div>

          <ReviewSpotlight 
            reviews={reviews} 
            activeFilter={reviewTab} 
            onFilterChange={setReviewTab} 
          />
        </div>
      </section>

      {/* 6. TIN TỨC & SỰ KIỆN */}
      <section className="section">
        <div className="container">
          <div className="section-title between">
            <div>
              <span className="eyebrow">TIN TỨC & BẢN TIN CAMPUS</span>
              <h2>Nhịp sống & Hoạt động học thuật</h2>
              <p>Cập nhật những thông tin mới nhất về tuyển sinh, nghiên cứu khoa học và sự kiện tại UTECH.</p>
            </div>
            <Link to="/tin-tuc" className="btn btn-outline btn-sm">
              Xem tất cả tin tức ↗
            </Link>
          </div>

          <div className="grid-3">
            {news.map(n => (
              <div key={n.id} className="card">
                <div className="card-img-wrap">
                  <SafeImage 
                    src={n.image_url} 
                    alt={n.title} 
                    className="card-img" 
                    fallbackType="campus"
                  />
                  <span style={{
                    position: 'absolute',
                    top: '12px',
                    left: '12px',
                    backgroundColor: 'var(--green)',
                    color: '#ffffff',
                    padding: '4px 10px',
                    borderRadius: '6px',
                    fontSize: '0.75rem',
                    fontWeight: 700
                  }}>
                    {n.category}
                  </span>
                </div>
                <div className="card-body">
                  <span style={{ fontSize: '0.8rem', color: '#688274', fontWeight: 600 }}>
                    📅 {n.published_at}
                  </span>
                  <h3 style={{ fontSize: '1.15rem' }}>{n.title}</h3>
                  <p>{n.summary}</p>
                  <Link to={`/tin-tuc/${n.slug}`} className="text-link" style={{ marginTop: 'auto' }}>
                    Đọc tiếp ↗
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CTA BANNER */}
      <section className="section-sm">
        <div className="container">
          <div style={{
            background: 'linear-gradient(135deg, var(--dark) 0%, var(--green) 100%)',
            borderRadius: '24px',
            padding: '50px 60px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            color: '#ffffff',
            gap: '30px',
            flexWrap: 'wrap'
          }}>
            <div style={{ maxWidth: '650px' }}>
              <span className="eyebrow gold">HÀNH TRÌNH TƯƠNG LAI BẮT ĐẦU TỪ HÔM NAY</span>
              <h2 style={{ color: '#ffffff', margin: '8px 0 14px' }}>Sẵn sàng trở thành kỹ sư công nghệ tương lai?</h2>
              <p style={{ color: '#d9ece2', margin: 0 }}>
                Nhận tư vấn trực tiếp từ ban tuyển sinh UTECH về định hướng ngành học, cơ hội học bổng và lộ trình đào tạo chi tiết.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '14px' }}>
              <Link to="/dang-ky" className="btn btn-primary">
                Đăng ký xét tuyển ngay
                <ArrowRight size={18} />
              </Link>
              <Link to="/lien-he" className="btn btn-white-outline">
                Liên hệ hotline
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
