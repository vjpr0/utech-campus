import React, { useState, useEffect } from 'react';
import type { Review } from '../types';
import { SilhouetteAvatar } from './SilhouetteAvatar';
import { Quote, Sparkles, ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';

interface ReviewSpotlightProps {
  reviews: Review[];
  activeFilter: 'all' | 'student' | 'parent';
  onFilterChange: (filter: 'all' | 'student' | 'parent') => void;
}

const REVIEW_REAL_AVATARS = {
  parent: [
    '/brochure/pdf_library/p44_01.jpg',
    '/brochure/pdf_library/p44_03.jpg',
  ],
  student: [
    '/brochure/pdf_library/p45_01.jpg',
    '/brochure/pdf_library/p44_02.jpg',
    '/brochure/pdf_library/p45_03.jpg',
    '/brochure/pdf_library/p46_02.jpg',
    '/brochure/pdf_library/p46_03.jpg',
  ],
};

export const ReviewSpotlight: React.FC<ReviewSpotlightProps> = ({
  reviews,
  activeFilter,
  onFilterChange
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [failedAvatars, setFailedAvatars] = useState<Record<string, boolean>>({});

  const filteredReviews = activeFilter === 'all'
    ? reviews
    : reviews.filter(r => r.role_type === activeFilter);

  // Auto-play switch every 8 seconds
  useEffect(() => {
    if (!isAutoPlay || !filteredReviews || filteredReviews.length === 0) return;
    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % filteredReviews.length);
    }, 8000);
    return () => clearInterval(interval);
  }, [isAutoPlay, filteredReviews?.length]);

  // Reset index when filter changes
  useEffect(() => {
    setCurrentIndex(0);
  }, [activeFilter]);

  if (!filteredReviews || filteredReviews.length === 0) {
    return null;
  }

  const safeIndex = currentIndex >= filteredReviews.length ? 0 : currentIndex;
  const activeReview = filteredReviews[safeIndex] || filteredReviews[0];

  const handlePrev = () => {
    setCurrentIndex(prev => (prev - 1 + filteredReviews.length) % filteredReviews.length);
  };

  const handleNext = () => {
    setCurrentIndex(prev => (prev + 1) % filteredReviews.length);
  };

  return (
    <div
      className="review-spotlight-wrapper"
      onMouseEnter={() => setIsAutoPlay(false)}
      onMouseLeave={() => setIsAutoPlay(true)}
    >
      {/* FILTER BUTTONS ROW */}
      <div className="review-filter-row">
        <div className="tab-glider-wrapper">
          <button
            onClick={() => onFilterChange('all')}
            className={`tab-glider-btn ${activeFilter === 'all' ? 'active' : ''}`}
          >
            Tất cả ({reviews.length})
          </button>
          <button
            onClick={() => onFilterChange('student')}
            className={`tab-glider-btn ${activeFilter === 'student' ? 'active' : ''}`}
          >
            Sinh viên
          </button>
          <button
            onClick={() => onFilterChange('parent')}
            className={`tab-glider-btn ${activeFilter === 'parent' ? 'active' : ''}`}
          >
            Phụ huynh
          </button>
        </div>
      </div>

      {/* MAIN LARGE SPOTLIGHT BOX */}
      <div className="faculty-spotlight-billboard review-billboard">
        <div className="spotlight-aura-left" />
        <div className="spotlight-watermark-quote">“</div>

        {/* LEFT COLUMN: BIG PROFILE & AVATAR */}
        <div key={`profile-${activeReview.id}`} className="spotlight-profile-panel spotlight-animated-pane">
          <div className="spotlight-avatar-frame">
            {(() => {
              const pool = activeReview.role_type === 'parent' ? REVIEW_REAL_AVATARS.parent : REVIEW_REAL_AVATARS.student;
              const avatarSrc = pool[safeIndex % pool.length];
              if (!failedAvatars[avatarSrc]) {
                return (
                  <img
                    src={avatarSrc}
                    alt={activeReview.author_name}
                    className="spotlight-real-avatar"
                    onError={() => setFailedAvatars((prev) => ({ ...prev, [avatarSrc]: true }))}
                  />
                );
              }
              return (
                <SilhouetteAvatar
                  variant={activeReview.role_type === 'student' ? 'student' : 'parent'}
                  size={170}
                  className="spotlight-silhouette"
                  showBadge={false}
                />
              );
            })()}
            <div className="spotlight-verified-badge">
              <Sparkles size={13} color="#4eedb2" />
              <span>{activeReview.role_type === 'student' ? 'SINH VIÊN UTECH' : 'PHỤ HUYNH'}</span>
            </div>
          </div>

          <div className="spotlight-identity">
            <div className="review-stars-large" style={{ color: '#f9c640', fontSize: '1.4rem', marginBottom: '8px' }}>
              {'★'.repeat(Math.max(1, Math.min(5, Math.floor(Number(activeReview.stars) || 5))))}
            </div>
            <h3 className="spotlight-name" style={{ fontSize: '1.35rem' }}>{activeReview.author_name}</h3>
            <p className="spotlight-faculty" style={{ color: '#427258', fontWeight: 600 }}>{activeReview.relation_detail}</p>
            <div style={{ marginTop: '12px' }}>
              <span className="spotlight-stat-tag">
                <CheckCircle2 size={13} color="#08734d" /> Đã xác thực cộng đồng
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: THE VOICE / NHẬN XÉT */}
        <div key={`voice-${activeReview.id}`} className="spotlight-voice-panel spotlight-animated-pane">
          <div className="spotlight-voice-header">
            <div className="spotlight-eyebrow">
              <Quote size={16} />
              <span>TRẢI NGHIỆM & CẢM NHẬN THỰC TẾ</span>
            </div>
            <div className="spotlight-controls">
              <button
                onClick={handlePrev}
                className="spotlight-nav-btn"
                aria-label="Nhận xét trước"
              >
                <ChevronLeft size={18} />
              </button>
              <span className="spotlight-indicator">
                {safeIndex + 1} / {filteredReviews.length}
              </span>
              <button
                onClick={handleNext}
                className="spotlight-nav-btn"
                aria-label="Nhận xét kế tiếp"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <blockquote className="spotlight-quote-text" style={{ fontSize: '1.45rem', lineHeight: 1.65 }}>
            "{activeReview.quote}"
          </blockquote>

          <div className="spotlight-focus-box" style={{ background: '#f8fdfa', borderLeftColor: '#08734d' }}>
            <span className="spotlight-focus-label">Thông tin người chia sẻ:</span>
            <p className="spotlight-focus-desc">{activeReview.author_name} — {activeReview.relation_detail}</p>
          </div>
        </div>
      </div>

      {/* BOTTOM PERSONA SWITCHER TABS */}
      <div className="faculty-switcher-bar">
        <span className="switcher-label">Chọn người chia sẻ để xem:</span>
        <div className="switcher-tabs">
          {filteredReviews.map((r, idx) => {
            const isActive = idx === safeIndex;
            return (
              <button
                key={r.id || idx}
                onClick={() => setCurrentIndex(idx)}
                className={`switcher-tab-btn ${isActive ? 'active' : ''}`}
              >
                <SilhouetteAvatar
                  variant={r.role_type === 'student' ? 'student' : 'parent'}
                  size={42}
                  className="switcher-mini-avatar"
                  showBadge={false}
                />
                <div className="switcher-tab-text">
                  <strong>{r.author_name}</strong>
                  <small>{r.role_type === 'student' ? 'Sinh viên' : 'Phụ huynh'}</small>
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
