/**
 * 3-School Flipbook Selector Gateway (THPT Hà Nội · CTECH · UTECH)
 * --------------------------------------------------------------------------
 * CONVENTION FOR CO-AUTHORS:
 *   - To enable THPT Hà Nội later: set `ready: true` on the `thpt` entry below
 *     and wire the lazy import inside `client/src/pages/FlipbookEntry.tsx`.
 *   - Do NOT modify `SalekitFlipbook.tsx` for selector logic; all gateway UI
 *     and FLIP animation live strictly here + `utech-flipbook.css`.
 */
import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpen } from 'lucide-react';
import { UTECH_LOGOS, UTECH_MAJORS, UTECH_PARTNERS, UTECH_PHOTOS } from '../data/utechFlipbookData';
import '../styles/utech-flipbook.css';

export type SchoolFlipbookId = 'thpt' | 'ctech' | 'utech';

export interface SchoolOption {
  id: SchoolFlipbookId;
  tier: string;
  shortName: string;
  fullName: string;
  badgeText: string;
  logo: string;
  darkLogoPad?: boolean;
  ready: boolean;
}

export const SCHOOL_REGISTRY: SchoolOption[] = [
  {
    id: 'thpt',
    tier: 'BẬC PHỔ THÔNG',
    shortName: 'THPT Hà Nội',
    fullName: 'Trường Trung học Phổ thông Hà Nội',
    badgeText: 'Đang cập nhật',
    logo: UTECH_LOGOS.thpt,
    ready: false,
  },
  {
    id: 'ctech',
    tier: 'BẬC CAO ĐẲNG',
    shortName: 'CTECH',
    fullName: 'Trường Cao đẳng Kỹ thuật – Công nghệ Bách Khoa',
    badgeText: 'Sẵn sàng',
    logo: UTECH_LOGOS.ctechColor,
    ready: true,
  },
  {
    id: 'utech',
    tier: 'BẬC ĐẠI HỌC',
    shortName: 'UTECH',
    fullName: 'Trường Đại học Kỹ thuật – Công nghệ Bách Khoa',
    badgeText: 'Mới',
    logo: UTECH_LOGOS.color,
    ready: true,
  },
];

async function getSchoolAssetUrls(id: 'ctech' | 'utech'): Promise<string[]> {
  if (id === 'ctech') {
    const [{ BOOK_LOGOS, PARTNER_BRANDS, BOOK_MAJORS }, { REAL_IMAGES }] = await Promise.all([
      import('../data/flipbookData'),
      import('../data/ecosystemData'),
    ]);
    const urls = [
      BOOK_LOGOS.ctech,
      REAL_IMAGES.campusOverview,
      REAL_IMAGES.campusBuilding,
      REAL_IMAGES.studentsPractice,
      REAL_IMAGES.semiconductorBca,
      REAL_IMAGES.nissan17Boys,
      REAL_IMAGES.pegatronIntern,
      ...PARTNER_BRANDS.slice(0, 12).map((p) => p.logo),
      ...BOOK_MAJORS.slice(0, 6).map((m) => m.imageLeft),
    ];
    return Array.from(new Set(urls.filter(Boolean)));
  }

  const urls = [
    ...Object.values(UTECH_LOGOS),
    ...Object.values(UTECH_PHOTOS),
    ...UTECH_PARTNERS.map((p) => p.logo),
    ...UTECH_MAJORS.map((m) => m.image),
  ];
  return Array.from(new Set(urls.filter(Boolean)));
}

const INTRO_DURATION_MS = 2400;

interface FlightState {
  school: SchoolOption;
  startLeft: number;
  startTop: number;
  startWidth: number;
  startHeight: number;
  dx: number;
  dy: number;
  flown: boolean;
}

interface FlipbookSchoolSelectorProps {
  onSelectSchool: (id: 'ctech' | 'utech') => void;
  onPreloadSchool?: (id: 'ctech' | 'utech') => Promise<unknown>;
}

export const FlipbookSchoolSelector: React.FC<FlipbookSchoolSelectorProps> = ({
  onSelectSchool,
  onPreloadSchool,
}) => {
  const logoRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const completedRef = useRef(false);
  const exitTimerRef = useRef<number | null>(null);
  const [flight, setFlight] = useState<FlightState | null>(null);
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  const finishSelection = (id: 'ctech' | 'utech') => {
    if (completedRef.current) return;
    completedRef.current = true;
    setExiting(true);
    exitTimerRef.current = window.setTimeout(() => {
      onSelectSchool(id);
    }, 280);
  };

  useEffect(() => {
    return () => {
      if (exitTimerRef.current !== null) {
        window.clearTimeout(exitTimerRef.current);
      }
    };
  }, []);

  const handleChoose = (school: SchoolOption) => {
    if (!school.ready || flight) return;
    if (school.id !== 'ctech' && school.id !== 'utech') return;

    completedRef.current = false;
    setProgress(0);
    setExiting(false);

    const box = logoRefs.current[school.id];
    const rect = box
      ? box.getBoundingClientRect()
      : { left: window.innerWidth / 2 - 54, top: window.innerHeight / 2 - 54, width: 108, height: 108 };

    const targetCenterX = window.innerWidth / 2;
    const targetCenterY = window.innerHeight / 2 - 122;
    const sourceCenterX = rect.left + rect.width / 2;
    const sourceCenterY = rect.top + rect.height / 2;

    setFlight({
      school,
      startLeft: rect.left,
      startTop: rect.top,
      startWidth: rect.width,
      startHeight: rect.height,
      dx: targetCenterX - sourceCenterX,
      dy: targetCenterY - sourceCenterY,
      flown: false,
    });
  };

  useEffect(() => {
    if (!flight) return;
    const schoolId = flight.school.id;
    if (schoolId !== 'ctech' && schoolId !== 'utech') return;

    const raf1 = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setFlight((prev) => (prev ? { ...prev, flown: true } : null));
      });
    });

    let cancelled = false;
    let chunkDone = false;
    let rafProgress = 0;

    const safetyTimer = window.setTimeout(() => {
      if (!cancelled) chunkDone = true;
    }, 7000);

    void Promise.resolve(onPreloadSchool?.(schoolId))
      .catch(() => undefined)
      .then(() => {
        if (!cancelled) chunkDone = true;
      });

    // Warm browser cache gently after FLIP fly-in launches so first frames stay 60fps
    const assetWarmTimer = window.setTimeout(() => {
      if (cancelled) return;
      void getSchoolAssetUrls(schoolId)
        .then((urls) => {
          if (cancelled) return;
          urls.forEach((src) => {
            const img = new Image();
            img.decoding = 'async';
            img.src = src;
          });
        })
        .catch(() => undefined);
    }, 260);

    let virtualElapsed = 0;
    let lastFrame = performance.now();

    const tick = (now: number) => {
      if (cancelled) return;
      const dt = Math.min(34, Math.max(0, now - lastFrame));
      lastFrame = now;
      virtualElapsed += dt;

      const ratio = Math.min(1, virtualElapsed / INTRO_DURATION_MS);
      const eased = (1 - Math.pow(1 - ratio, 2.2)) * 100;

      if (ratio < 1) {
        setProgress(eased);
        rafProgress = requestAnimationFrame(tick);
      } else if (!chunkDone) {
        setProgress(99);
        rafProgress = requestAnimationFrame(tick);
      } else {
        setProgress(100);
        finishSelection(schoolId);
      }
    };

    rafProgress = requestAnimationFrame(tick);
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(rafProgress);
      window.clearTimeout(safetyTimer);
      window.clearTimeout(assetWarmTimer);
    };
  }, [flight?.school.id]);

  const radius = 32;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (progress / 100) * circumference;

  return (
    <div className="fsel-root">
      <Link to="/" className="fsel-back-link">
        <ArrowLeft size={15} /> Về Portal tổng quan
      </Link>

      <div className={`fsel-header ${flight ? 'is-fading' : ''}`}>
        <span className="fsel-kicker">HỆ SINH THÁI GIÁO DỤC HẢI PHONG GROUP</span>
        <h1>Chọn Cẩm nang Tuyển sinh Điện tử</h1>
        <p>Chọn đơn vị đào tạo để khởi tạo không gian sách lật 3D tương tác &amp; trình chiếu trực quan.</p>
      </div>

      <div className="fsel-grid">
        {SCHOOL_REGISTRY.map((school) => {
          const isSelected = flight?.school.id === school.id;
          const isDimmed = Boolean(flight && !isSelected);
          return (
            <button
              key={school.id}
              type="button"
              disabled={!school.ready || Boolean(flight)}
              onClick={() => handleChoose(school)}
              className={`fsel-card ${!school.ready ? 'is-disabled' : ''} ${
                isDimmed ? 'is-dimmed' : ''
              } ${isSelected ? 'is-selected-source' : ''}`}
            >
              <span className={`fsel-badge ${!school.ready ? 'muted' : ''}`}>{school.badgeText}</span>

              <div
                ref={(el) => {
                  logoRefs.current[school.id] = el;
                }}
                className={`fsel-logo-box ${school.darkLogoPad ? 'dark-pad' : ''}`}
              >
                <img src={school.logo} alt={school.shortName} />
              </div>

              <div className="fsel-card-meta">
                <span className="fsel-tier">{school.tier}</span>
                <h2>{school.shortName}</h2>
                <p className="fsel-full-name">{school.fullName}</p>
                <span className="fsel-cta">
                  <BookOpen size={14} />
                  {school.ready ? 'Mở Cẩm nang' : 'Chờ ghép nội dung'}
                  {school.ready && <ArrowRight size={14} />}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {flight && (
        <div
          className={`fsel-flight-stage ${exiting ? 'is-exiting' : ''}`}
          role="status"
          aria-live="polite"
        >
          <div
            className={`fsel-flying-logo ${flight.school.darkLogoPad ? 'dark-pad' : ''}`}
            style={{
              left: flight.startLeft,
              top: flight.startTop,
              width: flight.startWidth,
              height: flight.startHeight,
              transform: flight.flown
                ? `translate3d(${flight.dx}px, ${flight.dy}px, 0) scale(1.22)`
                : 'translate3d(0, 0, 0) scale(1)',
            }}
          >
            <img src={flight.school.logo} alt={flight.school.shortName} />
          </div>

          <div className={`fsel-loading-panel ${flight.flown ? 'is-visible' : ''}`}>
            <h3>{flight.school.fullName}</h3>

            <div className="fsel-loader">
              <svg width="82" height="82" viewBox="0 0 82 82">
                <circle className="fsel-ring-bg" cx="41" cy="41" r={radius} />
                <circle
                  className="fsel-ring-fg"
                  cx="41"
                  cy="41"
                  r={radius}
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                />
              </svg>
              <span className="fsel-pct">{Math.round(progress)}%</span>
            </div>

            <p className="fsel-status">
              {progress < 35
                ? 'Đang khởi tạo không gian trải nghiệm...'
                : progress < 88
                ? 'Đang chuẩn bị nội dung dành riêng cho bạn...'
                : 'Sẵn sàng · Chúc bạn có những phút giây thú vị!'}
            </p>

            {(flight.school.id === 'ctech' || flight.school.id === 'utech') && (
              <button
                type="button"
                className="fb-intro-skip"
                onClick={() => finishSelection(flight.school.id as 'ctech' | 'utech')}
              >
                Vào ngay →
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
