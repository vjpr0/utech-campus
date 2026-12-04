import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { BOOK_LOGOS, PARTNER_BRANDS, BOOK_MAJORS } from '../data/flipbookData';
import { REAL_IMAGES } from '../data/ecosystemData';

interface FlipbookIntroProps {
  vrReady: boolean;
  onComplete: () => void;
}

const INTRO_DURATION_MS = 2800;

export const FlipbookIntro: React.FC<FlipbookIntroProps> = ({ vrReady, onComplete }) => {
  const [skipIntro] = useState<boolean>(() => {
    try {
      return typeof window !== 'undefined' && window.sessionStorage.getItem('flipbook_skip_intro') === '1';
    } catch {
      return false;
    }
  });
  const [progress, setProgress] = useState<number>(0);
  const [exiting, setExiting] = useState<boolean>(false);

  // Skip duplicate loading overlay when arriving directly from FlipbookSchoolSelector
  useEffect(() => {
    if (!skipIntro) return;
    try {
      window.sessionStorage.removeItem('flipbook_skip_intro');
    } catch {
      // ignore storage errors
    }
    onComplete();
  }, [skipIntro, onComplete]);

  // Preload critical images into browser cache during intro
  useEffect(() => {
    const urls = [
      BOOK_LOGOS.ctech,
      REAL_IMAGES.campusOverview,
      REAL_IMAGES.campusBuilding,
      REAL_IMAGES.studentsPractice,
      REAL_IMAGES.semiconductorBca,
      REAL_IMAGES.nissan17Boys,
      REAL_IMAGES.pegatronIntern,
      ...PARTNER_BRANDS.map((p) => p.logo),
      ...BOOK_MAJORS.slice(0, 6).map((m) => m.imageLeft),
    ];
    urls.forEach((src) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = src;
    });
  }, []);

  // Smooth 0 -> 100 progress ring over ~2.8s
  useEffect(() => {
    if (skipIntro) return;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / INTRO_DURATION_MS);
      const eased = 1 - Math.pow(1 - ratio, 2.2);
      const pct = Math.round(eased * 100);
      setProgress(pct);

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setExiting(true);
        setTimeout(onComplete, 360);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [skipIntro, onComplete]);

  if (skipIntro) return null;

  const handleSkip = () => {
    setExiting(true);
    setTimeout(onComplete, 220);
  };

  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (progress / 100) * circumference;

  const statusText =
    progress < 35
      ? 'Đang khởi tạo không gian trải nghiệm...'
      : progress < 85
      ? 'Đang chuẩn bị nội dung dành riêng cho bạn...'
      : vrReady
      ? 'Sẵn sàng · Chúc bạn có những phút giây thú vị!'
      : 'Hoàn tất · Bắt đầu khám phá ngay!';

  return (
    <div className={`fb-intro-overlay ${exiting ? 'is-exiting' : ''}`} role="status" aria-live="polite">
      <div className="fb-intro-stage">
        <span className="fb-intro-kicker">HỆ THỐNG GIÁO DỤC ĐỊNH HƯỚNG NGHỀ NGHIỆP</span>

        {/* CTECH Official Logo */}
        <div className="fb-intro-logos">
          <div className="fb-intro-logo-item from-bottom">
            <div className="fb-intro-logo-box">
              <img src={BOOK_LOGOS.ctech} alt="Cao đẳng CTECH" />
            </div>
            <span>CTECH</span>
          </div>
        </div>

        <h2 className="fb-intro-title">Cẩm nang Tương tác Tuyển sinh & Đào tạo</h2>

        {/* Circular SVG Progress Ring */}
        <div className="fb-intro-loader">
          <svg width="84" height="84" viewBox="0 0 84 84">
            <circle cx="42" cy="42" r={radius} fill="none" stroke="#dcebe2" strokeWidth="5" />
            <circle
              cx="42"
              cy="42"
              r={radius}
              fill="none"
              stroke="#08734d"
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              transform="rotate(-90 42 42)"
            />
          </svg>
          <span className="fb-intro-pct">{progress}%</span>
        </div>

        <p className="fb-intro-status">{statusText}</p>

        <button type="button" className="fb-intro-skip" onClick={handleSkip}>
          Vào ngay <ArrowRight size={14} />
        </button>
      </div>
    </div>
  );
};
