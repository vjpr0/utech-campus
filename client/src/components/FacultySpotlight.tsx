import React, { useState, useEffect } from 'react';
import type { Lecturer } from '../types';
import { SilhouetteAvatar, type SilhouetteVariant } from './SilhouetteAvatar';
import { Quote, Award, Sparkles, ChevronLeft, ChevronRight, BookOpen } from 'lucide-react';

interface FacultySpotlightProps {
  lecturers: Lecturer[];
}

interface FacultyExtraData {
  variant: SilhouetteVariant;
  quote: string;
  focus: string;
  highlights: string[];
  stats: string;
}

const FACULTY_EXTRAS: Record<number, FacultyExtraData> = {
  1: {
    variant: 'scholar',
    quote: 'Công nghệ thay đổi từng ngày, nhưng tư duy giải thuật và đạo đức nghề nghiệp là giá trị trường tồn. Tại UTECH, chúng tôi không dạy học thuộc lòng, mà rèn luyện bản lĩnh kiến tạo.',
    focus: 'Trí tuệ nhân tạo, Điện toán đám mây & Hệ thống phân tán quy mô lớn',
    highlights: ['20+ năm nghiên cứu & đào tạo', '45+ Công bố IEEE/Scopus', 'Nguyên nghiên cứu viên Viện NC Quốc gia'],
    stats: '45+ Công bố'
  },
  2: {
    variant: 'researcher',
    quote: 'Vi mạch bán dẫn là trái tim của kỷ nguyên số. Mỗi giờ sinh viên làm việc trong phòng thí nghiệm sạch là một bước tiến đưa kỹ sư Việt Nam vươn tầm chuỗi giá trị bán dẫn toàn cầu.',
    focus: 'Thiết kế vi mạch bán dẫn VLSI, IoT công nghiệp & Hệ thống nhúng tiết kiệm năng lượng',
    highlights: ['Chủ nhiệm 4 đề tài cấp Bộ', 'Chuyên gia thiết kế vi mạch', 'Hợp tác chuyển giao cùng Intel & Synopsys'],
    stats: '4 Đề tài cấp Bộ'
  },
  3: {
    variant: 'engineer',
    quote: 'Robot và tự động hóa không chỉ giải phóng sức lao động, mà còn mở ra chân trời sáng tạo vô hạn. Hãy học để làm chủ cỗ máy, thay vì để công nghệ điều khiển bạn.',
    focus: 'Robot cánh tay công nghiệp, Thị giác máy tính & Nhà máy sản xuất thông minh 4.0',
    highlights: ['Tiến sĩ ĐH Bách Khoa Tokyo', 'Chuyên gia Robot 6 bậc tự do', 'Tư vấn tự động hóa các tập đoàn FDI'],
    stats: '15+ Bằng sáng chế'
  },
  4: {
    variant: 'mentor',
    quote: 'Đổi mới sáng tạo không phải là phép màu xa xôi, đó là sự kiên trì biến một ý tưởng táo bạo thành sản phẩm thực tế hữu ích cho xã hội. UTECH luôn là bệ phóng sẵn sàng cho các bạn.',
    focus: 'Ươm tạo khởi nghiệp công nghệ, Khởi tạo giải pháp số & Chuyển giao công nghệ sinh viên',
    highlights: ['Cố vấn hơn 30 dự án startup sinh viên', 'Giải Nhất Sáng tạo Trẻ Quốc gia', 'Mạng lưới 50+ Quỹ đầu tư mạo hiểm'],
    stats: '30+ Dự án ươm tạo'
  }
};

const FACULTY_REAL_PHOTOS: string[] = [
  '/brochure/pdf_library/p13_02.jpg',
  '/brochure/pdf_library/p12_01.jpg',
  '/brochure/pdf_library/p12_02.jpg',
  '/brochure/pdf_library/p13_01.jpg',
];

export const FacultySpotlight: React.FC<FacultySpotlightProps> = ({ lecturers }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [failedPhotos, setFailedPhotos] = useState<Record<number, boolean>>({});

  // Auto-play switch every 7 seconds (Always call hooks at top level)
  useEffect(() => {
    if (!isAutoPlay || !lecturers || lecturers.length === 0) return;
    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % lecturers.length);
    }, 7000);
    return () => clearInterval(interval);
  }, [isAutoPlay, lecturers?.length]);

  if (!lecturers || lecturers.length === 0) {
    return null;
  }

  // Safe index clamp
  const activeLecturer = lecturers[currentIndex] || lecturers[0];
  const extras = (activeLecturer && FACULTY_EXTRAS[activeLecturer.id]) || {
    variant: ((activeLecturer?.id || 1) % 2 === 0 ? 'researcher' : 'scholar') as SilhouetteVariant,
    quote: activeLecturer?.bio || 'Hết lòng vì sự nghiệp nghiên cứu và đào tạo thế hệ kỹ sư công nghệ chất lượng cao.',
    focus: activeLecturer?.role || 'Chuyên gia học thuật',
    highlights: ['Giảng viên cơ hữu UTECH', 'Trực tiếp hướng dẫn đồ án', 'Kết nối doanh nghiệp'],
    stats: '10+ Năm cống hiến'
  };

  const handlePrev = () => {
    setCurrentIndex(prev => (prev - 1 + lecturers.length) % lecturers.length);
  };

  const handleNext = () => {
    setCurrentIndex(prev => (prev + 1) % lecturers.length);
  };

  return (
    <div 
      className="faculty-spotlight-wrapper"
      onMouseEnter={() => setIsAutoPlay(false)}
      onMouseLeave={() => setIsAutoPlay(true)}
    >
      {/* MAIN LARGE SPOTLIGHT BILLBOARD */}
      <div className="faculty-spotlight-billboard">
        {/* Background Decorative Aura */}
        <div className="spotlight-aura-left" />
        <div className="spotlight-watermark-quote">“</div>

        {/* LEFT COLUMN: BIG PROFILE & SILHOUETTE AVATAR */}
        <div key={`fac-profile-${activeLecturer.id}`} className="spotlight-profile-panel spotlight-animated-pane">
          <div className="spotlight-avatar-frame">
            {!failedPhotos[currentIndex] && FACULTY_REAL_PHOTOS[currentIndex % FACULTY_REAL_PHOTOS.length] ? (
              <img
                src={FACULTY_REAL_PHOTOS[currentIndex % FACULTY_REAL_PHOTOS.length]}
                alt={activeLecturer.name}
                className="spotlight-real-avatar"
                onError={() => setFailedPhotos((prev) => ({ ...prev, [currentIndex]: true }))}
              />
            ) : (
              <SilhouetteAvatar 
                variant={extras.variant} 
                size={180} 
                className="spotlight-silhouette" 
              />
            )}
            <div className="spotlight-verified-badge">
              <Sparkles size={13} color="#4eedb2" />
              <span>GIẢNG VIÊN CƠ HỮU</span>
            </div>
          </div>

          <div className="spotlight-identity">
            <span className="spotlight-title-pill">{activeLecturer.title}</span>
            <h3 className="spotlight-name">{activeLecturer.name}</h3>
            <p className="spotlight-role">{activeLecturer.role}</p>
            <p className="spotlight-faculty">{activeLecturer.faculty}</p>

            <div className="spotlight-badge-row">
              <span className="spotlight-stat-tag">
                <Award size={13} /> {extras.stats}
              </span>
              <span className="spotlight-stat-tag secondary">
                <BookOpen size={13} /> Tiến sĩ / Giảng dạy chính
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: QUOTE, PHILOSOPHY & FOCUS */}
        <div key={`fac-voice-${activeLecturer.id}`} className="spotlight-voice-panel spotlight-animated-pane">
          <div className="spotlight-voice-header">
            <div className="spotlight-eyebrow">
              <Quote size={16} />
              <span>TRIẾT LÝ ĐÀO TẠO & CÂU CHÂM NGÔN</span>
            </div>
            <div className="spotlight-controls">
              <button 
                onClick={handlePrev} 
                className="spotlight-nav-btn" 
                aria-label="Giảng viên trước"
              >
                <ChevronLeft size={18} />
              </button>
              <span className="spotlight-indicator">
                {currentIndex + 1} / {lecturers.length}
              </span>
              <button 
                onClick={handleNext} 
                className="spotlight-nav-btn" 
                aria-label="Giảng viên kế tiếp"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <blockquote className="spotlight-quote-text">
            "{extras.quote}"
          </blockquote>

          <div className="spotlight-focus-box">
            <span className="spotlight-focus-label">Lĩnh vực nghiên cứu & Giảng dạy mũi nhọn:</span>
            <p className="spotlight-focus-desc">{extras.focus}</p>
          </div>

          <div className="spotlight-bio-box">
            <p>{activeLecturer.bio}</p>
          </div>

          <div className="spotlight-highlights-grid">
            {extras.highlights.map((hl, i) => (
              <div key={i} className="spotlight-highlight-item">
                <span className="spotlight-hl-bullet">✓</span>
                <span>{hl}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* BOTTOM PERSONA SWITCHER TABS (4 Lecturers Quick-Select) */}
      <div className="faculty-switcher-bar">
        <span className="switcher-label">Chọn giảng viên xem chi tiết:</span>
        <div className="switcher-tabs">
          {lecturers.map((l, idx) => {
            const ex = (l && FACULTY_EXTRAS[l.id]) || { variant: 'scholar' as SilhouetteVariant };
            const isActive = idx === currentIndex;
            const shortRole = (l?.role || '').split('–')[0].split('-')[0].trim() || 'Giảng viên';
            return (
              <button
                key={l.id || idx}
                onClick={() => setCurrentIndex(idx)}
                className={`switcher-tab-btn ${isActive ? 'active' : ''}`}
              >
                <SilhouetteAvatar 
                  variant={ex.variant} 
                  size={40} 
                  className="switcher-mini-avatar" 
                />
                <div className="switcher-tab-text">
                  <strong>{l.name}</strong>
                  <small>{shortRole}</small>
                </div>
                {isActive && <div className="switcher-active-glow" />}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
