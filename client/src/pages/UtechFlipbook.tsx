/**
 * UTECH Official Flipbook (24 Pages — Standalone & Isolated from CTECH)
 * --------------------------------------------------------------------------
 * CONVENTION FOR CO-AUTHORS:
 *   - Shares engine conventions (PageFlip + salekit.css + flipSound.ts) while
 *     keeping 100% of UTECH data, layout, and assets separated from
 *     `SalekitFlipbook.tsx` so CTECH / THPT / UTECH never overwrite each other.
 *   - Zero fabricated credits/hours, zero "Chờ cập nhật" placeholders, and
 *     zero Principal Letter page (per agreed UTECH handbook scope).
 */
import React, { useState, useEffect, useRef, useCallback, memo } from 'react';
import { Link } from 'react-router-dom';
import { PageFlip } from 'page-flip/dist/js/page-flip.module.js';
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Minimize2,
  ArrowLeft,
  BookOpen,
  ExternalLink,
  List,
  ZoomIn,
  ZoomOut,
  Clock,
  BriefcaseBusiness,
  Check,
  Code2,
  Cpu,
  Database,
  Zap,
  CircuitBoard,
  Cog,
  TrendingUp,
  Briefcase,
  Plane,
  Compass,
  Building2,
  Volume2,
  VolumeX,
  Presentation,
  Crosshair,
  Columns2,
  Square,
  X,
  Users,
  Globe,
  FlaskConical,
  Copy,
  ArrowRight,
  Sparkles,
  Send,
  CheckCircle2,
  AlertCircle,
  Wrench,
} from 'lucide-react';
import {
  preloadFlipSounds,
  playBookOpenSound,
  playPageFlipSound,
} from '../utils/flipSound';
import {
  getFlipbookRefCode,
  trackFlipbookEvent,
  useFlipbookAnalytics,
} from '../utils/flipbookAnalytics';
import { apiFetch } from '../utils/apiClient';
import { useAppMode } from '../context/ModeContext';
import { SafeImage } from '../components/SafeImage';
import { UtechRoadmapSCurve } from '../components/UtechRoadmapSCurve';
import {
  DOMESTIC_PARTNER_GROUPS,
  INTL_PARTNER_GROUPS,
} from '../data/flipbookData';
import {
  UTECH_LOGOS,
  UTECH_PHOTOS,
  UTECH_CORE_4T,
  UTECH_ECOSYSTEM_3TIERS,
  UTECH_FACULTIES,
  UTECH_MAJORS,
  UTECH_RESEARCH_PILLARS,
  UTECH_ADMISSIONS_2027_RULES,
  UTECH_ADMISSIONS_2027_TIPS,
  UTECH_ENROLL_4STEPS,
  UTECH_TOC_ITEMS,
  type UtechMajor,
} from '../data/utechFlipbookData';
import '../styles/utech-flipbook.css';

const TOTAL_PAGES = 24;

const COMPACT_QUERY = '(max-width: 900px), (max-width: 1180px) and (orientation: portrait)';
const COMPACT_PAGE_W = 640;
const COMPACT_PAGE_H = 784;
const SCALED_SPREAD_MAX_PAGE_W = 640;
const SPREAD_DESIGN_W = COMPACT_PAGE_W * 2;
const SWIPE_MIN_PX = 40;
const TAP_EDGE_RATIO = 0.3;
const GESTURE_IGNORE_SELECTOR = 'button, a, input, select, textarea, iframe, [role="button"], .mm2-board';

function computeSpreadScale(isPresenting: boolean): number | null {
  if (typeof window === 'undefined') return null;
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const availW = isPresenting ? vw - 110 : vw - 136;
  const availH = isPresenting ? Math.min(860, vh - 84) : Math.min(820, vh - 132);
  const bookW = Math.min(isPresenting ? 1480 : 1380, availW, availH * 1.6315);
  const naturalPageW = Math.min(bookW / 2, availH * (COMPACT_PAGE_W / COMPACT_PAGE_H));
  if (naturalPageW >= SCALED_SPREAD_MAX_PAGE_W) return null;
  return Math.max(0.3, Math.min(1, availW / SPREAD_DESIGN_W, availH / COMPACT_PAGE_H));
}

const stopFlipProps = {
  onMouseDown: (e: React.SyntheticEvent) => e.stopPropagation(),
  onPointerDown: (e: React.SyntheticEvent) => e.stopPropagation(),
  onTouchStart: (e: React.SyntheticEvent) => e.stopPropagation(),
};

const FlipbookLeavesGate = memo(
  function FlipbookLeavesGate({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
  },
  () => true
);

function getUtechMajorIcon(majorId: string, kIdx: number) {
  if (majorId === 'cntt') return [Code2, Database, Globe][kIdx % 3];
  if (majorId === 'dien-tu') return [CircuitBoard, Zap, Cpu][kIdx % 3];
  if (majorId === 'tu-dong-hoa') return [Cog, Cpu, Zap][kIdx % 3];
  if (majorId === 'ke-toan') return [TrendingUp, Briefcase, BookOpen][kIdx % 3];
  if (majorId === 'khach-san') return [Building2, Users, Sparkles][kIdx % 3];
  return [Plane, Compass, Globe][kIdx % 3];
}

function getUtechFacultyIcon(facId: string) {
  if (facId === 'cntt') return Code2;
  if (facId === 'ky-thuat') return Cpu;
  return Briefcase;
}

const UTECH_FACULTY_ACCENTS = ['#38bdf8', '#fb923c', '#2dd4bf'];

const UtechFacultyMap: React.FC<{ onFlipTo: (pageIdx: number) => void }> = ({ onFlipTo }) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeFac = UTECH_FACULTIES[activeIdx] || UTECH_FACULTIES[0];
  const ActiveIcon = getUtechFacultyIcon(activeFac.id);
  const facMajors = UTECH_MAJORS.filter((m) => m.facultyId === activeFac.id);
  const accent = UTECH_FACULTY_ACCENTS[activeIdx % UTECH_FACULTY_ACCENTS.length];

  return (
    <div
      className="mm2-board"
      style={{ '--mm2-accent': accent } as React.CSSProperties}
      {...stopFlipProps}
    >
      <div className="mm2-faculties">
        {UTECH_FACULTIES.map((fac, idx) => {
          const FacIcon = getUtechFacultyIcon(fac.id);
          const count = UTECH_MAJORS.filter((m) => m.facultyId === fac.id).length;
          return (
            <button
              key={fac.id}
              type="button"
              className={`mm2-fac ${idx === activeIdx ? 'active' : ''}`}
              style={{ '--mm2-fac-accent': UTECH_FACULTY_ACCENTS[idx % UTECH_FACULTY_ACCENTS.length] } as React.CSSProperties}
              onMouseEnter={() => setActiveIdx(idx)}
              onFocus={() => setActiveIdx(idx)}
              onClick={() => setActiveIdx(idx)}
            >
              <span className="mm2-fac-num">{fac.num}</span>
              <span className="mm2-fac-ico"><FacIcon size={15} /></span>
              <span className="mm2-fac-name">{fac.shortName}</span>
              <span className="mm2-fac-count">{count}</span>
            </button>
          );
        })}
      </div>

      <div className="mm2-panel" key={activeFac.id}>
        <ActiveIcon className="mm2-panel-watermark" size={185} strokeWidth={1.1} aria-hidden="true" />

        <div className="mm2-panel-head">
          <span className="mm2-panel-ico"><ActiveIcon size={22} /></span>
          <div className="mm2-panel-title">
            <span>KHOA {activeFac.num}</span>
            <strong>{activeFac.name}</strong>
          </div>
        </div>

        <div className="mm2-panel-count">
          <b>{facMajors.length}</b>
          <span>ngành đại học<br />chính quy</span>
        </div>

        <div className={`mm2-majors ${facMajors.length <= 3 ? 'is-few' : ''}`}>
          {facMajors.map((maj, mi) => {
            const globalIdx = UTECH_MAJORS.findIndex((x) => x.id === maj.id);
            const pageIdx = 13 + globalIdx;
            const MajIcon = getUtechMajorIcon(maj.id, 0);
            return (
              <button
                key={maj.id}
                type="button"
                className="mm2-major"
                style={{ animationDelay: `${mi * 45}ms` }}
                onClick={() => onFlipTo(pageIdx)}
                title={`Mở trang chi tiết ngành ${maj.name}`}
              >
                <span className="mm2-major-ico"><MajIcon size={13} /></span>
                <span className="mm2-major-label">{maj.name}</span>
                <ChevronRight size={13} className="mm2-major-arrow" />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

function resolveUtechPageLabel(pageIdx: number): string {
  if (pageIdx >= 13 && pageIdx <= 18) {
    const major = UTECH_MAJORS[pageIdx - 13];
    if (major) return `Ngành: ${major.name}`;
  }
  const fixed: Record<number, string> = {
    0: 'Bìa UTECH',
    1: 'Tổng quan UTECH',
    2: 'Triết lý Đại học Ứng dụng',
    3: 'Mục lục UTECH',
    4: 'Lịch sử 2008 → Nay',
    5: 'Sứ mệnh & Tầm nhìn',
    6: 'Giá trị cốt lõi 4T',
    7: 'Lộ trình 4 bước',
    8: 'Hệ sinh thái 3 bậc Hải Phong',
    9: 'Cơ sở vật chất & Lab',
    10: 'Đối tác Doanh nghiệp (1)',
    11: 'Đối tác Doanh nghiệp (2)',
    12: 'Sơ đồ 3 Khoa – 6 Ngành',
    19: 'Nghiên cứu khoa học',
    20: 'Tuyển sinh 2027 · Quy định mới',
    21: 'Tuyển sinh 2027 · Chiến lược 2K9',
    22: 'Hành trình 4 bước Nhập học',
    23: 'Bìa sau & Kết nối UTECH',
  };
  return fixed[pageIdx] || `Trang ${pageIdx + 1}`;
}

export const UtechFlipbook: React.FC = () => {
  const { isFullscreen } = useAppMode();
  const sourceRef = useRef<HTMLDivElement | null>(null);
  const hostRef = useRef<HTMLDivElement | null>(null);
  const pfRef = useRef<PageFlip | null>(null);
  const stageRef = useRef<HTMLElement | null>(null);
  const backFlipRafRef = useRef(0);
  const currentPageRef = useRef<number>(0);
  const touchStartRef = useRef<{ x: number; y: number; t: number; ignore: boolean } | null>(null);
  const lastTouchEndRef = useRef<number>(0);

  const [isCompact, setIsCompact] = useState<boolean>(
    () => typeof window !== 'undefined' && window.matchMedia(COMPACT_QUERY).matches
  );
  const [compactScale, setCompactScale] = useState<number>(0.6);
  const [spreadScale, setSpreadScale] = useState<number | null>(() =>
    typeof window !== 'undefined' && window.matchMedia(COMPACT_QUERY).matches ? null : computeSpreadScale(false)
  );
  const spreadScaleRef = useRef<number>(spreadScale ?? 1);
  const isScaledSpread = !isCompact && spreadScale !== null;
  const [showSwipeHint, setShowSwipeHint] = useState<boolean>(false);

  const [currentPage, setCurrentPage] = useState<number>(0);
  const [showTocDrawer, setShowTocDrawer] = useState<boolean>(false);
  const [tocFacultyFilter, setTocFacultyFilter] = useState<string>('all');
  const [modalMajor, setModalMajor] = useState<UtechMajor | null>(null);
  const [regModalOpen, setRegModalOpen] = useState<boolean>(false);
  const [regFullName, setRegFullName] = useState<string>('');
  const [regPhone, setRegPhone] = useState<string>('');
  const [regEmail, setRegEmail] = useState<string>('');
  const [regMajor, setRegMajor] = useState<string>(UTECH_MAJORS[0]?.name || 'Công nghệ thông tin');
  const [regGradYear, setRegGradYear] = useState<string>('2026');
  const [regNotes, setRegNotes] = useState<string>('');
  const [regWebsite, setRegWebsite] = useState<string>('');
  const [regSubmitting, setRegSubmitting] = useState<boolean>(false);
  const [regSuccess, setRegSuccess] = useState<string>('');
  const [regError, setRegError] = useState<string>('');
  const [zoomed, setZoomed] = useState<boolean>(false);
  const [copiedMsg, setCopiedMsg] = useState<string>('');

  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => {
    try {
      return localStorage.getItem('ctech_flipbook_sound') !== 'off';
    } catch {
      return true;
    }
  });
  const soundEnabledRef = useRef<boolean>(soundEnabled);

  const [isPresenting, setIsPresenting] = useState<boolean>(false);
  const [slideMode, setSlideMode] = useState<'spread' | 'single'>('spread');
  const [singleSide, setSingleSide] = useState<'left' | 'right'>('left');
  const [laserOn, setLaserOn] = useState<boolean>(false);
  const [laserPos, setLaserPos] = useState<{ x: number; y: number }>({ x: -100, y: -100 });
  const [hudVisible, setHudVisible] = useState<boolean>(true);
  const hadNativeFsRef = useRef<boolean>(false);
  const lastSoundFlipRef = useRef<number>(0);

  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
    try {
      localStorage.setItem('ctech_flipbook_sound', soundEnabled ? 'on' : 'off');
    } catch {
      // ignore storage errors
    }
  }, [soundEnabled]);

  useEffect(() => {
    preloadFlipSounds();
    if (soundEnabledRef.current) playBookOpenSound();
  }, []);

  useFlipbookAnalytics('utech', currentPage, resolveUtechPageLabel);

  useEffect(() => {
    currentPageRef.current = currentPage;
  }, [currentPage]);

  useEffect(() => {
    const mq = window.matchMedia(COMPACT_QUERY);
    const onChange = () => setIsCompact(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (!isCompact) return;
    const stage = stageRef.current;
    if (!stage) return;
    const measure = () => {
      const cs = getComputedStyle(stage);
      const w = stage.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      const h = stage.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
      if (w <= 0 || h <= 0) return;
      setCompactScale(Math.max(0.3, Math.min(w / COMPACT_PAGE_W, h / COMPACT_PAGE_H)));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(stage);
    return () => ro.disconnect();
  }, [isCompact]);

  useEffect(() => {
    if (isCompact) {
      setSpreadScale(null);
      return;
    }
    const measure = () => {
      const s = computeSpreadScale(isPresenting);
      if (s !== null) spreadScaleRef.current = s;
      setSpreadScale(s);
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [isCompact, isPresenting, isFullscreen]);

  useEffect(() => {
    if (!isCompact) return;
    setShowSwipeHint(true);
    const t = setTimeout(() => setShowSwipeHint(false), 4200);
    return () => clearTimeout(t);
  }, [isCompact]);

  useEffect(() => {
    const src = sourceRef.current;
    const host = hostRef.current;
    if (!src || !host) return;

    const leafNodes = Array.from(src.querySelectorAll<HTMLElement>(':scope > .fb-leaf-node'));
    if (leafNodes.length === 0) return;
    if (leafNodes.length > TOTAL_PAGES) {
      leafNodes.slice(TOTAL_PAGES).forEach((node) => node.remove());
    }

    const pfBlock = document.createElement('div');
    pfBlock.className = 'fb3d-stf-book';
    host.innerHTML = '';
    host.appendChild(pfBlock);
    leafNodes.forEach((node) => pfBlock.appendChild(node));

    const startPage = Math.max(0, Math.min(TOTAL_PAGES - 1, currentPageRef.current));
    const pf = new PageFlip(
      pfBlock,
      isCompact
        ? {
            width: COMPACT_PAGE_W,
            height: COMPACT_PAGE_H,
            size: 'fixed',
            drawShadow: true,
            maxShadowOpacity: 0.25,
            flippingTime: 520,
            showCover: false,
            showPageCorners: false,
            disableFlipByClick: true,
            usePortrait: true,
            mobileScrollSupport: false,
            useMouseEvents: false,
            startPage,
          }
        : isScaledSpread
          ? {
              width: COMPACT_PAGE_W,
              height: COMPACT_PAGE_H,
              size: 'fixed',
              drawShadow: true,
              maxShadowOpacity: 0.25,
              flippingTime: 560,
              showCover: false,
              showPageCorners: true,
              disableFlipByClick: true,
              usePortrait: false,
              mobileScrollSupport: false,
              swipeDistance: 25,
              clickEventForward: true,
              useMouseEvents: true,
              startPage,
            }
          : {
              width: 620,
              height: 760,
              size: 'stretch',
              minWidth: 340,
              maxWidth: 740,
              minHeight: 460,
              maxHeight: 860,
              drawShadow: true,
              maxShadowOpacity: 0.25,
              flippingTime: 560,
              showCover: false,
              showPageCorners: true,
              disableFlipByClick: true,
              usePortrait: true,
              mobileScrollSupport: false,
              swipeDistance: 25,
              clickEventForward: true,
              useMouseEvents: true,
              startPage,
            }
    );

    pf.loadFromHTML(leafNodes);

    if (isScaledSpread) {
      const ui = (pf as unknown as { getUI(): unknown }).getUI() as {
        distElement: HTMLElement;
        getMousePos: (x: number, y: number) => { x: number; y: number };
      };
      ui.getMousePos = (x, y) => {
        const r = ui.distElement.getBoundingClientRect();
        const s = spreadScaleRef.current || 1;
        return { x: (x - r.left) / s, y: (y - r.top) / s };
      };
    }

    const fc = (pf as unknown as {
      getFlipController?: () => {
        getBoundsRect: () => { width: number; height: number };
        render: { convertToBook: (pt: { x: number; y: number }) => { x: number; y: number } };
        isPointOnCorners: (pt: { x: number; y: number }) => boolean;
      };
    }).getFlipController?.();

    if (fc && fc.render && fc.getBoundsRect) {
      fc.isPointOnCorners = (pt) => {
        const rect = fc.getBoundsRect();
        const s = 64;
        const n = fc.render.convertToBook(pt);
        return (
          n.x > 0 &&
          n.y > 0 &&
          n.x < rect.width &&
          n.y < rect.height &&
          (n.x < s || n.x > rect.width - s) &&
          (n.y < s || n.y > rect.height - s)
        );
      };
    }

    const blockInteractiveFlip = (ev: Event) => {
      const target = ev.target as HTMLElement | null;
      if (target?.closest('button, a, input, select, iframe, [role="button"], .fb3d-toc-inner, .mm2-board')) {
        ev.stopPropagation();
      }
    };
    pfBlock.addEventListener('mousedown', blockInteractiveFlip, true);
    pfBlock.addEventListener('touchstart', blockInteractiveFlip, true);

    pf.on('flip', (e) => {
      setCurrentPage(e.data);
      if (soundEnabledRef.current && Date.now() - lastSoundFlipRef.current > 950) {
        lastSoundFlipRef.current = Date.now();
        playPageFlipSound();
      }
    });

    pf.on('changeState', (e) => {
      const stateStr = String(e.data);
      if (stateStr === 'flipping' && soundEnabledRef.current && Date.now() - lastSoundFlipRef.current > 240) {
        lastSoundFlipRef.current = Date.now();
        if (pf.getCurrentPageIndex() === 0) {
          playBookOpenSound();
        } else {
          playPageFlipSound();
        }
      }
    });

    pfRef.current = pf;

    const purgeDuplicateLeaves = () => {
      src.querySelectorAll(':scope > .fb-leaf-node').forEach((node) => {
        if (!pfBlock.contains(node)) node.remove();
      });
    };
    purgeDuplicateLeaves();
    const dupObserver = new MutationObserver(() => purgeDuplicateLeaves());
    dupObserver.observe(src, { childList: true });

    return () => {
      if (backFlipRafRef.current) {
        cancelAnimationFrame(backFlipRafRef.current);
        backFlipRafRef.current = 0;
      }
      dupObserver.disconnect();
      pfBlock.removeEventListener('mousedown', blockInteractiveFlip, true);
      pfBlock.removeEventListener('touchstart', blockInteractiveFlip, true);
      leafNodes.forEach((node) => {
        node.removeAttribute('style');
        node.classList.remove('stf__item', '--left', '--right', '--simple');
        src.appendChild(node);
      });
      try {
        pf.destroy();
      } catch {
        // ignore HMR teardown
      }
      pfRef.current = null;
    };
  }, [isCompact, isScaledSpread]);

  const triggerFlipPrev = useCallback((pf: PageFlip) => {
    const internal = pf as unknown as {
      getBoundsRect(): { left: number; top: number; height: number; pageWidth: number };
      getOrientation(): string;
      getFlipController(): {
        flip(pos: { x: number; y: number }): void;
        fold(pos: { x: number; y: number }): void;
        stopMove(): void;
      };
    };
    const rect = internal.getBoundsRect();
    const controller = internal.getFlipController();
    if (internal.getOrientation() !== 'portrait') {
      controller.flip({ x: rect.left + 10, y: rect.top + rect.height - 2 });
      return;
    }

    if (backFlipRafRef.current) return;
    if (soundEnabledRef.current && Date.now() - lastSoundFlipRef.current > 240) {
      lastSoundFlipRef.current = Date.now();
      playPageFlipSound();
    }
    const pw = rect.pageWidth;
    const startX = rect.left + pw + 2;
    const endX = rect.left + pw * 2 - 6;
    const startY = rect.top + rect.height - 2;
    const liftY = rect.top + rect.height * 0.93;
    const duration = 620;
    const t0 = performance.now();
    const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    const step = (now: number) => {
      const t = Math.min(1, (now - t0) / duration);
      const e = ease(t);
      const arc = Math.sin(Math.PI * t);
      controller.fold({ x: startX + (endX - startX) * e, y: startY + (liftY - startY) * arc });
      if (t < 1) {
        backFlipRafRef.current = requestAnimationFrame(step);
      } else {
        backFlipRafRef.current = 0;
        controller.stopMove();
      }
    };
    backFlipRafRef.current = requestAnimationFrame(step);
  }, []);

  const triggerFlipNext = useCallback((pf: PageFlip) => {
    const internal = pf as unknown as {
      getBoundsRect(): { left: number; top: number; height: number; pageWidth: number };
      getFlipController(): { flip(pos: { x: number; y: number }): void };
    };
    const rect = internal.getBoundsRect();
    internal.getFlipController().flip({
      x: rect.left + rect.pageWidth * 2 - 10,
      y: rect.top + rect.height - 2,
    });
  }, []);

  const flipTo = useCallback(
    (pageIndex: number) => {
      const target = Math.max(0, Math.min(TOTAL_PAGES - 1, pageIndex));
      setSingleSide(target % 2 === 1 ? 'right' : 'left');
      const pf = pfRef.current;
      if (pf) {
        const cur = pf.getCurrentPageIndex();
        if (Math.abs(target - cur) > 4) {
          pf.turnToPage(target);
          setCurrentPage(target);
          if (soundEnabledRef.current && Date.now() - lastSoundFlipRef.current > 140) {
            lastSoundFlipRef.current = Date.now();
            playPageFlipSound();
          }
        } else if (target < cur) {
          const internal = pf as unknown as {
            getPageCollection(): {
              getCurrentSpreadIndex(): number;
              getSpreadIndexByPage(page: number): number | null;
              setCurrentSpreadIndex(spread: number): void;
            };
          };
          const pages = internal.getPageCollection();
          const curSpread = pages.getCurrentSpreadIndex();
          const targetSpread = pages.getSpreadIndexByPage(target);
          if (targetSpread !== null && targetSpread < curSpread) {
            pages.setCurrentSpreadIndex(targetSpread + 1);
            triggerFlipPrev(pf);
          } else {
            pf.turnToPage(target);
            setCurrentPage(target);
          }
        } else if (target === cur + 1) {
          triggerFlipNext(pf);
        } else if (target - cur <= 3) {
          pf.flip(target, 'bottom');
        } else {
          pf.turnToPage(target);
          setCurrentPage(target);
        }
      }
      setShowTocDrawer(false);
    },
    [triggerFlipPrev, triggerFlipNext]
  );

  const flipNext = useCallback(() => {
    const pf = pfRef.current;
    if (!pf || pf.getCurrentPageIndex() >= TOTAL_PAGES - 1) return;
    triggerFlipNext(pf);
  }, [triggerFlipNext]);

  const flipPrev = useCallback(() => {
    const pf = pfRef.current;
    if (!pf || pf.getCurrentPageIndex() <= 0) return;
    triggerFlipPrev(pf);
  }, [triggerFlipPrev]);

  const enterPresentation = useCallback(() => {
    trackFlipbookEvent({
      school: 'utech',
      eventType: 'slide_mode',
      pageNum: currentPageRef.current + 1,
      targetLabel: resolveUtechPageLabel(currentPageRef.current),
    });
    setShowTocDrawer(false);
    setZoomed(false);
    setIsPresenting(true);
    setHudVisible(true);
    if (!document.fullscreenElement) {
      hadNativeFsRef.current = false;
      document.documentElement
        .requestFullscreen?.()
        .then(() => {
          hadNativeFsRef.current = true;
        })
        .catch(() => {});
    } else {
      hadNativeFsRef.current = true;
    }
  }, []);

  const exitPresentation = useCallback(() => {
    setIsPresenting(false);
    setLaserOn(false);
    setShowTocDrawer(false);
    if (document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  useEffect(() => {
    const onFsChange = () => {
      const active = Boolean(document.fullscreenElement);
      if (active) {
        hadNativeFsRef.current = true;
      } else if (hadNativeFsRef.current) {
        hadNativeFsRef.current = false;
        setIsPresenting(false);
        setLaserOn(false);
      }
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  useEffect(() => {
    const pf = pfRef.current as unknown as { update?: () => void } | null;
    const t = setTimeout(() => {
      try {
        pf?.update?.();
        window.dispatchEvent(new Event('resize'));
      } catch {
        // ignore update error
      }
    }, 120);
    return () => clearTimeout(t);
  }, [isPresenting]);

  useEffect(() => {
    if (!isPresenting) return;
    let timer = setTimeout(() => setHudVisible(false), 2800);
    const onMove = (ev: MouseEvent) => {
      setHudVisible(true);
      if (laserOn) {
        setLaserPos({ x: ev.clientX, y: ev.clientY });
      }
      clearTimeout(timer);
      timer = setTimeout(() => setHudVisible(false), 2800);
    };
    window.addEventListener('mousemove', onMove);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('mousemove', onMove);
    };
  }, [isPresenting, laserOn]);

  const nextSlide = useCallback(() => {
    if (isPresenting && slideMode === 'single') {
      const leftIdx = currentPage % 2 === 0 ? currentPage : currentPage - 1;
      if (singleSide === 'left' && leftIdx + 1 < TOTAL_PAGES) {
        setSingleSide('right');
        if (soundEnabledRef.current) playPageFlipSound();
        return;
      }
      if (leftIdx + 2 < TOTAL_PAGES) {
        setSingleSide('left');
        flipNext();
      }
      return;
    }
    flipNext();
  }, [isPresenting, slideMode, singleSide, currentPage, flipNext]);

  const prevSlide = useCallback(() => {
    if (isPresenting && slideMode === 'single') {
      const leftIdx = currentPage % 2 === 0 ? currentPage : currentPage - 1;
      if (singleSide === 'right') {
        setSingleSide('left');
        if (soundEnabledRef.current) playPageFlipSound();
        return;
      }
      if (leftIdx > 0) {
        setSingleSide('right');
        flipPrev();
      }
      return;
    }
    flipPrev();
  }, [isPresenting, slideMode, singleSide, currentPage, flipPrev]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (regModalOpen && e.key === 'Escape') {
        setRegModalOpen(false);
        return;
      }
      if (modalMajor && e.key === 'Escape') {
        setModalMajor(null);
        return;
      }
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key === 'ArrowRight' || e.key === 'PageDown' || (isPresenting && e.key === ' ')) {
        if (isPresenting && e.key === ' ') e.preventDefault();
        nextSlide();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        prevSlide();
      } else if (isPresenting && e.key === 'Escape') {
        exitPresentation();
      } else if (isPresenting && (e.key === 'l' || e.key === 'L')) {
        setLaserOn((v) => !v);
      } else if (isPresenting && (e.key === 's' || e.key === 'S')) {
        setSlideMode((m) => (m === 'spread' ? 'single' : 'spread'));
      } else if (isPresenting && (e.key === 'm' || e.key === 'M')) {
        setSoundEnabled((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isPresenting, nextSlide, prevSlide, exitPresentation, modalMajor, regModalOpen]);

  const handleTapZone = useCallback(
    (clientX: number, target: EventTarget | null) => {
      if ((target as HTMLElement | null)?.closest(GESTURE_IGNORE_SELECTOR)) return;
      const outer = hostRef.current?.parentElement;
      if (!outer) return;
      const r = outer.getBoundingClientRect();
      if (clientX < r.left + r.width * TAP_EDGE_RATIO) flipPrev();
      else if (clientX > r.right - r.width * TAP_EDGE_RATIO) flipNext();
    },
    [flipPrev, flipNext]
  );

  const onStageTouchStart = (e: React.TouchEvent) => {
    if (!isCompact || e.touches.length !== 1) {
      touchStartRef.current = null;
      return;
    }
    const t = e.touches[0];
    touchStartRef.current = {
      x: t.clientX,
      y: t.clientY,
      t: Date.now(),
      ignore:
        (window.visualViewport?.scale ?? 1) > 1.05 ||
        Boolean((e.target as HTMLElement).closest(GESTURE_IGNORE_SELECTOR)),
    };
  };

  const onStageTouchEnd = (e: React.TouchEvent) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!isCompact || !start || start.ignore || e.changedTouches.length !== 1) return;
    lastTouchEndRef.current = Date.now();
    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) >= SWIPE_MIN_PX && Math.abs(dx) > Math.abs(dy) * 1.2) {
      setShowSwipeHint(false);
      if (dx < 0) flipNext();
      else flipPrev();
      return;
    }
    if (Math.abs(dx) < 10 && Math.abs(dy) < 10 && Date.now() - start.t < 400) {
      handleTapZone(t.clientX, e.target);
    }
  };

  const onStageClick = (e: React.MouseEvent) => {
    if (!isCompact || Date.now() - lastTouchEndRef.current < 700) return;
    handleTapZone(e.clientX, e.target);
  };

  const openRegModal = useCallback((majorName?: string) => {
    if (majorName) {
      setRegMajor(majorName);
    }
    setRegSuccess('');
    setRegError('');
    setRegModalOpen(true);
    trackFlipbookEvent({
      school: 'utech',
      eventType: 'cta_click',
      pageNum: currentPageRef.current + 1,
      targetLabel: majorName ? `Đăng ký nhanh: ${majorName}` : 'Đăng ký tư vấn UTECH',
    });
  }, []);

  const handleQuickRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setRegSuccess('');
    setRegError('');

    if (!regFullName.trim() || !regPhone.trim() || !regMajor) {
      setRegError('Vui lòng nhập họ tên, số điện thoại và ngành quan tâm.');
      return;
    }

    setRegSubmitting(true);
    try {
      const res = await apiFetch('/api/admissions/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          school: 'utech',
          full_name: regFullName,
          phone: regPhone,
          email: regEmail,
          major_interest: regMajor,
          graduation_year: regGradYear,
          notes: regNotes,
          ref_code: getFlipbookRefCode(),
          website: regWebsite,
        }),
      });
      if (res.success) {
        setRegSuccess(
          res.message || 'Đăng ký thành công! Ban tư vấn UTECH sẽ liên hệ với bạn sớm nhất.'
        );
        setRegFullName('');
        setRegPhone('');
        setRegEmail('');
        setRegNotes('');
      } else {
        setRegError(res.message || 'Không thể gửi đăng ký. Vui lòng thử lại.');
      }
    } catch (err: unknown) {
      setRegError(
        err instanceof Error ? err.message : 'Lỗi kết nối máy chủ. Vui lòng thử lại sau.'
      );
    } finally {
      setRegSubmitting(false);
    }
  };

  const copyConsultText = () => {
    const msg =
      'Tôi muốn nhận tư vấn tuyển sinh Đại học ứng dụng thực hành tại Trường Đại học Kỹ thuật – Công nghệ Bách Khoa (UTECH) – utech.edu.vn/dang-ky-tu-van.';
    navigator.clipboard?.writeText(msg).then(() => {
      setCopiedMsg('Đã sao chép thông tin kết nối UTECH!');
      setTimeout(() => setCopiedMsg(''), 2500);
    });
  };

  const spreadLeftIdx = currentPage % 2 === 0 ? currentPage : currentPage - 1;
  const activeSlidePageNum =
    slideMode === 'single' ? Math.min(TOTAL_PAGES, spreadLeftIdx + 1 + (singleSide === 'right' ? 1 : 0)) : null;
  const displayPageLabel = isCompact
    ? `Trang ${String(currentPage + 1).padStart(2, '0')} / ${TOTAL_PAGES}`
    : isPresenting && slideMode === 'single' && activeSlidePageNum !== null
      ? `Slide ${String(activeSlidePageNum).padStart(2, '0')} / ${TOTAL_PAGES}`
      : `Trang ${String(spreadLeftIdx + 1).padStart(2, '0')}–${String(Math.min(TOTAL_PAGES, spreadLeftIdx + 2)).padStart(2, '0')} / ${TOTAL_PAGES}`;

  const canGoPrev =
    isPresenting && slideMode === 'single' ? !(spreadLeftIdx === 0 && singleSide === 'left') : currentPage > 0;
  const canGoNext =
    isPresenting && slideMode === 'single' ? (activeSlidePageNum ?? 1) < TOTAL_PAGES : currentPage < TOTAL_PAGES - 1;

  return (
    <div
      className={`fb3d-app-shell utech-flipbook-scope ${isFullscreen || isPresenting ? 'is-fullscreen' : ''} ${
        isPresenting ? 'is-presenting' : ''
      } ${isPresenting && laserOn ? 'has-laser' : ''}`}
    >
      {isPresenting && laserOn && (
        <div
          className="fb3d-laser-dot"
          style={{ transform: `translate3d(${laserPos.x}px, ${laserPos.y}px, 0)` }}
          aria-hidden="true"
        />
      )}

      {/* Topbar */}
      <header className="fb3d-topbar">
        <div className="fb3d-topbar-left">
          <Link to="/" className="fb3d-icon-btn" title="Về trang tổng quan">
            <ArrowLeft size={16} />
            <span>Tổng quan</span>
          </Link>
          <div className="fb3d-brand-pill">
            <BookOpen size={15} />
            <span>Cẩm nang UTECH</span>
          </div>
        </div>

        <div className="fb3d-topbar-right">
          <button
            type="button"
            className={`fb3d-icon-btn ${soundEnabled ? 'is-active' : ''}`}
            onClick={() => setSoundEnabled((v) => !v)}
            title={soundEnabled ? 'Tắt âm thanh lật trang' : 'Bật âm thanh lật trang'}
          >
            {soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
            <span className="hide-sm">{soundEnabled ? 'Âm thanh' : 'Tắt tiếng'}</span>
          </button>
          <button type="button" className="fb3d-icon-btn" onClick={() => setShowTocDrawer((v) => !v)}>
            <List size={16} />
            <span>Mục lục</span>
          </button>
          {!isCompact && (
            <>
              <button type="button" className="fb3d-icon-btn" onClick={() => setZoomed((z) => !z)} title="Phóng to / Thu nhỏ">
                {zoomed ? <ZoomOut size={16} /> : <ZoomIn size={16} />}
              </button>
              <button
                type="button"
                className="fb3d-icon-btn primary-present"
                onClick={() => (isPresenting ? exitPresentation() : enterPresentation())}
                title="Mở chế độ Trình chiếu Slide toàn màn hình"
              >
                {isPresenting ? <Minimize2 size={16} /> : <Presentation size={16} />}
                <span className="hide-sm">{isPresenting ? 'Thoát' : 'Trình chiếu'}</span>
              </button>
            </>
          )}
        </div>
      </header>

      {/* Quick TOC Drawer */}
      {showTocDrawer && (
        <>
          <div className="tq-backdrop" onClick={() => setShowTocDrawer(false)} aria-hidden="true" />
          <div className="fb3d-toc-drawer tq-drawer">
            <div className="tq-head">
              <SafeImage className="tq-logo" src={UTECH_LOGOS.white} alt="Logo UTECH" />
              <div className="tq-head-text">
                <span>MỤC LỤC NHANH · UTECH</span>
                <strong>
                  <b>{TOTAL_PAGES}</b> trang · <b>3</b> Khoa · <b>{UTECH_MAJORS.length}</b> Ngành Đại học
                </strong>
              </div>
              <button type="button" className="tq-close" onClick={() => setShowTocDrawer(false)} aria-label="Đóng mục lục">
                <X size={18} />
              </button>
            </div>

            <div className="tq-section-title">CÁC PHẦN CỦA CẨM NANG</div>
            <div className="tq-grid">
              {UTECH_TOC_ITEMS.map((item) => {
                const isCurrent = Math.abs(currentPage - item.pageIdx) <= 1;
                return (
                  <button
                    key={item.pageNum}
                    type="button"
                    className={`tq-jump ${isCurrent ? 'active' : ''}`}
                    onClick={() => flipTo(item.pageIdx)}
                  >
                    <span className="tq-num">{item.pageNum}</span>
                    <span className="tq-label">{item.label}</span>
                    {isCurrent ? <span className="tq-now">Đang xem</span> : <ChevronRight size={15} className="tq-arrow" />}
                  </button>
                );
              })}
            </div>

            <div className="tq-section-title">6 NGÀNH ĐẠI HỌC CHÍNH QUY</div>
            <div className="tq-tabs">
              <button
                type="button"
                className={tocFacultyFilter === 'all' ? 'active' : ''}
                onClick={() => setTocFacultyFilter('all')}
              >
                Tất cả (6)
              </button>
              {UTECH_FACULTIES.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  className={tocFacultyFilter === f.id ? 'active' : ''}
                  onClick={() => setTocFacultyFilter(f.id)}
                >
                  {f.shortName}
                </button>
              ))}
            </div>
            <div className="tq-majors">
              {UTECH_MAJORS.map((m, idx) => {
                if (tocFacultyFilter !== 'all' && m.facultyId !== tocFacultyFilter) return null;
                const pIdx = 13 + idx;
                const MajIcon = getUtechMajorIcon(m.id, 0);
                return (
                  <button
                    key={m.id}
                    type="button"
                    className={`tq-major ${currentPage === pIdx ? 'active' : ''}`}
                    onClick={() => flipTo(pIdx)}
                  >
                    <span className="tq-major-ico"><MajIcon size={14} /></span>
                    <span className="tq-major-name">{m.name}</span>
                    <span className="tq-major-page">{String(pIdx + 1).padStart(2, '0')}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </>
      )}

      {/* Stage */}
      <main
        ref={stageRef}
        className="fb3d-stage"
        onTouchStart={onStageTouchStart}
        onTouchEnd={onStageTouchEnd}
        onClick={onStageClick}
      >
        {isCompact && showSwipeHint && (
          <div className="fb3d-swipe-hint" aria-hidden="true">
            <ChevronLeft size={16} />
            <span>Vuốt hoặc chạm mép trang để lật</span>
            <ChevronRight size={16} />
          </div>
        )}
        <button
          type="button"
          className={`fb3d-side-arrow left ${isPresenting && !hudVisible ? 'is-dimmed' : ''}`}
          onClick={prevSlide}
          disabled={!canGoPrev}
          aria-label="Trang trước"
        >
          <ChevronLeft size={24} />
        </button>

        <div
          className={`fb3d-stf-outer ${isCompact ? 'is-compact' : ''} ${isScaledSpread ? 'is-scaled-spread' : ''} ${
            zoomed && !isPresenting && !isCompact ? 'is-zoomed' : ''
          } ${isPresenting && slideMode === 'single' ? `slide-single focus-${singleSide}` : ''}`}
          style={
            isCompact
              ? { width: COMPACT_PAGE_W * compactScale, height: COMPACT_PAGE_H * compactScale }
              : isScaledSpread && spreadScale
                ? { width: SPREAD_DESIGN_W * spreadScale, height: COMPACT_PAGE_H * spreadScale }
                : undefined
          }
        >
          <div
            ref={hostRef}
            className="fb3d-stf-host"
            style={
              isCompact
                ? { width: COMPACT_PAGE_W, height: COMPACT_PAGE_H, transform: `scale(${compactScale})` }
                : isScaledSpread && spreadScale
                  ? { width: SPREAD_DESIGN_W, height: COMPACT_PAGE_H, transform: `scale(${spreadScale})` }
                  : undefined
            }
          />
        </div>

        {/* 24 UTECH PAGES */}
        <div ref={sourceRef} className="fb3d-page-source" aria-hidden="true">
          <FlipbookLeavesGate>
            {/* PAGE 01: COVER */}
            <div className="fb-leaf-node fb3d-page fb3d-cover front-hero">
              <div className="fb3d-cover-bg">
                <SafeImage src={UTECH_PHOTOS.coverCampus} alt="Toàn cảnh Campus UTECH" />
              </div>
              <div className="fb3d-cover-content">
                <div className="fb3d-cover-top-logo">
                  <SafeImage src={UTECH_LOGOS.white} alt="UTECH Logo" />
                </div>
                <span className="fb3d-cover-kicker">TRƯỜNG ĐẠI HỌC KỸ THUẬT – CÔNG NGHỆ BÁCH KHOA (UTECH)</span>
                <div className="fb3d-cover-slogan">
                  <span className="sl-row"><em>đại học</em> <strong>THỰC HÀNH</strong></span>
                  <span className="sl-row"><em>vững</em> <strong>TƯƠNG LAI</strong></span>
                </div>
                <div className="fb3d-cover-stats-bar">
                  <div><strong>2008</strong><span>Thành lập</span></div>
                  <div><strong>18+</strong><span>Năm phát triển</span></div>
                  <div><strong>06</strong><span>Ngành Đại học</span></div>
                  <div><strong>500+</strong><span>Đối tác DN</span></div>
                </div>
                <div className="fb3d-cover-hint">
                  {isCompact ? 'Vuốt hoặc chạm mép phải để lật sách →' : 'Kéo góc trang hoặc bấm mũi tên để lật sách →'}
                </div>
              </div>
              <div className="fb3d-page-foot light" style={{ position: 'relative', zIndex: 2 }}>
                <span>UTECH OFFICIAL HANDBOOK</span>
                <span>TRANG 01 / {TOTAL_PAGES}</span>
              </div>
            </div>

            {/* PAGE 02: OVERVIEW STATS */}
            <div className="fb-leaf-node fb3d-page ov2-page">
              <div className="ov2-head">
                <div className="ov2-eyebrow-row">
                  <span className="ov2-eyebrow">GIỚI THIỆU TỔNG QUAN UTECH</span>
                </div>
                <h2>
                  Đại học <span>Ứng dụng Thực hành</span>
                </h2>
                <p className="ov2-lead">
                  Được thành lập từ năm <strong>2008</strong> (tiền thân là Phân hiệu ĐH Công nghiệp TP.HCM), UTECH tiên phong mô hình{' '}
                  <strong>Đại học ứng dụng thực hành</strong> đầu tiên tại khu vực Hà Nội, gắn chặt đào tạo với chuẩn mực doanh nghiệp.
                </p>
              </div>

              <div className="ov2-kpi-grid">
                <div className="ov2-kpi-card is-featured">
                  <div className="ov2-kpi-top">
                    <span className="ov2-kpi-ico"><BriefcaseBusiness size={16} /></span>
                    <span className="ov2-kpi-tag">LIÊN KẾT</span>
                  </div>
                  <strong>500+</strong>
                  <span>Doanh nghiệp đồng xây dựng giáo trình &amp; tuyển dụng</span>
                </div>

                <div className="ov2-kpi-card">
                  <div className="ov2-kpi-top">
                    <span className="ov2-kpi-ico"><Clock size={16} /></span>
                    <span className="ov2-kpi-tag">BỀ DÀY</span>
                  </div>
                  <strong>18+ năm</strong>
                  <span>Kinh nghiệm đào tạo gắn thực tiễn từ 2008</span>
                </div>

                <div className="ov2-kpi-card">
                  <div className="ov2-kpi-top">
                    <span className="ov2-kpi-ico"><Building2 size={16} /></span>
                    <span className="ov2-kpi-tag">QUY MÔ</span>
                  </div>
                  <strong>3 Khoa · 6 Ngành</strong>
                  <span>Công nghệ thông tin · Kỹ thuật · Kinh tế – Quản trị</span>
                </div>
              </div>

              <div className="ov2-photo-card">
                <SafeImage src={UTECH_PHOTOS.flycamCampus} alt="Toàn cảnh khuôn viên UTECH nhìn từ trên cao" />
                <div className="ov2-photo-cap">
                  <div className="ov2-photo-cap-bar" />
                  <div>
                    <strong>Tiên phong Đại học ứng dụng thực hành tại Hà Nội</strong>
                    <span>Sinh viên rèn tư duy độc lập, thực hành ngay tại giảng đường, Lab &amp; doanh nghiệp</span>
                  </div>
                </div>
              </div>

              <div className="fb3d-page-foot">
                <span>TỔNG QUAN UTECH</span>
                <span>TRANG 02 / {TOTAL_PAGES}</span>
              </div>
            </div>

            {/* PAGE 03: FOREWORD & PHILOSOPHY (NO PRINCIPAL LETTER) */}
            <div className="fb-leaf-node fb3d-page fw2-page">
              <div className="fw2-top">
                <div className="fw2-bar-row">
                  <span className="fw2-eyebrow">TRIẾT LÝ GIÁO DỤC ĐẠI HỌC</span>
                  <span className="fw2-num-badge">03</span>
                </div>
                <h2 className="fw2-title">LỜI NÓI ĐẦU</h2>
                <div className="fw2-accent" />

                <div className="fw2-letter">
                  <p className="fw2-salutation">
                    Kính gửi Quý phụ huynh và các bạn thí sinh 2K9 thân mến,
                  </p>
                  <p>
                    Không dừng lại ở nghiên cứu lý thuyết trên giảng đường, sinh viên <strong>UTECH</strong> là những cử nhân, kỹ sư được rèn luyện tư duy giải quyết bài toán thực tế, làm chủ phần mềm, thiết bị mô phỏng và tiếp cận trực tiếp quy trình vận hành của doanh nghiệp ngay từ khi còn ngồi trên ghế nhà trường.
                  </p>
                  <p>
                    Triết lý xuyên suốt của UTECH là <strong>“Lấy người học làm trung tâm”</strong> — giúp sinh viên học đến đâu, ứng dụng làm được việc đến đó, tự tin thích ứng và tạo ra giá trị thực tiễn ngay khi tốt nghiệp.
                  </p>
                </div>
              </div>

              <div className="fw2-why-box">
                <div className="fw2-why-head">
                  <h3>Điểm tựa đào tạo tại UTECH</h3>
                </div>
                <div className="fw2-why-grid">
                  <div className="fw2-why-card">
                    <div className="fw2-wc-top"><strong>Thực hành song song lý thuyết</strong></div>
                    <p>Mỗi môn học đều gắn phòng Lab, phần mềm mô phỏng chuyên ngành và bài toán thật từ doanh nghiệp.</p>
                  </div>
                  <div className="fw2-why-card">
                    <div className="fw2-wc-top"><strong>Chuyên gia doanh nghiệp tham gia</strong></div>
                    <p>Chương trình được đồng xây dựng cùng doanh nghiệp, mời chuyên gia trực tiếp chia sẻ kinh nghiệm nghề.</p>
                  </div>
                  <div className="fw2-why-card">
                    <div className="fw2-wc-top"><strong>Đa ngoại ngữ chuyên ngành</strong></div>
                    <p>Chú trọng Tiếng Anh chuyên ngành kết hợp Tiếng Trung / Tiếng Nhật để mở rộng cơ hội nghề nghiệp.</p>
                  </div>
                  <div className="fw2-why-card">
                    <div className="fw2-wc-top"><strong>Chuỗi 500+ Đối tác tuyển dụng</strong></div>
                    <p>Đồng hành trong suốt quá trình thực tập, học bổng, tài trợ thiết bị và tiếp nhận nhân sự sau tốt nghiệp.</p>
                  </div>
                </div>
              </div>

              <div className="fb3d-page-foot">
                <span>TRIẾT LÝ ĐÀO TẠO UTECH</span>
                <span>TRANG 03 / {TOTAL_PAGES}</span>
              </div>
            </div>

            {/* PAGE 04: DYNAMIC TOC */}
            <div className="fb-leaf-node fb3d-page tc2-page">
              <div className="tc2-head">
                <span className="tc2-kicker">CẨM NANG TUYỂN SINH ĐẠI HỌC UTECH</span>
                <h2 className="tc2-title">Mục lục</h2>
                <span className="tc2-rule" aria-hidden="true" />
              </div>

              <div className="fb3d-toc-inner tc2-list" {...stopFlipProps}>
                {UTECH_TOC_ITEMS.slice(0, 11).map((it) => (
                  <button key={it.pageNum} type="button" className="tc2-row" onClick={() => flipTo(it.pageIdx)}>
                    <span className="tc2-num">{it.pageNum}</span>
                    <span className="tc2-label">{it.label}</span>
                    <ChevronRight className="tc2-arrow" size={15} />
                  </button>
                ))}

                <div className="tc2-extra">
                  <button type="button" className="tc2-chip" onClick={() => flipTo(20)}>
                    <span className="tc2-chip-num">21</span>
                    <span>Cẩm nang Tuyển sinh ĐH 2027 (2K9)</span>
                  </button>
                  <button type="button" className="tc2-chip" onClick={() => flipTo(22)}>
                    <span className="tc2-chip-num">23</span>
                    <span>Hành trình 4 bước Nhập học UTECH</span>
                  </button>
                </div>
              </div>

              <div className="tc2-logo">
                <span className="tc2-logo-line" aria-hidden="true" />
                <SafeImage src={UTECH_LOGOS.white} alt="Logo Đại học UTECH" />
                <span className="tc2-logo-line" aria-hidden="true" />
              </div>

              <div className="fb3d-page-foot">
                <span>BẤM VÀO MỤC ĐỂ LẬT TRANG</span>
                <span>TRANG 04 / {TOTAL_PAGES}</span>
              </div>
            </div>

            {/* PAGE 05: HISTORY (2008 -> UTECH) */}
            <div className="fb-leaf-node fb3d-page hs2-page">
              <div className="mv2-head">
                <div className="fw2-bar-row">
                  <span className="fw2-eyebrow">CHẶNG ĐƯỜNG HƠN 18 NĂM PHÁT TRIỂN</span>
                  <span className="fw2-num-badge">05</span>
                </div>
                <h2>Lịch sử <span>Hình thành</span></h2>
              </div>

              <p className="hs2-intro">
                Trường Đại học Kỹ thuật – Công nghệ Bách Khoa (<strong>UTECH</strong>) khởi nguồn từ năm <strong>2008</strong> với tiền thân là Phân hiệu của <strong>Đại học Công nghiệp Thành phố Hồ Chí Minh</strong>, kiên định triết lý giáo dục đại học ứng dụng thực hành tại Thủ đô Hà Nội.
              </p>

              <div className="hs2-body">
                <ol className="hs2-timeline">
                  <li className="hs2-step hs2-step--green">
                    <div className="hs2-year-row">
                      <span className="hs2-node" aria-hidden="true" />
                      <span className="hs2-year">2008</span>
                      <span className="hs2-tag">Khởi nguồn</span>
                    </div>
                    <p>
                      Thành lập cơ sở đào tạo tiền thân — Phân hiệu Đại học Công nghiệp TP. Hồ Chí Minh tại khu vực phía Bắc.
                    </p>
                  </li>
                  <li className="hs2-step hs2-step--gold">
                    <div className="hs2-year-row">
                      <span className="hs2-node" aria-hidden="true" />
                      <span className="hs2-year">Hiện nay</span>
                      <span className="hs2-tag">Đại học UTECH</span>
                    </div>
                    <p>
                      Phát triển thành <strong>Trường Đại học Kỹ thuật – Công nghệ Bách Khoa (UTECH)</strong> thuộc Hệ sinh thái Giáo dục Hải Phong Group với 3 trụ cột đào tạo:
                    </p>
                    <ul className="hs2-fields">
                      <li><Code2 size={13} /> Khoa Công nghệ thông tin</li>
                      <li><Cpu size={13} /> Khoa Kỹ thuật &amp; Tự động hóa</li>
                      <li><Briefcase size={13} /> Khoa Kinh tế – Quản trị</li>
                      <li><Globe size={13} /> 500+ Doanh nghiệp đồng hành</li>
                    </ul>
                  </li>
                </ol>

                <div className="hs2-photo">
                  <SafeImage src={UTECH_PHOTOS.historyCampus} alt="Lịch sử hình thành và phát triển UTECH" />
                  <span className="hs2-seal" aria-hidden="true">
                    <small>SINCE</small>
                    <strong>2008</strong>
                  </span>
                </div>
              </div>

              <div className="fb3d-page-foot">
                <span>LỊCH SỬ HÌNH THÀNH UTECH</span>
                <span>TRANG 05 / {TOTAL_PAGES}</span>
              </div>
            </div>

            {/* PAGE 06: MISSION & VISION */}
            <div className="fb-leaf-node fb3d-page mv2-page">
              <div className="mv2-head">
                <div className="fw2-bar-row">
                  <span className="fw2-eyebrow">ĐỊNH HƯỚNG CHIẾN LƯỢC</span>
                  <span className="fw2-num-badge">06</span>
                </div>
                <h2>Sứ mệnh <span>&amp; Tầm nhìn</span></h2>
              </div>

              <div className="mv2-duo">
                <div className="mv2-mission-card">
                  <span className="mv2-ghost-num" aria-hidden="true">01</span>
                  <div className="mv2-mission-body">
                    <span className="mv2-card-kicker">SỨ MỆNH (MISSION)</span>
                    <p>
                      Kiến tạo môi trường giáo dục đại học “Lấy người học làm trung tâm”, rèn tư duy độc lập, thực hành ngay tại giảng đường và doanh nghiệp.
                    </p>
                  </div>
                </div>

                <div className="mv2-link" aria-hidden="true"><span className="mv2-link-dot" /></div>

                <div className="mv2-vision-card">
                  <span className="mv2-ghost-num" aria-hidden="true">02</span>
                  <div className="mv2-vision-left">
                    <div className="mv2-vision-head">
                      <span className="mv2-v-kicker">TẦM NHÌN (VISION)</span>
                    </div>
                    <p>
                      Trở thành trường Đại học ứng dụng thực hành hàng đầu tại Việt Nam — nơi tiên phong kết nối tri thức với chuẩn mực doanh nghiệp hiện đại, cung cấp nguồn nhân lực Kỹ thuật – Công nghệ chất lượng cao cả trong nước và quốc tế.
                    </p>
                  </div>
                  <div className="mv2-vision-quote">
                    <span className="mv2-vq-mark">“</span>
                    <strong>Sẵn sàng thích ứng &amp; tạo giá trị thực tiễn ngay khi tốt nghiệp</strong>
                  </div>
                </div>
              </div>

              <div className="mv2-org-row">
                <div className="mv2-org-card">
                  <div className="mv2-org-head">
                    <span className="mv2-org-ico"><Building2 size={14} /></span>
                    <strong>3 Khoa – 6 Ngành Đại học Chính quy</strong>
                  </div>
                  <ul>
                    <li><strong>Khoa Công nghệ thông tin:</strong> Công nghệ thông tin (Phần mềm, Mạng, An ninh mạng).</li>
                    <li><strong>Khoa Kỹ thuật:</strong> CNKT Điện – Điện tử &amp; CNKT Điều khiển – Tự động hóa.</li>
                    <li><strong>Khoa Kinh tế – Quản trị:</strong> Kế toán, Quản trị khách sạn, Quản trị DV Du lịch &amp; Lữ hành.</li>
                  </ul>
                </div>

                <div className="mv2-org-photo">
                  <SafeImage src={UTECH_PHOTOS.missionCampus} alt="Hoạt động học tập tại UTECH" />
                </div>
              </div>

              <div className="fb3d-page-foot">
                <span>SỨ MỆNH · TẦM NHÌN UTECH</span>
                <span>TRANG 06 / {TOTAL_PAGES}</span>
              </div>
            </div>

            {/* PAGE 07: 4T CORE VALUES */}
            <div className="fb-leaf-node fb3d-page mv2-page">
              <div className="mv2-head">
                <div className="fw2-bar-row">
                  <span className="fw2-eyebrow">BẢN SẮC GIÁO DỤC UTECH</span>
                  <span className="fw2-num-badge">07</span>
                </div>
                <h2>Giá trị cốt lõi <span>4T</span></h2>
              </div>

              <p className="hs2-intro">
                Mọi chương trình đào tạo đại học tại UTECH được xây dựng xoay quanh bộ chuẩn mực <strong>4T</strong> — định hình thái độ nghề nghiệp và năng lực hành nghề bền vững cho sinh viên.
              </p>

              <div className="ut-4t-grid">
                {UTECH_CORE_4T.map((item, idx) => {
                  const CardIcon = [Wrench, Users, Zap, BriefcaseBusiness][idx % 4];
                  return (
                    <div key={item.num} className="ut-4t-card">
                      <div className="ut-4t-top">
                        <span className="ut-4t-num">CHUẨN {item.num}</span>
                        <span className="ut-card-ico"><CardIcon size={15} /></span>
                      </div>
                      <h4>{item.title}</h4>
                      <p>{item.desc}</p>
                    </div>
                  );
                })}
              </div>

              <div className="ut-photo-duo">
                <div className="ut-photo-card">
                  <SafeImage src="/brochure/utech/major-cntt.jpg" alt="Sinh viên UTECH thực hành nhóm" />
                  <span>Rèn tư duy độc lập &amp; tác phong chuẩn doanh nghiệp</span>
                </div>
                <div className="ut-photo-card">
                  <SafeImage src="/brochure/utech/major-dien-tu.jpg" alt="Thực hành phòng Lab tại UTECH" />
                  <span>Kết nối giảng đường với thực tế sản xuất &amp; dịch vụ</span>
                </div>
              </div>

              <div className="fb3d-page-foot">
                <span>4T — GIÁ TRỊ CỐT LÕI UTECH</span>
                <span>TRANG 07 / {TOTAL_PAGES}</span>
              </div>
            </div>

            {/* PAGE 08: 4-STEP PRACTICAL TRAINING ROADMAP (S-CURVE) */}
            <div className="fb-leaf-node fb3d-page rm-v2-page">
              <div className="rm-v2-page-head">
                <div className="fw2-bar-row">
                  <span className="fw2-eyebrow">CHƯƠNG TRÌNH ĐÀO TẠO CHÍNH QUY</span>
                  <span className="fw2-num-badge">08</span>
                </div>
                <h2>Lộ trình 4 Bước Thực hành</h2>
                <p className="rm-v2-sub">
                  Hành trình Đại học ứng dụng thực hành UTECH: học đến đâu, làm chủ kỹ năng đến đó · Chạm từng bước để xem chi tiết.
                </p>
              </div>
              <UtechRoadmapSCurve />
              <div className="fb3d-page-foot">
                <span>LỘ TRÌNH ĐÀO TẠO 4 BƯỚC</span>
                <span>TRANG 08 / {TOTAL_PAGES}</span>
              </div>
            </div>

            {/* PAGE 09: 3-TIER ECOSYSTEM (HAI PHONG GROUP) */}
            <div className="fb-leaf-node fb3d-page mv2-page">
              <div className="mv2-head">
                <div className="fw2-bar-row">
                  <span className="fw2-eyebrow">CHUỖI LIÊN THÔNG TOÀN DIỆN</span>
                  <span className="fw2-num-badge">09</span>
                </div>
                <h2>Hệ sinh thái <span>Hải Phong Group</span></h2>
              </div>

              <p className="hs2-intro">
                UTECH là mảnh ghép bậc Đại học trong Hệ sinh thái Giáo dục 3 bậc của <strong>Hải Phong Group</strong> (THPT – Cao đẳng – Đại học), kết hợp mạng lưới doanh nghiệp trong và ngoài nước.
              </p>

              <div className="ut-eco-stack">
                {UTECH_ECOSYSTEM_3TIERS.map((tier) => (
                  <div key={tier.name} className={`ut-eco-card ${tier.highlight ? 'is-highlight' : ''}`}>
                    <div className="ut-eco-logo">
                      <SafeImage src={tier.logo} alt={tier.name} />
                    </div>
                    <div>
                      <span className="ut-eco-tier">{tier.tier}</span>
                      <h4>{tier.name}</h4>
                      <p>{tier.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="ut-eco-banner">
                <SafeImage src={UTECH_PHOTOS.missionCampus} alt="Không gian giảng đường hệ sinh thái UTECH" />
                <span>Liên thông xuyên suốt từ Phổ thông · Cao đẳng · Đại học đến Doanh nghiệp</span>
              </div>

              <div className="fb3d-page-foot">
                <span>HỆ SINH THÁI GIÁO DỤC HẢI PHONG GROUP</span>
                <span>TRANG 09 / {TOTAL_PAGES}</span>
              </div>
            </div>

            {/* PAGE 10: FACILITIES & LABS */}
            <div className="fb-leaf-node fb3d-page mv2-page">
              <div className="mv2-head">
                <div className="fw2-bar-row">
                  <span className="fw2-eyebrow">KHÔNG GIAN HỌC TẬP CHUẨN DOANH NGHIỆP</span>
                  <span className="fw2-num-badge">10</span>
                </div>
                <h2>Cơ sở vật chất <span>&amp; Phòng Lab</span></h2>
              </div>

              <p className="hs2-intro">
                Sinh viên học tập và thực hành thật ngay trong không gian giảng đường hiện đại, xưởng thực hành kỹ thuật, thư viện học liệu số và khu sinh hoạt kết nối cộng đồng.
              </p>

              <div className="ut-4t-grid">
                <div className="ut-4t-card">
                  <div className="ut-4t-top">
                    <span className="ut-4t-num">KHU 01</span>
                    <span className="ut-card-ico"><Presentation size={15} /></span>
                  </div>
                  <h4>Giảng đường tương tác</h4>
                  <p>Phòng học tích hợp trình chiếu, thảo luận nhóm và học liệu số phục vụ phương pháp lấy người học làm trung tâm.</p>
                </div>
                <div className="ut-4t-card">
                  <div className="ut-4t-top">
                    <span className="ut-4t-num">KHU 02</span>
                    <span className="ut-card-ico"><Cpu size={15} /></span>
                  </div>
                  <h4>Phòng Lab &amp; Xưởng thực hành</h4>
                  <p>Trang bị máy tính cấu hình cao, phần mềm mô phỏng tính toán, mạch điện tử, cảm biến và thiết bị điều khiển tự động.</p>
                </div>
                <div className="ut-4t-card">
                  <div className="ut-4t-top">
                    <span className="ut-4t-num">KHU 03</span>
                    <span className="ut-card-ico"><BookOpen size={15} /></span>
                  </div>
                  <h4>Thư viện &amp; Tự nghiên cứu</h4>
                  <p>Kho giáo trình chuyên ngành Kỹ thuật – CNTT – Kinh tế cùng tài liệu ngoại ngữ và nghiên cứu khoa học.</p>
                </div>
                <div className="ut-4t-card">
                  <div className="ut-4t-top">
                    <span className="ut-4t-num">KHU 04</span>
                    <span className="ut-card-ico"><Users size={15} /></span>
                  </div>
                  <h4>Không gian Campus Life</h4>
                  <p>Khu sinh hoạt câu lạc bộ học thuật, kỹ năng mềm và sự kiện hướng nghiệp cùng doanh nghiệp.</p>
                </div>
              </div>

              <div className="ut-photo-duo">
                <div className="ut-photo-card">
                  <SafeImage src={UTECH_PHOTOS.campusLife1} alt="Không gian thư viện và tự học UTECH" />
                  <span>Không gian thư viện &amp; tự học hiện đại</span>
                </div>
                <div className="ut-photo-card">
                  <SafeImage src="/brochure/utech/major-tu-dong-hoa.jpg" alt="Phòng Lab Điều khiển và Tự động hóa UTECH" />
                  <span>Hệ thống phòng Lab thực hành chuyên sâu</span>
                </div>
              </div>

              <div className="fb3d-page-foot">
                <span>CƠ SỞ VẬT CHẤT UTECH</span>
                <span>TRANG 10 / {TOTAL_PAGES}</span>
              </div>
            </div>

            {/* PAGE 11: PARTNERS DOMESTIC & FDI (MIRRORED FROM CTECH) */}
            <div className="fb-leaf-node fb3d-page">
              <div className="fw2-bar-row">
                <span className="fb3d-eyebrow">MẠNG LƯỚI 500+ DOANH NGHIỆP ĐỐI TÁC (1/2)</span>
                <span className="fw2-num-badge">11</span>
              </div>
              <h2>Đồng hành Đào tạo &amp; Tuyển dụng</h2>
              <p className="fb3d-subnote">
                Hơn 500+ doanh nghiệp trong Hệ sinh thái Hải Phong Group đồng hành cùng UTECH xây dựng chuẩn đầu ra, thực tập thực tế và tuyển dụng sau tốt nghiệp.
              </p>

              <div className="fb3d-partner-sectors-logos">
                {DOMESTIC_PARTNER_GROUPS.map((grp) => (
                  <div key={grp.title} className={`p-logo-group ${grp.spanClass}`}>
                    <div className="p-logo-group-head">
                      <strong>{grp.title}</strong>
                    </div>
                    <div className="p-logo-group-grid">
                      {grp.items.map((it) => (
                        <div key={it.name} className="p-logo-tile" title={it.name}>
                          <SafeImage src={it.logo} alt={it.name} />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="fb3d-partner-spotlight">
                <SafeImage src="/brochure/pdf_library/p36_04.jpg" alt="Ngày hội Tuyển dụng & Hướng nghiệp Doanh nghiệp" />
                <div>
                  <strong>Mô hình 3 Nhà: Nhà trường – Doanh nghiệp – Sinh viên</strong>
                  <p>
                    1) Đồng xây dựng chuẩn đầu ra &amp; giáo trình · 2) Tiếp nhận sinh viên thực tập thực tế tại nhà máy/doanh nghiệp · 3) Trao học bổng, tài trợ thiết bị và tuyển dụng trực tiếp.
                  </p>
                </div>
              </div>

              <div className="fb3d-page-foot">
                <span>ĐỐI TÁC DOANH NGHIỆP (1/2)</span>
                <span>TRANG 11 / {TOTAL_PAGES}</span>
              </div>
            </div>

            {/* PAGE 12: PARTNERS INTERNATIONAL & ACADEMIC (MIRRORED FROM CTECH) */}
            <div className="fb-leaf-node fb3d-page">
              <div className="fw2-bar-row">
                <span className="fb3d-eyebrow">MẠNG LƯỚI HỢP TÁC &amp; VIỆC LÀM QUỐC TẾ (2/2)</span>
                <span className="fw2-num-badge">12</span>
              </div>
              <h2>Đối tác Quốc tế &amp; Học viện Liên kết</h2>

              <div className="fb3d-partner-sectors-logos intl-groups">
                {INTL_PARTNER_GROUPS.map((grp) => (
                  <div key={grp.title} className={`p-logo-group span-full ${grp.colsClass}`}>
                    <div className="p-logo-group-head">
                      <strong>{grp.title}</strong>
                    </div>
                    <div className="p-logo-group-grid">
                      {grp.items.map((it) => (
                        <div key={it.name} className="p-logo-tile intl-tall" title={it.name}>
                          <SafeImage src={it.logo} alt={it.name} />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="fb3d-partner-photos-row tall">
                <div className="p-photo-box">
                  <SafeImage src="/brochure/p34_0.jpg" alt="Ký kết đối tác Hàn Quốc" />
                  <span>Cơ hội thực tập &amp; làm việc tại doanh nghiệp FDI</span>
                </div>
                <div className="p-photo-box">
                  <SafeImage src="/brochure/p34_2.jpg" alt="Hợp tác Anabuki College Group Nhật Bản" />
                  <span>Mở rộng lộ trình học thuật &amp; nhân lực quốc tế</span>
                </div>
              </div>

              <div className="fb3d-page-foot">
                <span>HỢP TÁC QUỐC TẾ (2/2)</span>
                <span>TRANG 12 / {TOTAL_PAGES}</span>
              </div>
            </div>

            {/* PAGE 13: INTERACTIVE MAP OF 3 FACULTIES & 6 MAJORS */}
            <div className="fb-leaf-node fb3d-page fb3d-puzzle-page mm2-page">
              <div className="mm2-head">
                <div>
                  <span className="mm2-kicker">SƠ ĐỒ ĐÀO TẠO ĐẠI HỌC CHÍNH QUY UTECH</span>
                  <h2 className="mm2-title">
                    <span>3</span> Khoa Đào tạo · <span>6</span> Ngành Đại học
                  </h2>
                </div>
                <SafeImage className="mm2-head-logo" src={UTECH_LOGOS.white} alt="Logo UTECH" />
              </div>

              <UtechFacultyMap onFlipTo={flipTo} />

              <div className="fb3d-page-foot">
                <span>BẤM CHỌN NGÀNH ĐỂ XEM CHI TIẾT</span>
                <span>TRANG 13 / {TOTAL_PAGES}</span>
              </div>
            </div>

            {/* PAGES 14–19: 6 UTECH MAJORS (EXACTLY 1 PAGE PER MAJOR) */}
            {UTECH_MAJORS.map((major, idx) => {
              const pNum = String(14 + idx).padStart(2, '0');
              const titleLen = major.name.length;
              const titleLenCls =
                titleLen > 38 ? 'len-xxl' : titleLen > 29 ? 'len-xl' : titleLen > 22 ? 'len-lg' : titleLen > 15 ? 'len-md' : '';

              return (
                <div key={major.id} className="fb-leaf-node fb3d-page vid-page-single mj-page">
                  <div className="mj-hero">
                    <div className="mj-hero-left">
                      <div className="mj-kicker-row">
                        <span className="mj-kicker">{major.facultyName}</span>
                      </div>
                      <h2 className={`mj-title ${titleLenCls}`}>{major.name}</h2>
                      <p className="mj-overview">{major.overview}</p>
                      <div className="mj-pills">
                        <span className="mj-pill-code">Đại học chính quy</span>
                        <div className="mj-top-actions" {...stopFlipProps}>
                          <button
                            type="button"
                            className="mj-action-btn"
                            onClick={() => flipTo(12)}
                            title="Quay về Sơ đồ 3 Khoa UTECH (Trang 13)"
                          >
                            <ArrowLeft size={11} /> 3 Khoa
                          </button>
                          <button
                            type="button"
                            className="mj-action-btn primary"
                            onClick={() => {
                              trackFlipbookEvent({
                                school: 'utech',
                                eventType: 'cta_click',
                                pageNum: 14 + idx,
                                targetLabel: `Chi tiết: ${major.name}`,
                              });
                              setModalMajor(major);
                            }}
                            title={`Xem đầy đủ Mục tiêu Kiến thức & Kỹ năng ngành ${major.name}`}
                          >
                            Chi tiết <ExternalLink size={11} />
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="mj-hero-right">
                      <div className="mj-hero-photo-wrap">
                        <SafeImage src={major.image} alt={major.name} />
                      </div>
                    </div>
                  </div>

                  <div className="mj-body">
                    <div className="mj-kpi-bar">
                      <div className="mj-kpi-item">
                        <div className="mj-kpi-ico"><Building2 size={16} strokeWidth={1.9} /></div>
                        <div className="mj-kpi-txt">
                          <strong className="is-text">{major.kpiLevel}</strong>
                          <span>Trình độ đào tạo</span>
                        </div>
                      </div>
                      <div className="mj-kpi-item">
                        <div className="mj-kpi-ico"><BookOpen size={16} strokeWidth={1.9} /></div>
                        <div className="mj-kpi-txt">
                          <strong className="is-text">{major.kpiModel}</strong>
                          <span>Định hướng</span>
                        </div>
                      </div>
                      <div className="mj-kpi-item">
                        <div className="mj-kpi-ico"><Globe size={16} strokeWidth={1.9} /></div>
                        <div className="mj-kpi-txt">
                          <strong className="is-text">{major.kpiLang}</strong>
                          <span>Ngoại ngữ / Công cụ</span>
                        </div>
                      </div>
                    </div>

                    <div className="mj-sec">
                      <div className="mj-sec-title">
                        <span className="mj-sec-bar" aria-hidden="true" />
                        <h3>Bạn sẽ được trang bị kỹ năng và kiến thức gì?</h3>
                      </div>
                      <div className="mj-learn-grid">
                        {major.skills3.map((sk, kIdx) => {
                          const CardIcon = getUtechMajorIcon(major.id, kIdx);
                          return (
                            <div key={kIdx} className="mj-learn-card">
                              <div className="mj-learn-head">
                                <div className="mj-learn-ico">
                                  <CardIcon size={15} strokeWidth={1.9} />
                                </div>
                                <strong>{sk.title}</strong>
                              </div>
                              <p className="mj-learn-desc">{sk.desc}</p>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div className="mj-bottom">
                      <div className="mj-highlights">
                        <div className="mj-sec-title">
                          <span className="mj-sec-bar" aria-hidden="true" />
                          <h3>Tại sao lại chọn {major.name}?</h3>
                        </div>
                        <ul className="mj-hl-list">
                          {major.whyChoose3.map((label, uIdx) => (
                            <li key={uIdx}>
                              <span className="mj-hl-tick-wrap" aria-hidden="true">
                                <Check size={11} strokeWidth={2.6} />
                              </span>
                              <span>{label}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mj-careers-card">
                        <div className="mj-careers-head">
                          <BriefcaseBusiness size={14} className="mj-careers-ico" strokeWidth={1.9} />
                          <span>Cơ hội nghề nghiệp</span>
                        </div>
                        <div className="mj-careers-body">
                          <div className="mj-careers-thumb">
                            <SafeImage src={major.careerPhoto} alt={`Nghề nghiệp ${major.name}`} />
                          </div>
                          <ul className="mj-careers-list">
                            {major.careers.map((job, ji) => (
                              <li key={ji}>
                                <span className="mj-careers-bullet" aria-hidden="true" />
                                <span>{job}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mj-wave-foot">
                    <svg className="mj-wave-svg" viewBox="0 0 640 44" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M0,44 C180,38 330,36 455,20 C535,9 590,2 640,0 L640,44 L0,44 Z" fill="#f5c238" />
                      <path d="M0,44 C210,43 355,40 475,24 C548,14 598,8 640,6 L640,44 L0,44 Z" fill="#0a784a" />
                    </svg>
                    <div className="mj-foot-labels">
                      <span className="mj-foot-left">NGÀNH ĐẠI HỌC · UTECH</span>
                      <span className="mj-foot-right">TRANG {pNum} / {TOTAL_PAGES}</span>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* PAGE 20: SCIENTIFIC RESEARCH & INNOVATION */}
            <div className="fb-leaf-node fb3d-page mv2-page">
              <div className="mv2-head">
                <div className="fw2-bar-row">
                  <span className="fw2-eyebrow">ĐẶC THÙ BẬC ĐẠI HỌC</span>
                  <span className="fw2-num-badge">20</span>
                </div>
                <h2>Nghiên cứu <span>&amp; Đổi mới sáng tạo</span></h2>
              </div>

              <p className="hs2-intro">
                Từ ý tưởng đến ứng dụng thực tế — UTECH phát triển 4 trụ cột học thuật giúp sinh viên rèn năng lực nghiên cứu, viết báo cáo khoa học và chuyển giao công nghệ.
              </p>

              <div className="ut-4t-grid">
                {UTECH_RESEARCH_PILLARS.map((rp) => (
                  <div key={rp.code} className="ut-4t-card">
                    <div className="ut-4t-top">
                      <span className="ut-4t-num">MẢNG {rp.code}</span>
                      <FlaskConical size={15} color="#08734d" />
                    </div>
                    <h4>{rp.title}</h4>
                    <p>{rp.desc}</p>
                  </div>
                ))}
              </div>

              <div className="fb3d-partner-spotlight">
                <SafeImage src="/brochure/utech/major-dien-tu.jpg" alt="Phòng thí nghiệm nghiên cứu ứng dụng UTECH" />
                <div>
                  <strong>Gắn kết Nghiên cứu với Nhu cầu Sản xuất</strong>
                  <p>Sinh viên tham gia thiết kế hệ thống điều khiển, phần mềm quản trị, phân tích tài chính hoặc giải pháp dịch vụ du lịch – khách sạn thực tế.</p>
                </div>
              </div>

              <div className="fb3d-page-foot">
                <span>NGHIÊN CỨU KHOA HỌC &amp; ĐỔI MỚI SÁNG TẠO</span>
                <span>TRANG 20 / {TOTAL_PAGES}</span>
              </div>
            </div>

            {/* PAGE 21: ADMISSIONS HANDBOOK 2027 (1/2) */}
            <div className="fb-leaf-node fb3d-page mv2-page">
              <div className="mv2-head">
                <div className="fw2-bar-row">
                  <span className="fw2-eyebrow">CẨM NANG THÍ SINH 2K9 · PHẦN 1/2</span>
                  <span className="fw2-num-badge">21</span>
                </div>
                <h2>Quy chế &amp; Kỳ thi <span>Đại học 2027</span></h2>
              </div>

              <p className="hs2-intro">
                Tổng hợp những thay đổi trọng tâm trong <strong>Quy chế tuyển sinh ĐH &amp; Lịch thi tốt nghiệp THPT 2027</strong> từ cẩm nang chính thức trên utech.edu.vn dành cho thế hệ 2K9.
              </p>

              <div className="ut-guide-list">
                {UTECH_ADMISSIONS_2027_RULES.map((item, idx) => (
                  <div key={item.title} className="ut-guide-item">
                    <div className="ut-guide-head">
                      <span className="ut-4t-num">ĐIỂM MỚI 0{idx + 1}</span>
                      <strong>{item.title}</strong>
                    </div>
                    <span>{item.desc}</span>
                  </div>
                ))}
              </div>

              <div className="fb3d-page-foot">
                <span>CẨM NANG TUYỂN SINH 2027 (1/2)</span>
                <span>TRANG 21 / {TOTAL_PAGES}</span>
              </div>
            </div>

            {/* PAGE 22: ADMISSIONS HANDBOOK 2027 (2/2) */}
            <div className="fb-leaf-node fb3d-page mv2-page">
              <div className="mv2-head">
                <div className="fw2-bar-row">
                  <span className="fw2-eyebrow">CẨM NANG THÍ SINH 2K9 · PHẦN 2/2</span>
                  <span className="fw2-num-badge">22</span>
                </div>
                <h2>Đặt nguyện vọng <span>&amp; Chi phí tại Hà Nội</span></h2>
              </div>

              <p className="hs2-intro">
                Nguyên tắc sắp xếp nguyện vọng thông minh, chọn tổ hợp môn tự chọn phù hợp ngành và chuẩn bị tài chính học tập bền vững khi theo học tại Hà Nội.
              </p>

              <div className="ut-guide-list">
                {UTECH_ADMISSIONS_2027_TIPS.map((item, idx) => (
                  <div key={item.title} className="ut-guide-item">
                    <div className="ut-guide-head">
                      <span className="ut-4t-num">KINH NGHIỆM 0{idx + 1}</span>
                      <strong>{item.title}</strong>
                    </div>
                    <span>{item.desc}</span>
                  </div>
                ))}
              </div>

              <div className="fb3d-page-foot">
                <span>CẨM NANG TUYỂN SINH 2027 (2/2)</span>
                <span>TRANG 22 / {TOTAL_PAGES}</span>
              </div>
            </div>

            {/* PAGE 23: ENROLLMENT 4-STEP JOURNEY */}
            <div className="fb-leaf-node fb3d-page mv2-page">
              <div className="mv2-head">
                <div className="fw2-bar-row">
                  <span className="fw2-eyebrow">ĐĂNG KÝ TƯ VẤN TUYỂN SINH</span>
                  <span className="fw2-num-badge">23</span>
                </div>
                <h2>Hành trình trở thành <span>Sinh viên UTECH</span></h2>
              </div>

              <p className="hs2-intro">
                Trở thành tân sinh viên UTECH ngay hôm nay qua quy trình tiếp nhận tư vấn và xét tuyển tinh gọn theo <strong>4 bước</strong> rõ ràng:
              </p>

              <div className="ut-steps-grid">
                {UTECH_ENROLL_4STEPS.map((st) => (
                  <div key={st.num} className="ut-step-card">
                    <span className="ut-step-badge">BƯỚC {st.num}</span>
                    <h4>{st.title}</h4>
                    <p>{st.desc}</p>
                  </div>
                ))}
              </div>

              <div className="ut-photo-duo">
                <div className="ut-photo-card">
                  <SafeImage src={UTECH_PHOTOS.campusLife1} alt="Không gian tư vấn và học tập UTECH" />
                  <span>Tư vấn chọn ngành theo sở thích &amp; năng lực</span>
                </div>
                <div className="ut-photo-card">
                  <SafeImage src="/brochure/utech/major-cntt.jpg" alt="Giảng viên và sinh viên UTECH thực hành" />
                  <span>Cộng đồng sinh viên thực hành năng động</span>
                </div>
              </div>

              <div className="fb3d-page-foot">
                <span>HÀNH TRÌNH NHẬP HỌC UTECH</span>
                <span>TRANG 23 / {TOTAL_PAGES}</span>
              </div>
            </div>

            {/* PAGE 24: BACK COVER (NO PLACEHOLDER LINES) */}
            <div className="fb-leaf-node fb3d-page fb3d-cover back bk-cover-v2">
              <div className="bk-top-head">
                <div className="bk-emblem">
                  <SafeImage src={UTECH_LOGOS.white} alt="UTECH Official Logo" />
                </div>
                <span className="bk-kicker">TRƯỜNG ĐẠI HỌC KỸ THUẬT – CÔNG NGHỆ BÁCH KHOA</span>
                <h2>Đại học Ứng dụng Thực hành · Khởi nguồn từ 2008</h2>
              </div>

              <div className="bk-contact-grid">
                <div className="bk-contact-pill">
                  <Globe size={14} className="bk-contact-ico" />
                  <span>Cổng thông tin chính thức: https://utech.edu.vn</span>
                </div>
                <div className="bk-contact-pill">
                  <Building2 size={14} className="bk-contact-ico" />
                  <span>Hệ sinh thái Giáo dục Hải Phong Group · Hà Nội</span>
                </div>
              </div>

              <div className="bk-actions" {...stopFlipProps} style={{ marginTop: 18 }}>
                <button
                  type="button"
                  className="bk-btn-gold"
                  onClick={() => openRegModal()}
                >
                  <span>ĐĂNG KÝ TƯ VẤN TRỰC TUYẾN</span>
                  <ArrowRight size={15} />
                </button>
                <button type="button" className="bk-btn-ghost" onClick={copyConsultText}>
                  <Copy size={14} /> Sao chép thông tin kết nối
                </button>
              </div>
              {copiedMsg && <p className="copied-toast bk-toast">{copiedMsg}</p>}

              <div className="fb3d-page-foot light">
                <span>UTECH OFFICIAL HANDBOOK</span>
                <span>TRANG {TOTAL_PAGES} / {TOTAL_PAGES}</span>
              </div>
            </div>
          </FlipbookLeavesGate>
        </div>

        <button
          type="button"
          className={`fb3d-side-arrow right ${isPresenting && !hudVisible ? 'is-dimmed' : ''}`}
          onClick={nextSlide}
          disabled={!canGoNext}
          aria-label="Trang tiếp theo"
        >
          <ChevronRight size={24} />
        </button>
      </main>

      {/* Presentation HUD */}
      {isPresenting && (
        <div className={`fb3d-present-hud ${hudVisible ? '' : 'is-hidden'}`} onMouseEnter={() => setHudVisible(true)}>
          <button type="button" className="fb3d-hud-btn" onClick={prevSlide} disabled={!canGoPrev} title="Slide trước (←)">
            <ChevronLeft size={16} />
          </button>
          <span className="fb3d-hud-counter">{displayPageLabel}</span>
          <button type="button" className="fb3d-hud-btn" onClick={nextSlide} disabled={!canGoNext} title="Slide sau (→ / Space)">
            <ChevronRight size={16} />
          </button>

          <span className="fb3d-hud-sep" />

          <button
            type="button"
            className={`fb3d-hud-btn ${slideMode === 'single' ? 'active' : ''}`}
            onClick={() => {
              setSlideMode((m) => (m === 'spread' ? 'single' : 'spread'));
              setSingleSide(currentPage % 2 === 1 ? 'right' : 'left');
            }}
            title="Đổi chế độ 2 trang / 1 trang phóng to (S)"
          >
            {slideMode === 'single' ? <Square size={14} /> : <Columns2 size={14} />}
            <span>{slideMode === 'single' ? '1 trang' : '2 trang'}</span>
          </button>

          <button
            type="button"
            className={`fb3d-hud-btn ${laserOn ? 'active' : ''}`}
            onClick={() => setLaserOn((v) => !v)}
            title="Bật/tắt con trỏ Laser (L)"
          >
            <Crosshair size={14} />
            <span>Laser</span>
          </button>

          <button
            type="button"
            className={`fb3d-hud-btn ${soundEnabled ? 'active' : ''}`}
            onClick={() => setSoundEnabled((v) => !v)}
            title="Bật/tắt âm thanh (M)"
          >
            {soundEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
          </button>

          <button type="button" className="fb3d-hud-btn" onClick={() => setShowTocDrawer((v) => !v)} title="Mục lục">
            <List size={14} />
            <span>Mục lục</span>
          </button>

          <span className="fb3d-hud-sep" />

          <button type="button" className="fb3d-hud-btn danger" onClick={exitPresentation} title="Thoát trình chiếu (Esc)">
            <X size={14} />
            <span>Thoát</span>
          </button>
        </div>
      )}

      {/* Bottom Control Bar */}
      <footer className="fb3d-bottom-bar">
        <div className="fb3d-nav-controls">
          <button type="button" onClick={() => flipTo(0)} disabled={currentPage === 0} title="Trang đầu">
            <ChevronsLeft size={16} />
          </button>
          <button type="button" onClick={flipPrev} disabled={currentPage === 0} title="Trang trước">
            <ChevronLeft size={16} />
          </button>

          <input
            type="range"
            min={0}
            max={TOTAL_PAGES - 1}
            value={currentPage}
            onChange={(e) => flipTo(Number(e.target.value))}
            aria-label="Thanh trượt chuyển trang"
            className="fb3d-slider"
          />

          <span className="fb3d-page-counter">
            <strong>{displayPageLabel}</strong>
          </span>

          <button type="button" onClick={flipNext} disabled={currentPage >= TOTAL_PAGES - 1} title="Trang tiếp">
            <ChevronRight size={16} />
          </button>
          <button type="button" onClick={() => flipTo(TOTAL_PAGES - 1)} disabled={currentPage >= TOTAL_PAGES - 1} title="Trang cuối">
            <ChevronsRight size={16} />
          </button>
        </div>
      </footer>

      {/* Major Detail Modal (Knowledge & Skill goals extracted from utech.edu.vn) */}
      {modalMajor && (
        <div className="ut-modal-backdrop" onClick={() => setModalMajor(null)} role="dialog" aria-modal="true">
          <div className="ut-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="ut-modal-head">
              <div>
                <span className="mj-kicker">{modalMajor.facultyName}</span>
                <h3>{modalMajor.name}</h3>
              </div>
              <button type="button" className="ut-modal-close" onClick={() => setModalMajor(null)} aria-label="Đóng">
                <X size={18} />
              </button>
            </div>

            <div className="ut-modal-sec">
              <h4>Mục tiêu kiến thức</h4>
              <ul>
                {modalMajor.knowledgeGoals.map((g, i) => (
                  <li key={i}>{g}</li>
                ))}
              </ul>
            </div>

            <div className="ut-modal-sec">
              <h4>Mục tiêu kỹ năng</h4>
              <ul>
                {modalMajor.skillGoals.map((g, i) => (
                  <li key={i}>{g}</li>
                ))}
              </ul>
            </div>

            <div className="ut-modal-sec">
              <h4>Cấu trúc chương trình &amp; Nơi làm việc</h4>
              <ul>
                {modalMajor.programBlocks.map((b, i) => (
                  <li key={i}>
                    <strong>{b.title}:</strong> {b.items}
                  </li>
                ))}
                <li>
                  <strong>Nơi làm việc:</strong> {modalMajor.workplaces.join(' · ')}
                </li>
              </ul>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'flex-end', gap: 10 }}>
              <button
                type="button"
                className="mj-action-btn primary"
                style={{ padding: '7px 14px', fontSize: 12.5 }}
                onClick={() => {
                  const chosenName = modalMajor.name;
                  setModalMajor(null);
                  openRegModal(chosenName);
                }}
              >
                <Send size={13} /> Đăng ký tư vấn ngành này
              </button>
              <a
                href={modalMajor.url}
                target="_blank"
                rel="noreferrer"
                className="mj-action-btn"
                style={{ padding: '7px 14px', fontSize: 12.5 }}
              >
                Mở trang gốc trên utech.edu.vn <ExternalLink size={13} />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Quick UTECH Registration Modal (stays inside flipbook for instant lead capture) */}
      {regModalOpen && (
        <div
          className="ut-modal-backdrop"
          onClick={() => setRegModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="ut-reg-title"
          {...stopFlipProps}
        >
          <div className="ut-modal-card ut-reg-card" onClick={(e) => e.stopPropagation()}>
            <div className="ut-modal-head">
              <div>
                <span className="mj-kicker">TUYỂN SINH ĐẠI HỌC CHÍNH QUY · UTECH</span>
                <h3 id="ut-reg-title">Đăng ký tư vấn tuyển sinh nhanh</h3>
              </div>
              <button
                type="button"
                className="ut-modal-close"
                onClick={() => setRegModalOpen(false)}
                aria-label="Đóng biểu mẫu đăng ký"
              >
                <X size={18} />
              </button>
            </div>

            {regSuccess && (
              <div className="ut-reg-alert is-success" role="status">
                <CheckCircle2 size={20} />
                <div>
                  <strong>{regSuccess}</strong>
                  <p>Ban tư vấn UTECH sẽ liên hệ trực tiếp qua số điện thoại bạn vừa cung cấp.</p>
                </div>
              </div>
            )}

            {regError && (
              <div className="ut-reg-alert is-error" role="alert">
                <AlertCircle size={18} />
                <span>{regError}</span>
              </div>
            )}

            <form className="ut-reg-form" onSubmit={handleQuickRegister}>
              {/* Invisible honeypot field for basic bot filtering */}
              <div className="ut-reg-hp" aria-hidden="true">
                <label htmlFor="ut-reg-website">Website</label>
                <input
                  id="ut-reg-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={regWebsite}
                  onChange={(e) => setRegWebsite(e.target.value)}
                />
              </div>

              <div className="ut-reg-grid">
                <div className="ut-reg-field">
                  <label htmlFor="ut-reg-fullname">Họ và tên thí sinh *</label>
                  <input
                    id="ut-reg-fullname"
                    type="text"
                    required
                    placeholder="Ví dụ: Nguyễn Minh Anh"
                    value={regFullName}
                    onChange={(e) => setRegFullName(e.target.value)}
                  />
                </div>

                <div className="ut-reg-field">
                  <label htmlFor="ut-reg-phone">Số điện thoại / Zalo *</label>
                  <input
                    id="ut-reg-phone"
                    type="tel"
                    required
                    placeholder="Ví dụ: 0912 345 678"
                    value={regPhone}
                    onChange={(e) => setRegPhone(e.target.value)}
                  />
                </div>

                <div className="ut-reg-field">
                  <label htmlFor="ut-reg-email">Email (không bắt buộc)</label>
                  <input
                    id="ut-reg-email"
                    type="email"
                    placeholder="email@gmail.com"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                  />
                </div>

                <div className="ut-reg-field">
                  <label htmlFor="ut-reg-grad">Năm tốt nghiệp THPT</label>
                  <select
                    id="ut-reg-grad"
                    value={regGradYear}
                    onChange={(e) => setRegGradYear(e.target.value)}
                  >
                    <option value="2026">2026</option>
                    <option value="2027">2027 (2K9)</option>
                    <option value="2025">2025</option>
                    <option value="Khác">Khác</option>
                  </select>
                </div>

                <div className="ut-reg-field is-full">
                  <label htmlFor="ut-reg-major">Ngành Đại học UTECH quan tâm *</label>
                  <select
                    id="ut-reg-major"
                    value={regMajor}
                    onChange={(e) => setRegMajor(e.target.value)}
                    required
                  >
                    {UTECH_MAJORS.map((m) => (
                      <option key={m.id} value={m.name}>
                        {m.name} ({m.facultyName})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="ut-reg-field is-full">
                  <label htmlFor="ut-reg-notes">Câu hỏi / Nhu cầu tư vấn</label>
                  <textarea
                    id="ut-reg-notes"
                    rows={2}
                    placeholder="Học phí, học bổng, phương thức xét tuyển hoặc lịch tham quan Campus..."
                    value={regNotes}
                    onChange={(e) => setRegNotes(e.target.value)}
                  />
                </div>
              </div>

              <div className="ut-reg-actions">
                <button
                  type="button"
                  className="ut-reg-cancel"
                  onClick={() => setRegModalOpen(false)}
                >
                  Đóng
                </button>
                <button
                  type="submit"
                  className="ut-reg-submit"
                  disabled={regSubmitting}
                >
                  <Send size={15} />
                  {regSubmitting ? 'Đang gửi...' : 'Gửi đăng ký tư vấn'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
