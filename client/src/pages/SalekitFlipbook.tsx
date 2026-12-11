import React, { useState, useEffect, useRef, useCallback, memo } from 'react';
import { Link } from 'react-router-dom';
import { PageFlip } from 'page-flip/dist/js/page-flip.module.js';
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Maximize2,
  Minimize2,
  ArrowLeft,
  BookOpen,
  ExternalLink,
  Compass,
  Sparkles,
  Phone,
  MapPin,
  Copy,
  List,
  ZoomIn,
  ZoomOut,
  Clock,
  LockOpen,
  BriefcaseBusiness,
  Check,
  ChefHat,
  Microscope,
  Activity,
  Package,
  Radio,
  Plane,
  Scissors,
  Leaf,
  Ruler,
  Code2,
  Cpu,
  Database,
  Smartphone,
  Palette,
  PenTool,
  Film,
  Car,
  Wrench,
  CircuitBoard,
  Cog,
  Zap,
  TrendingUp,
  Megaphone,
  Truck,
  Camera,
  Map as MapIcon,
  UtensilsCrossed,
  HeartPulse,
  Stethoscope,
  FlaskConical,
  Globe,
  Languages,
  Sprout,
  HardHat,
  Building2,
  Volume2,
  VolumeX,
  Presentation,
  Crosshair,
  Columns2,
  Square,
  X,
  ShieldCheck,
  Wallet,
  HeartHandshake,
  ArrowRight,
  Users,
} from 'lucide-react';
import {
  preloadFlipSounds,
  playBookOpenSound,
  playPageFlipSound,
} from '../utils/flipSound';
import {
  trackFlipbookEvent,
  useFlipbookAnalytics,
} from '../utils/flipbookAnalytics';
import { useAppMode } from '../context/ModeContext';
import { SafeImage } from '../components/SafeImage';
import { RoadmapSCurve } from '../components/RoadmapSCurve';
import { FlipbookIntro } from '../components/FlipbookIntro';
import {
  CampusMapInteractive,
  FiveCRadialHub,
  PhotoEvidenceStack,
} from '../components/InteractiveBookWidgets';
import {
  FacultyPuzzleMap,
  EventsFestivalsPage,
  AdmissionRoadmap,
  stripFacultyPrefix,
  buildFacultyPuzzleGroups,
  getMajorVisualMeta,
} from '../components/FlipbookEnhancements';
import { REAL_IMAGES } from '../data/ecosystemData';
import {
  BOOK_LOGOS,
  type BookMajorSpread,
  CTECH_MAJORS_DATA,
  MAJOR_INTERACTIVE_EXTRAS,
  DOMESTIC_PARTNER_GROUPS,
  INTL_PARTNER_GROUPS,
  PDF_GALLERY_PHOTOS,
  PDF_PORTRAIT_AVATARS,
  TEXT_PARTNERS_CTECH,
} from '../data/flipbookData';

const CTECH_MAJORS = CTECH_MAJORS_DATA;
/** Ngành ĐTYC vẫn hiển thị thời lượng gốc trên trang chi tiết (theo `num` V2): 5 = Vi mạch bán dẫn */
const ON_DEMAND_SHOW_FULL_DURATION = new Set([5]);
const TOTAL_PAGES = 16 + CTECH_MAJORS.length + 14; // 16 intro (incl. greeting) + 34 CTECH majors + 14 closing = 64 pages

const TOC_ITEMS = [
  { pageNum: '01', pageIdx: 0, label: 'Bìa & Tổng quan CTECH' },
  { pageNum: '03', pageIdx: 2, label: 'Lời nói đầu & Tâm thư Hiệu trưởng (TS. Lê Kim Dung)' },
  { pageNum: '06', pageIdx: 5, label: 'Lịch sử Hình thành (2008 · 2019) & Sứ mệnh – Tầm nhìn' },
  { pageNum: '08', pageIdx: 7, label: 'Mô hình Trường Thực nghiệm Đạt chuẩn 5C' },
  { pageNum: '09', pageIdx: 8, label: 'Lộ trình Đào tạo Toàn diện (Roadmap)' },
  { pageNum: '10', pageIdx: 9, label: 'Cơ sở vật chất 22.000m² & Trải nghiệm VR Tour 360°' },
  { pageNum: '12', pageIdx: 11, label: 'Mạng lưới 500+ Đối tác Trong nước & Quốc tế (2 Trang)' },
  { pageNum: '15', pageIdx: 14, label: 'Sơ đồ 7 Khoa – 34 Chuyên Ngành' },
  { pageNum: '17', pageIdx: 16, label: '34 Chuyên Ngành chi tiết' },
  { pageNum: String(TOTAL_PAGES - 13), pageIdx: TOTAL_PAGES - 14, label: 'Sự kiện, Lễ hội Quốc tế & Triết lý Giáo dục' },
  { pageNum: String(TOTAL_PAGES - 11), pageIdx: TOTAL_PAGES - 12, label: 'Môi trường Năng động · Học bổng · Kỹ năng nghề (8 Trang)' },
];

const TOC_FACULTY_FILTERS = [
  `Tất cả (${CTECH_MAJORS.length})`,
  'Khoa 1',
  'Khoa 2',
  'Khoa 3',
  'Khoa 4',
  'Khoa 5',
  'Khoa 6',
  'Khoa 7',
];

const TOC_FACULTY_LABELS: Record<string, string> = Object.fromEntries(
  buildFacultyPuzzleGroups(CTECH_MAJORS).map((g) => [g.key, `${g.shortName} · ${g.majors.length}`]),
);

/** Điện thoại & máy tính bảng dọc: hiển thị 1 trang, giữ bố cục gốc rồi thu phóng cho vừa màn hình */
const COMPACT_QUERY = '(max-width: 900px), (max-width: 1180px) and (orientation: portrait)';
const COMPACT_PAGE_W = 640;
const COMPACT_PAGE_H = 784;
/** Trang co dưới cỡ thiết kế (640px) thì bố cục vỡ → dựng 2 trang cỡ chuẩn rồi thu nhỏ đều (iPad ngang, laptop) */
const SCALED_SPREAD_MAX_PAGE_W = 640;
const SPREAD_DESIGN_W = COMPACT_PAGE_W * 2;
const SWIPE_MIN_PX = 40;

/** Mirrors the .fb3d-stf-outer CSS sizing; returns a scale for the fixed 2-page layout, or null to keep stretch mode */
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
const TAP_EDGE_RATIO = 0.3;
const GESTURE_IGNORE_SELECTOR =
  'button, a, input, select, textarea, iframe, [role="button"], .fb3d-vr-frame-wrap, .mm2-board';

const stopFlipProps = {
  onMouseDown: (e: React.SyntheticEvent) => e.stopPropagation(),
  onPointerDown: (e: React.SyntheticEvent) => e.stopPropagation(),
  onTouchStart: (e: React.SyntheticEvent) => e.stopPropagation(),
};

/** Ngăn React tạo lại DOM trang sau mỗi lần lật (trang lơ lửng / kẹt lật sách) */
const FlipbookLeavesGate = memo(
  function FlipbookLeavesGate({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
  },
  () => true,
);

const FACULTY_CAREER_PHOTOS: Array<[string, string[]]> = [
  ['công nghệ thông tin', ['/brochure/ctech_official/p20_02.jpg', '/brochure/ctech_official/p25_02.jpg']],
  ['ô tô', ['/brochure/ctech_official/p16_01.jpg', '/brochure/ctech_official/p13_07.jpg']],
  ['điện', ['/brochure/ctech_official/p23_03.jpg', '/brochure/ctech_official/p13_06.jpg']],
  ['kinh tế', ['/brochure/ctech_official/p27_01.jpg', '/brochure/ctech_official/p35_01.jpg']],
  ['sức khỏe', ['/brochure/events/ev_05.jpg', '/brochure/ctech_official/p33_03.jpg']],
  ['ngoại ngữ', ['/brochure/ctech_official/p34_01.jpg', '/brochure/ctech_official/p13_08.jpg']],
  ['nhật bản', ['/brochure/ctech_official/p20_01.jpg', '/brochure/ctech_official/p33_02.jpg']],
];

function getCareerPhoto(major: BookMajorSpread, idx: number): string {
  const id = major.id.toLowerCase();
  const fac = major.faculty.toLowerCase();
  let pool: string[];
  if (id.includes('mon-an') || id.includes('du-lich')) {
    pool = ['/brochure/ctech_official/p35_01.jpg', '/brochure/events/ev_04.jpg'];
  } else if (id.includes('di-u-du-ng') || id.includes('y-si') || id.includes('cao-tu-i') || id.includes('hoa-hoc') || id.includes('s-c-dep')) {
    pool = ['/brochure/events/ev_05.jpg', '/brochure/ctech_official/p33_03.jpg'];
  } else if (id.includes('di-n') || id.includes('di-u-khi-n') || id.includes('co-khi') || id.includes('cnc') || id.includes('vi-mach')) {
    pool = ['/brochure/ctech_official/p23_03.jpg', '/brochure/ctech_official/p13_06.jpg'];
  } else if (id.includes('ki-n-truc') || id.includes('xay-d-ng')) {
    pool = ['/brochure/ctech_official/p11_02.jpg', '/brochure/ctech_official/p35_04.jpg'];
  } else if (id.includes('nong-nghi-p')) {
    pool = ['/brochure/ctech_official/p11_02.jpg', '/brochure/ctech_official/p33_02.jpg'];
  } else if (id.includes('truy-n-thong') || id.includes('quan-h')) {
    pool = ['/brochure/ctech_official/p27_01.jpg', '/brochure/ctech_official/p13_01.jpg'];
  } else if (id.includes('kinh-doanh') || id.includes('marketing') || id.includes('logistics')) {
    pool = ['/brochure/ctech_official/p28_01.jpg', '/brochure/ctech_official/p33_06.jpg'];
  } else {
    pool =
      FACULTY_CAREER_PHOTOS.find(([k]) => fac.includes(k))?.[1] || [
        '/brochure/ctech_official/p33_06.jpg',
        '/brochure/ctech_official/p11_01.jpg',
      ];
  }
  const primary = pool[idx % pool.length];
  if (primary !== major.imageLeft) return primary;
  const fallback = pool[(idx + 1) % pool.length];
  return fallback !== major.imageLeft ? fallback : '/brochure/ctech_official/p33_06.jpg';
}

function getKnowledgeIcon(id: string, kIdx: number) {
  if (id.includes('thi-t-k-d-hoa')) return [PenTool, Palette, Film][kIdx % 3];
  if (id.includes('cong-ngh-thong-tin') || id.includes('l-p-trinh'))
    return [Code2, Database, Smartphone][kIdx % 3];
  if (id.includes('o-to')) return [Wrench, Car, Cog][kIdx % 3];
  if (id.includes('vi-mach') || id.includes('di-n') || id.includes('di-u-khi-n'))
    return [CircuitBoard, Zap, Cpu][kIdx % 3];
  if (id.includes('co-khi') || id.includes('cnc')) return [Cog, Wrench, Ruler][kIdx % 3];
  if (id.includes('kinh-doanh') || id.includes('marketing'))
    return [TrendingUp, Megaphone, BriefcaseBusiness][kIdx % 3];
  if (id.includes('logistics')) return [Truck, Package, Globe][kIdx % 3];
  if (id.includes('truy-n-thong') || id.includes('quan-h')) return [Camera, Radio, Megaphone][kIdx % 3];
  if (id.includes('du-lich')) return [Plane, MapIcon, Compass][kIdx % 3];
  if (id.includes('mon-an')) return [ChefHat, UtensilsCrossed, Sparkles][kIdx % 3];
  if (id.includes('di-u-du-ng') || id.includes('y-si') || id.includes('cao-tu-i'))
    return [Microscope, Stethoscope, HeartPulse][kIdx % 3];
  if (id.includes('s-c-dep')) return [Sparkles, Scissors, Palette][kIdx % 3];
  if (id.includes('hoa-hoc')) return [FlaskConical, Microscope, Activity][kIdx % 3];
  if (id.includes('nong-nghi-p')) return [Leaf, Sprout, Cpu][kIdx % 3];
  if (id.includes('ki-n-truc') || id.includes('xay-d-ng'))
    return [Ruler, HardHat, Building2][kIdx % 3];
  if (id.includes('ti-ng-')) return [Languages, Globe, BookOpen][kIdx % 3];
  return [BookOpen, Compass, Sparkles][kIdx % 3];
}

function resolveCtechPageLabel(pageIdx: number): string {
  if (pageIdx >= 16 && pageIdx <= 49) {
    const major = CTECH_MAJORS[pageIdx - 16];
    if (major) return `Ngành: ${major.name}`;
  }
  const fixed: Record<number, string> = {
    0: 'Bìa CTECH',
    1: 'Tổng quan CTECH',
    2: 'Lời mở đầu CTECH',
    3: 'Tâm thư Hiệu trưởng',
    4: 'Mục lục CTECH',
    5: 'Lịch sử hình thành',
    6: 'Sứ mệnh & Tầm nhìn',
    7: 'Mô hình 5C',
    8: 'Lộ trình đào tạo',
    9: 'Cơ sở vật chất & VR 360',
    10: 'VR Tour 360',
    11: 'Đối tác Trong nước',
    12: 'Đối tác Quốc tế',
    13: 'Chứng thực & Hình ảnh',
    14: 'Sơ đồ 7 Khoa – 34 Ngành',
    15: 'Chào mừng Khối Chuyên ngành',
    50: 'Sự kiện & Lễ hội Sinh viên',
    62: 'Cam kết CTECH & Nhập học',
    63: 'Bìa sau & Kết nối CTECH',
  };
  if (fixed[pageIdx]) return fixed[pageIdx];
  if (pageIdx >= 51 && pageIdx <= 61) return `Hoạt động & Poster (Trang ${pageIdx + 1})`;
  return `Trang ${pageIdx + 1}`;
}

export const SalekitFlipbook: React.FC = () => {
  const { isFullscreen } = useAppMode();
  const sourceRef = useRef<HTMLDivElement | null>(null);
  const hostRef = useRef<HTMLDivElement | null>(null);
  const vrAnchorRef = useRef<HTMLDivElement | null>(null);
  const pfRef = useRef<PageFlip | null>(null);
  const stageRef = useRef<HTMLElement | null>(null);
  const backFlipRafRef = useRef(0);
  const currentPageRef = useRef<number>(0);
  const vrPageIdxRef = useRef<number>(-1);
  const touchStartRef = useRef<{ x: number; y: number; t: number; ignore: boolean } | null>(null);
  const lastTouchEndRef = useRef<number>(0);

  const [isCompact, setIsCompact] = useState<boolean>(
    () => typeof window !== 'undefined' && window.matchMedia(COMPACT_QUERY).matches,
  );
  const [compactScale, setCompactScale] = useState<number>(0.6);
  const [spreadScale, setSpreadScale] = useState<number | null>(() =>
    typeof window !== 'undefined' && window.matchMedia(COMPACT_QUERY).matches ? null : computeSpreadScale(false),
  );
  const spreadScaleRef = useRef<number>(spreadScale ?? 1);
  const isScaledSpread = !isCompact && spreadScale !== null;
  const [showSwipeHint, setShowSwipeHint] = useState<boolean>(false);

  const [showIntro, setShowIntro] = useState<boolean>(true);
  const [vrReady, setVrReady] = useState<boolean>(false);
  const [vrRect, setVrRect] = useState<{ top: number; left: number; width: number; height: number } | null>(null);
  const [currentPage, setCurrentPage] = useState<number>(0);
  const [showTocDrawer, setShowTocDrawer] = useState<boolean>(false);
  const [tocFacultyFilter, setTocFacultyFilter] = useState<string>(`Tất cả (${CTECH_MAJORS.length})`);  const [zoomed, setZoomed] = useState<boolean>(false);
  const [copiedMsg, setCopiedMsg] = useState<string>('');
  const [isBookMoving, setIsBookMoving] = useState<boolean>(false);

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
  }, []);

  useFlipbookAnalytics('ctech', currentPage, resolveCtechPageLabel);

  useEffect(() => {
    currentPageRef.current = currentPage;
  }, [currentPage]);

  useEffect(() => {
    const mq = window.matchMedia(COMPACT_QUERY);
    const onChange = () => setIsCompact(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Fit the fixed-size single page into the available stage area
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

  // When the stretched page would get too narrow, use a fixed 2-page design size scaled down uniformly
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
    if (!isCompact || showIntro) return;
    setShowSwipeHint(true);
    const t = setTimeout(() => setShowSwipeHint(false), 4200);
    return () => clearTimeout(t);
  }, [isCompact, showIntro]);

  const isVrPageVisible =
    !showIntro &&
    !showTocDrawer &&
    !isBookMoving &&
    (isCompact ? currentPage === vrPageIdxRef.current : currentPage === 10 || currentPage === 11);

  useEffect(() => {
    if (!isBookMoving) return;
    const t = setTimeout(() => setIsBookMoving(false), 620);
    return () => clearTimeout(t);
  }, [isBookMoving]);

  useEffect(() => {
    if (!isVrPageVisible) return;
    const measure = () => {
      const el = vrAnchorRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (r.width > 50 && r.height > 50) {
        setVrRect({ top: r.top, left: r.left, width: r.width, height: r.height });
      }
    };
    measure();
    const t1 = setTimeout(measure, 80);
    const t2 = setTimeout(measure, 300);
    window.addEventListener('resize', measure);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener('resize', measure);
    };
  }, [isVrPageVisible, zoomed, isFullscreen, compactScale, spreadScale]);

  useEffect(() => {
    const src = sourceRef.current;
    const host = hostRef.current;
    if (!src || !host) return;

  // Dọn overlay preview / trang rác do HMR hoặc thử nghiệm trước đó
    document.getElementById('preview-poster')?.remove();
    document.getElementById('preview-0304')?.remove();
    document.querySelectorAll('.fb3d-stage > .fb-leaf-node, .fb3d-stf-outer > .fb-leaf-node').forEach((node) => {
      if (!src.contains(node) && !host.contains(node)) node.remove();
    });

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
    const vrLeaf = src.ownerDocument.querySelector('.fb3d-vr-frame-wrap')?.closest('.fb-leaf-node');
    vrPageIdxRef.current = vrLeaf ? leafNodes.indexOf(vrLeaf as HTMLElement) : -1;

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
            // Gestures are handled on the stage because the book is CSS-scaled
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
          },
    );

    pf.loadFromHTML(leafNodes);

    if (isScaledSpread) {
      // The book is CSS-scaled: convert pointer positions back to unscaled book pixels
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

    // Shrink corner hover-fold zone (default ~pageDiagonal/5) to a compact corner,
    // but keep it large enough for reliable button/swipe flip hit-testing.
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

    // Prevent StPageFlip from capturing clicks/taps on interactive controls inside pages
    const blockInteractiveFlip = (ev: Event) => {
      const target = ev.target as HTMLElement | null;
      if (
        target?.closest(
          'button, a, input, select, iframe, [role="button"], .ux-pillars, .ux-5c-hub, .ux-map-wrap, .ux-stack-wrap, .ux-fit-wrap, .rm-scurve-wrap, .fb3d-toc-inner, .fb3d-flip-grid'
        )
      ) {
        ev.stopPropagation();
      }
    };
    pfBlock.addEventListener('mousedown', blockInteractiveFlip, true);
    pfBlock.addEventListener('touchstart', blockInteractiveFlip, true);

    pf.on('flip', (e) => {
      setCurrentPage(e.data);
      setIsBookMoving(false);
      // Only fire here if sound wasn't already triggered at the start of the flip animation
      if (soundEnabledRef.current && Date.now() - lastSoundFlipRef.current > 950) {
        lastSoundFlipRef.current = Date.now();
        playPageFlipSound();
      }
    });

    pf.on('changeState', (e) => {
      const stateStr = String(e.data);
      setIsBookMoving(stateStr === 'flipping' || stateStr === 'user_fold');
      // Sync paper sound with the exact moment the page lifts and starts turning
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
      document.querySelectorAll('.fb3d-stage > .fb-leaf-node').forEach((node) => {
        if (!host.contains(node) && !src.contains(node)) node.remove();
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
      // Return React-managed nodes to sourceRef BEFORE pf.destroy() removes pfBlock
      leafNodes.forEach((node) => {
        node.removeAttribute('style');
        node.classList.remove('stf__item', '--left', '--right', '--simple');
        src.appendChild(node);
      });
      Array.from(src.querySelectorAll(':scope > .fb-leaf-node')).forEach((node) => {
        if (!leafNodes.includes(node as HTMLElement)) node.remove();
      });
      try {
        pf.destroy();
      } catch {
        // Ignore teardown errors during HMR
      }
      pfRef.current = null;
    };
  }, [isCompact, isScaledSpread]);

  const triggerFlipPrev = useCallback((pf: PageFlip) => {
    // StPageFlip.flipPrev() hardcodes x: 10 / y: height-2 without rect offset,
    // failing isPointOnCorners() when the book is centered on screen.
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

    // Portrait: the native back-flip starts off-screen (left of the single page), so half the
    // animation is invisible. Drive a fold from the visible bottom-left corner across the page instead.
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
      controller.fold({
        x: startX + (endX - startX) * e,
        y: startY + (liftY - startY) * arc,
      });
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
    // StPageFlip.flipNext() uses y: height-2 without rect.top, so isPointOnCorners()
    // fails when the book is vertically centered (common on poster / portrait layouts).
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

  const flipTo = useCallback((pageIndex: number) => {
    const target = Math.max(0, Math.min(TOTAL_PAGES - 1, pageIndex));
    setSingleSide(target % 2 === 1 ? 'right' : 'left');
    const pf = pfRef.current;
    if (pf) {
      const cur = pf.getCurrentPageIndex();
      if (Math.abs(target - cur) > 4) {
        pf.turnToPage(target);
        setCurrentPage(target);
        setIsBookMoving(false);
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
          setIsBookMoving(true);
          triggerFlipPrev(pf);
        } else {
          pf.turnToPage(target);
          setCurrentPage(target);
          setIsBookMoving(false);
        }
      } else if (target === cur + 1) {
        setIsBookMoving(true);
        triggerFlipNext(pf);
      } else if (target - cur <= 3) {
        setIsBookMoving(true);
        pf.flip(target, 'bottom');
      } else {
        pf.turnToPage(target);
        setCurrentPage(target);
        setIsBookMoving(false);
      }
    }
    setShowTocDrawer(false);
  }, [triggerFlipPrev, triggerFlipNext]);

  const flipNext = useCallback(() => {
    const pf = pfRef.current;
    if (!pf) return;
    if (pf.getCurrentPageIndex() >= TOTAL_PAGES - 1) return;
    setIsBookMoving(true);
    triggerFlipNext(pf);
  }, [triggerFlipNext]);

  const flipPrev = useCallback(() => {
    const pf = pfRef.current;
    if (!pf) return;
    if (pf.getCurrentPageIndex() <= 0) return;
    setIsBookMoving(true);
    triggerFlipPrev(pf);
  }, [triggerFlipPrev]);

  const enterPresentation = useCallback(() => {
    trackFlipbookEvent({
      school: 'ctech',
      eventType: 'slide_mode',
      pageNum: currentPageRef.current + 1,
      targetLabel: resolveCtechPageLabel(currentPageRef.current),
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

  // Re-measure StPageFlip viewport when toggling Presentation mode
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

  // Auto-hide presentation HUD after 2.8s of pointer inactivity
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
  }, [isPresenting, nextSlide, prevSlide, exitPresentation]);

  const isPinchZoomed = () => (window.visualViewport?.scale ?? 1) > 1.05;

  const handleTapZone = useCallback(
    (clientX: number, target: EventTarget | null) => {
      if ((target as HTMLElement | null)?.closest(GESTURE_IGNORE_SELECTOR)) return;
      const outer = hostRef.current?.parentElement;
      if (!outer) return;
      const r = outer.getBoundingClientRect();
      if (clientX < r.left + r.width * TAP_EDGE_RATIO) flipPrev();
      else if (clientX > r.right - r.width * TAP_EDGE_RATIO) flipNext();
    },
    [flipPrev, flipNext],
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
      ignore: isPinchZoomed() || Boolean((e.target as HTMLElement).closest(GESTURE_IGNORE_SELECTOR)),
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
    // Mouse clicks only; touch taps are handled in onStageTouchEnd
    if (!isCompact || Date.now() - lastTouchEndRef.current < 700) return;
    handleTapZone(e.clientX, e.target);
  };

  const copyConsultText = () => {
    const msg = 'Tôi muốn nhận tư vấn lộ trình học tại Trường Cao đẳng Kỹ thuật – Công nghệ Bách Khoa (CTECH).';
    navigator.clipboard?.writeText(msg).then(() => {
      setCopiedMsg('Đã sao chép nội dung để gửi Zalo!');
      setTimeout(() => setCopiedMsg(''), 2500);
    });
  };

  const spreadLeftIdx = currentPage % 2 === 0 ? currentPage : currentPage - 1;
  const activeSlidePageNum =
    slideMode === 'single'
      ? Math.min(TOTAL_PAGES, spreadLeftIdx + 1 + (singleSide === 'right' ? 1 : 0))
      : null;
  const displayPageLabel = isCompact
    ? `Trang ${String(currentPage + 1).padStart(2, '0')} / ${TOTAL_PAGES}`
    : isPresenting && slideMode === 'single' && activeSlidePageNum !== null
      ? `Slide ${String(activeSlidePageNum).padStart(2, '0')} / ${TOTAL_PAGES}`
      : `Trang ${String(spreadLeftIdx + 1).padStart(2, '0')}–${String(Math.min(TOTAL_PAGES, spreadLeftIdx + 2)).padStart(2, '0')} / ${TOTAL_PAGES}`;

  const canGoPrev =
    isPresenting && slideMode === 'single'
      ? !(spreadLeftIdx === 0 && singleSide === 'left')
      : currentPage > 0;
  const canGoNext =
    isPresenting && slideMode === 'single'
      ? (activeSlidePageNum ?? 1) < TOTAL_PAGES
      : currentPage < TOTAL_PAGES - 1;

  return (
    <div
      className={`fb3d-app-shell ${isFullscreen || isPresenting ? 'is-fullscreen' : ''} ${isPresenting ? 'is-presenting' : ''} ${isPresenting && laserOn ? 'has-laser' : ''}`}
    >
      {showIntro && (
        <FlipbookIntro
          vrReady={vrReady}
          onComplete={() => {
            setShowIntro(false);
            if (soundEnabledRef.current) playBookOpenSound();
          }}
        />
      )}

      {isPresenting && laserOn && (
        <div
          className="fb3d-laser-dot"
          style={{ transform: `translate3d(${laserPos.x}px, ${laserPos.y}px, 0)` }}
          aria-hidden="true"
        />
      )}

      {/* Preloaded Cached VR Tour Overlay (always mounted once, positioned over Page 10 anchor) */}
      <div
        className={`fb3d-vr-overlay ${isVrPageVisible && vrRect ? 'is-visible' : ''}`}
        style={
          vrRect
            ? { top: vrRect.top, left: vrRect.left, width: vrRect.width, height: vrRect.height }
            : { top: -9999, left: -9999, width: 488, height: 495 }
        }
      >
        <iframe
          src="https://vrtour.ctech.edu.vn/"
          title="CTECH VR Tour 360 Preloaded"
          onLoad={() => setVrReady(true)}
          allowFullScreen
        />
      </div>

      {/* Clean App Top Bar */}
      <header className="fb3d-topbar">
        <div className="fb3d-topbar-left">
          <Link to="/" className="fb3d-icon-btn" title="Về trang tổng quan">
            <ArrowLeft size={16} />
            <span>Tổng quan</span>
          </Link>
          <div className="fb3d-brand-pill">
            <BookOpen size={15} />
            <span>Cẩm nang CTECH</span>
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
              <SafeImage className="tq-logo" src="/brochure/ctech_logo_white.png" alt="Logo CTECH" />
              <div className="tq-head-text">
                <span>MỤC LỤC NHANH</span>
                <strong>
                  <b>{TOTAL_PAGES}</b> trang · <b>7</b> Khoa · <b>{CTECH_MAJORS.length}</b> Chuyên ngành
                </strong>
              </div>
              <button type="button" className="tq-close" onClick={() => setShowTocDrawer(false)} aria-label="Đóng mục lục">
                <X size={18} />
              </button>
            </div>

            <div className="tq-section-title">CÁC PHẦN CỦA CẨM NANG</div>
            <div className="tq-grid">
              {TOC_ITEMS.map((item) => {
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

            <div className="tq-section-title">CHUYÊN NGÀNH CHI TIẾT</div>
            <div className="tq-tabs">
              {TOC_FACULTY_FILTERS.map((f) => (
                <button
                  key={f}
                  type="button"
                  className={tocFacultyFilter === f ? 'active' : ''}
                  onClick={() => setTocFacultyFilter(f)}
                >
                  {TOC_FACULTY_LABELS[f] || f}
                </button>
              ))}
            </div>
            <div className="tq-majors">
              {CTECH_MAJORS.map((m, idx) => {
                if (tocFacultyFilter.startsWith('Khoa ') && !m.faculty.startsWith(tocFacultyFilter)) return null;
                const pIdx = 16 + idx;
                const MajIcon = getMajorVisualMeta(m.id).icon;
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

      {/* StPageFlip Stage */}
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

        <div ref={sourceRef} className="fb3d-page-source" aria-hidden="true">
          <FlipbookLeavesGate>
            {/* PAGE 1: COVER */}
            <div className="fb-leaf-node fb3d-page fb3d-cover front-hero">
              <div className="fb3d-cover-bg">
                <SafeImage src="/brochure/ctech_official/p11_01.jpg" alt="Toàn cảnh Campus CTECH" />
              </div>
              <div className="fb3d-cover-content">
                <div className="fb3d-cover-top-logo">
                  <SafeImage src="/brochure/ctech_logo_white.png" alt="CTECH Official Logo" />
                </div>
                <span className="fb3d-cover-kicker">TRƯỜNG CAO ĐẲNG KỸ THUẬT – CÔNG NGHỆ BÁCH KHOA (CTECH)</span>
                <div className="fb3d-cover-slogan">
                  <span className="sl-row"><em>chọn</em> <strong>TRƯỜNG ĐÚNG</strong></span>
                  <span className="sl-row"><em>vững</em> <strong>TƯƠNG LAI</strong></span>
                </div>
                <div className="fb3d-cover-stats-bar">
                  <div><strong>15+</strong><span>Năm thành lập</span></div>
                  <div><strong>12.2K+</strong><span>Sinh viên</span></div>
                  <div><strong>100%</strong><span>Sinh viên ra trường có việc làm</span></div>
                  <div><strong>500+</strong><span>Đối tác</span></div>
                </div>
                <div className="fb3d-cover-hint">
                  {isCompact ? 'Vuốt hoặc chạm mép phải để lật sách →' : 'Kéo góc trang hoặc bấm mũi tên để lật sách →'}
                </div>
              </div>
              <div className="fb3d-page-foot light" style={{ position: 'relative', zIndex: 2 }}>
                <span>CTECH OFFICIAL HANDBOOK</span>
                <span>TRANG 01 / {TOTAL_PAGES}</span>
              </div>
            </div>

            {/* PAGE 2: OVERVIEW STATS (ELEVATED EDITORIAL LAYOUT) */}
            <div className="fb-leaf-node fb3d-page ov2-page">
              <div className="ov2-head">
                <div className="ov2-eyebrow-row">
                  <span className="ov2-eyebrow">GIỚI THIỆU TỔNG QUAN CTECH</span>
                </div>
                <h2>
                  Ngôi trường Thực hành <span>Chuẩn Quốc tế</span>
                </h2>
                <p className="ov2-lead">
                  Tại CTECH, người học được trực tiếp cầm tay chỉ việc tại xưởng thực hành{' '}
                  <strong>70% thời lượng</strong>, tiếp xúc doanh nghiệp sớm và đảm bảo{' '}
                  <strong>đầu ra nghề nghiệp vững vàng</strong> sau tốt nghiệp.
                </p>
              </div>

              <div className="ov2-kpi-grid">
                <div className="ov2-kpi-card is-featured">
                  <div className="ov2-kpi-top">
                    <span className="ov2-kpi-ico"><BriefcaseBusiness size={16} /></span>
                    <span className="ov2-kpi-tag">CAM KẾT</span>
                  </div>
                  <strong>100%</strong>
                  <span>Sinh viên ra trường có việc làm</span>
                </div>

                <div className="ov2-kpi-card">
                  <div className="ov2-kpi-top">
                    <span className="ov2-kpi-ico"><Globe size={16} /></span>
                    <span className="ov2-kpi-tag">ĐỐI TÁC</span>
                  </div>
                  <strong>500+</strong>
                  <span>Doanh nghiệp đối tác trong &amp; ngoài nước</span>
                </div>

                <div className="ov2-kpi-card">
                  <div className="ov2-kpi-top">
                    <span className="ov2-kpi-ico"><Building2 size={16} /></span>
                    <span className="ov2-kpi-tag">QUY MÔ</span>
                  </div>
                  <strong>22.000 m²</strong>
                  <span>Campus 5 tòa nhà &amp; xưởng thực hành</span>
                </div>
              </div>

              <div className="ov2-photo-card">
                <SafeImage src={REAL_IMAGES.campusOverview} alt="Toàn cảnh khuôn viên CTECH" />
                <div className="ov2-photo-cap">
                  <div className="ov2-photo-cap-bar" />
                  <div>
                    <strong>Khuôn viên chuẩn quốc tế 22.000 m²</strong>
                    <span>5 tòa nhà N01–N05 · Hệ thống phòng Lab &amp; xưởng thực hành hiện đại</span>
                  </div>
                </div>
              </div>

              <div className="fb3d-page-foot">
                <span>TỔNG QUAN CTECH</span>
                <span>TRANG 02 / {TOTAL_PAGES}</span>
              </div>
            </div>

            {/* PAGE 3: FOREWORD / LỜI NÓI ĐẦU (EXECUTIVE EDITORIAL REDESIGN) */}
            <div className="fb-leaf-node fb3d-page fw2-page">
              <div className="fw2-top">
                <div className="fw2-bar-row">
                  <span className="fw2-eyebrow">THƯ NGỎ TỪ BAN GIÁM HIỆU</span>
                  <span className="fw2-num-badge">03</span>
                </div>
                <h2 className="fw2-title">LỜI NÓI ĐẦU</h2>
                <div className="fw2-accent" />

                <div className="fw2-letter">
                  <p className="fw2-salutation">
                    Thưa các Quý phụ huynh, các em Học sinh – Sinh viên thân mến,
                  </p>
                  <p>
                    Các em đang đứng trước một trong những quyết định quan trọng nhất trong cuộc đời:{' '}
                    <strong>Lựa chọn ngôi trường sẽ định hình tương lai của mình.</strong> Nếu các em có khát vọng trở thành một người lao động lành nghề, một chuyên gia trong các lĩnh vực kỹ thuật – công nghệ phục vụ công cuộc công nghiệp hóa hiện đại hóa đất nước thì Trường Cao đẳng Kỹ thuật Công nghệ Bách Khoa chính là nơi dành cho các em!
                  </p>
                  <p>
                    Trong bối cảnh nền kinh tế tri thức và công nghiệp 4.0 đang phát triển mạnh mẽ, yêu cầu về nguồn nhân lực kỹ thuật – công nghệ chất lượng cao ngày càng trở nên cấp thiết. CTECH hướng đến mục tiêu đào tạo toàn diện về kiến thức chuyên môn, kỹ năng nghề nghiệp và năng lực hội nhập quốc tế.
                  </p>
                </div>
              </div>

              <div className="fw2-why-box">
                <div className="fw2-why-head">
                  <h3>Tại sao nên chọn CTECH?</h3>
                </div>
                <div className="fw2-why-grid">
                  <div className="fw2-why-card">
                    <div className="fw2-wc-top">
                      <strong>Chất lượng giảng dạy</strong>
                    </div>
                    <p>Đội ngũ giảng viên tại CTECH không chỉ giỏi chuyên môn mà còn đến từ các doanh nghiệp lớn, mang lại kinh nghiệm thực tế quý báu cho sinh viên.</p>
                  </div>

                  <div className="fw2-why-card">
                    <div className="fw2-wc-top">
                      <strong>Cơ sở vật chất hiện đại</strong>
                    </div>
                    <p>Đầu tư mạnh mẽ hệ thống phòng học, phòng thí nghiệm và xưởng thực hành đạt tiêu chuẩn quốc tế.</p>
                  </div>

                  <div className="fw2-why-card">
                    <div className="fw2-wc-top">
                      <strong>Chương trình đào tạo thực tiễn</strong>
                    </div>
                    <p>Tiếp cận dự án thực tế ngay trong quá trình học, thực hành 70% thời lượng.</p>
                  </div>

                  <div className="fw2-why-card">
                    <div className="fw2-wc-top">
                      <strong>Doanh nghiệp &amp; Hội nhập quốc tế</strong>
                    </div>
                    <p>Mạng lưới 500+ đối tác trong và ngoài nước đảm bảo cơ hội thực tập có lương và việc làm ngay sau tốt nghiệp.</p>
                  </div>
                </div>
              </div>

              <div className="fb3d-page-foot">
                <span>LỜI NÓI ĐẦU</span>
                <span>TRANG 03 / {TOTAL_PAGES}</span>
              </div>
            </div>

            {/* PAGE 4: PRINCIPAL MESSAGE - TS. LÊ KIM DUNG (EXECUTIVE EDITORIAL REDESIGN) */}
            <div className="fb-leaf-node fb3d-page pr2-page">
              <div className="pr2-top">
                <div className="fw2-bar-row">
                  <span className="fw2-eyebrow">TÂM THƯ HIỆU TRƯỞNG</span>
                  <span className="fw2-num-badge">04</span>
                </div>

                <div className="pr2-hero">
                  <div className="pr2-text">
                    <h3 className="pr2-name">TS. Lê Kim Dung</h3>
                    <span className="pr2-role">Hiệu trưởng Trường CĐ Kỹ thuật – Công nghệ Bách Khoa</span>
                    <div className="fw2-accent" />
                    <p className="pr2-body">
                      Học tập tại CTECH không chỉ là trang bị kiến thức mà còn là hành trình chinh phục tương lai. Chúng tôi cam kết mang đến cho sinh viên một môi trường học tập hiện đại, giàu trải nghiệm, giúp các bạn tự tin bước vào thị trường lao động toàn cầu.
                    </p>
                    <div className="pr2-welcome-box">
                      <span>Chúng tôi chào đón các em tại CTECH!</span>
                    </div>
                  </div>

                  <div className="pr2-portrait-wrap">
                    <SafeImage src="/brochure/principal_le_kim_dung.jpg" alt="TS. Lê Kim Dung - Hiệu trưởng Trường CTECH" />
                    <div className="pr2-portrait-cap">
                      <strong>TS. Lê Kim Dung</strong>
                      <span>Hiệu trưởng CTECH</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pr2-quote-box">
                <span className="pr2-q-bg" aria-hidden="true">“</span>
                <div className="pr2-q-content">
                  <div className="pr2-q-lines">
                    <strong>Nâng tầm tri thức</strong>
                    <strong className="is-gold">Kiến tạo tương lai</strong>
                  </div>
                  <div className="pr2-q-divider" />
                  <small>— TS. Lê Kim Dung · Hiệu trưởng Trường Cao đẳng Kỹ thuật – Công nghệ Bách Khoa (CTECH)</small>
                </div>
              </div>

              <div className="fb3d-page-foot">
                <span>THÔNG ĐIỆP HIỆU TRƯỞNG</span>
                <span>TRANG 04 / {TOTAL_PAGES}</span>
              </div>
            </div>

            {/* PAGE 5: HEYZINE-STYLE TOC (BRAND GREEN + GOLD ACCENT) */}
            <div className="fb-leaf-node fb3d-page tc2-page">
              <div className="tc2-head">
                <span className="tc2-kicker">CẨM NANG TUYỂN SINH CTECH</span>
                <h2 className="tc2-title">
                  Mục lục
                </h2>
                <span className="tc2-rule" aria-hidden="true" />
              </div>

              <div className="fb3d-toc-inner tc2-list" {...stopFlipProps}>
                {TOC_ITEMS.slice(0, 9).map((it) => (
                  <button key={it.pageNum} type="button" className="tc2-row" onClick={() => flipTo(it.pageIdx)}>
                    <span className="tc2-num">{it.pageNum}</span>
                    <span className="tc2-label">{it.label}</span>
                    <ChevronRight className="tc2-arrow" size={15} />
                  </button>
                ))}

                <div className="tc2-extra">
                  <button type="button" className="tc2-chip" onClick={() => flipTo(TOTAL_PAGES - 14)}>
                    <span className="tc2-chip-num">{TOTAL_PAGES - 13}</span>
                    <span>Sự kiện – Lễ hội &amp; Hoạt động Sinh viên CTECH</span>
                  </button>
                  <button type="button" className="tc2-chip" onClick={() => flipTo(TOTAL_PAGES - 2)}>
                    <span className="tc2-chip-num">{TOTAL_PAGES - 1}</span>
                    <span>CTECH Cam kết và Nhập học</span>
                  </button>
                </div>
              </div>

              <div className="tc2-logo">
                <span className="tc2-logo-line" aria-hidden="true" />
                <SafeImage src="/brochure/ctech_logo_white.png" alt="Logo Cao đẳng CTECH" />
                <span className="tc2-logo-line" aria-hidden="true" />
              </div>

              <div className="fb3d-page-foot">
                <span>BẤM VÀO MỤC ĐỂ LẬT TRANG</span>
                <span>TRANG 05 / {TOTAL_PAGES}</span>
              </div>
            </div>

            {/* PAGE 4: LỊCH SỬ HÌNH THÀNH (CTECH 2008 · 2019) */}
            <div className="fb-leaf-node fb3d-page hs2-page">
              <div className="mv2-head">
                <div className="fw2-bar-row">
                  <span className="fw2-eyebrow">NỀN TẢNG VỮNG CHẮC TỪ 2008</span>
                  <span className="fw2-num-badge">06</span>
                </div>
                <h2>
                  Lịch sử <span>Hình thành</span>
                </h2>
              </div>

              <p className="hs2-intro">
                Được thành lập bởi <strong>các giáo sư và tiến sĩ của Đại học Bách Khoa Hà Nội</strong>, trường CTECH là cơ sở giáo dục nghề nghiệp uy tín, hướng đến mục tiêu trang bị toàn diện cho sinh viên về kiến thức chuyên môn, kỹ năng nghề nghiệp và hiểu biết xã hội, giúp họ tự tin hòa nhập thị trường lao động trong nước và quốc tế.
              </p>

              <div className="hs2-body">
                <ol className="hs2-timeline">
                  <li className="hs2-step hs2-step--green">
                    <div className="hs2-year-row">
                      <span className="hs2-node" aria-hidden="true" />
                      <span className="hs2-year">2008</span>
                      <span className="hs2-tag">Thành lập</span>
                    </div>
                    <p>
                      Ngày <strong>01/10/2008</strong> chính thức thành lập Trường Cao đẳng Kỹ thuật – Công nghệ Bách Khoa (CTECH).
                    </p>
                  </li>
                  <li className="hs2-step hs2-step--gold">
                    <div className="hs2-year-row">
                      <span className="hs2-node" aria-hidden="true" />
                      <span className="hs2-year">2019</span>
                      <span className="hs2-tag">Hải Phong Group</span>
                    </div>
                    <p>
                      Trường CTECH chính thức trở thành thành viên của <strong>Hải Phong Group</strong> – đơn vị hoạt động trong các lĩnh vực:
                    </p>
                    <ul className="hs2-fields">
                      <li><Users size={13} /> Phái cử &amp; cung ứng nhân lực</li>
                      <li><BookOpen size={13} /> Giáo dục &amp; đào tạo</li>
                      <li><Car size={13} /> Phân phối &amp; bảo dưỡng ô tô</li>
                      <li><TrendingUp size={13} /> Tư vấn đầu tư &amp; phát triển dự án</li>
                    </ul>
                  </li>
                </ol>

                <div className="hs2-photo">
                  <SafeImage src="/brochure/p08_1.jpg" alt="Tòa nhà Trường Cao đẳng Kỹ thuật - Công nghệ Bách Khoa (CTECH)" />
                  <span className="hs2-seal" aria-hidden="true">
                    <small>SINCE</small>
                    <strong>2008</strong>
                  </span>
                </div>
              </div>
              <div className="fb3d-page-foot">
                <span>LỊCH SỬ HÌNH THÀNH</span>
                <span>TRANG 06 / {TOTAL_PAGES}</span>
              </div>
            </div>

            {/* PAGE 7: SỨ MỆNH & TẦM NHÌN (ELEVATED EDITORIAL REDESIGN) */}
            <div className="fb-leaf-node fb3d-page mv2-page">
              <div className="mv2-head">
                <div className="fw2-bar-row">
                  <span className="fw2-eyebrow">ĐỊNH HƯỚNG PHÁT TRIỂN</span>
                  <span className="fw2-num-badge">07</span>
                </div>
                <h2>
                  Sứ mệnh <span>&amp; Tầm nhìn</span>
                </h2>
              </div>

              <div className="mv2-duo">
                <div className="mv2-mission-card">
                  <span className="mv2-ghost-num" aria-hidden="true">01</span>
                  <span className="mv2-medal mv2-medal--mission" aria-hidden="true">
                    <svg viewBox="0 0 32 32" width="26" height="26" fill="none" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="14" cy="18" r="10" stroke="currentColor" strokeWidth="1.8" opacity="0.55" />
                      <circle cx="14" cy="18" r="6" stroke="currentColor" strokeWidth="1.9" />
                      <circle cx="14" cy="18" r="2.2" fill="currentColor" />
                      <path d="M15.6 16.4 27 5" stroke="#f7ca44" strokeWidth="2.1" />
                      <path d="M23.4 4.2v4.4h4.4" stroke="#f7ca44" strokeWidth="2.1" />
                    </svg>
                  </span>
                  <div className="mv2-mission-body">
                    <span className="mv2-card-kicker">SỨ MỆNH</span>
                    <p>
                      Đào tạo nguồn nhân lực chất lượng cao, góp phần nâng tầm giá trị con người Việt Nam.
                    </p>
                  </div>
                </div>

                <div className="mv2-link" aria-hidden="true">
                  <span className="mv2-link-dot" />
                </div>

                <div className="mv2-vision-card">
                  <span className="mv2-ghost-num" aria-hidden="true">02</span>
                  <div className="mv2-vision-left">
                    <div className="mv2-vision-head">
                      <span className="mv2-medal mv2-medal--vision" aria-hidden="true">
                        <svg viewBox="0 0 32 32" width="26" height="26" fill="none" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="14.5" cy="18" r="9.5" stroke="currentColor" strokeWidth="1.9" />
                          <path d="M5 18h19" stroke="currentColor" strokeWidth="1.6" />
                          <path d="M14.5 8.5c3.4 3 3.4 16 0 19c-3.4-3-3.4-16 0-19z" stroke="currentColor" strokeWidth="1.6" />
                          <path
                            d="M26 2.5l1.3 3 3 1.3-3 1.3-1.3 3-1.3-3-3-1.3 3-1.3z"
                            fill="#ffffff"
                            stroke="currentColor"
                            strokeWidth="1.1"
                          />
                        </svg>
                      </span>
                      <span className="mv2-v-kicker">TẦM NHÌN</span>
                    </div>
                    <p>
                      CTECH hướng tới mục tiêu trở thành cơ sở đào tạo nguồn nhân lực hàng đầu trong lĩnh vực kỹ thuật và công nghệ, đồng thời hợp tác với doanh nghiệp để thúc đẩy hoạt động kinh doanh quốc tế và nâng cao giá trị của nguồn nhân lực Việt Nam.
                    </p>
                  </div>
                  <div className="mv2-vision-quote">
                    <span className="mv2-vq-mark">“</span>
                    <strong>Từ nền tảng vững chắc đến tầm nhìn toàn cầu</strong>
                  </div>
                </div>
              </div>

              <div className="mv2-org-row">
                <div className="mv2-org-card">
                  <div className="mv2-org-head">
                    <span className="mv2-org-ico"><Building2 size={14} /></span>
                    <strong>Cơ cấu Tổ chức Chính quy</strong>
                  </div>
                  <ul>
                    <li><strong>Ban Quản trị &amp; Ban Giám hiệu:</strong> Định hướng chiến lược &amp; điều hành trực tiếp.</li>
                    <li><strong>Hội đồng Khoa học &amp; Đào tạo:</strong> Chuẩn hóa giáo trình gắn thực tiễn doanh nghiệp.</li>
                    <li><strong>7 Phòng / Ban Chuyên môn:</strong> Tuyển sinh, Đào tạo, Công tác Sinh viên, Hợp tác Quốc tế.</li>
                    <li><strong>7 Khoa Đào tạo Trực thuộc:</strong> Quản lý 34 chuyên ngành thực chiến 70%.</li>
                  </ul>
                </div>

                <div className="mv2-org-photo">
                  <SafeImage src="/brochure/ctech_official/p11_01.jpg" alt="Tập thể Cán bộ, Giảng viên và Sinh viên CTECH" />
                </div>
              </div>

              <div className="fb3d-page-foot">
                <span>SỨ MỆNH · TẦM NHÌN</span>
                <span>TRANG 07 / {TOTAL_PAGES}</span>
              </div>
            </div>

            {/* PAGE 8: MÔ HÌNH TRƯỜNG THỰC NGHIỆM ĐẠT CHUẨN 5C (ELEVATED ZIG-ZAG) */}
            <div className="fb-leaf-node fb3d-page c5-page">
              <div className="c5-head">
                <div className="c5-head-left">
                  <span className="fw2-eyebrow">MÔ HÌNH TRƯỜNG THỰC NGHIỆM</span>
                  <h2>
                    ĐẠT CHUẨN <span>5C</span>
                  </h2>
                </div>
                <div className="c5-seal" aria-hidden="true">
                  <strong>5C</strong>
                  <span>CHUẨN MỰC</span>
                </div>
              </div>

              <div className="c5-list">
                <div className="c5-row">
                  <div className="c5-img">
                    <SafeImage src="/brochure/ctech_official/p15_01.jpg" alt="Cơ sở vật chất hiện đại CTECH" />
                  </div>
                  <div className="c5-card">
                    <h4 className="c5-title">
                      <span className="c5-big-c">C</span>
                      <span>ơ sở vật chất hiện đại</span>
                    </h4>
                    <ul>
                      <li>Tiêu chuẩn quốc tế.</li>
                      <li>Trang thiết bị tối tân phục vụ học tập – nghiên cứu.</li>
                    </ul>
                  </div>
                </div>

                <div className="c5-row is-rev">
                  <div className="c5-card">
                    <h4 className="c5-title">
                      <span className="c5-big-c">C</span>
                      <span>hương trình giảng dạy linh hoạt – thực tiễn</span>
                    </h4>
                    <ul>
                      <li>70% thực hành, thực tập tối thiểu 6 tháng.</li>
                      <li>Tham gia dự án thực tế ngay trong quá trình học.</li>
                    </ul>
                  </div>
                  <div className="c5-img">
                    <SafeImage src="/brochure/ctech_official/p15_02.jpg" alt="Thực hành tại CTECH" />
                  </div>
                </div>

                <div className="c5-row">
                  <div className="c5-img">
                    <SafeImage src="/brochure/p08_0.jpg" alt="Giảng viên chuyên gia CTECH" />
                  </div>
                  <div className="c5-card">
                    <h4 className="c5-title">
                      <span className="c5-big-c">C</span>
                      <span>hất lượng giảng viên cao, đến từ Doanh nghiệp lớn</span>
                    </h4>
                    <ul>
                      <li>Đội ngũ giảng viên giỏi chuyên môn, tâm huyết giảng dạy.</li>
                      <li>Đến từ các doanh nghiệp lớn, mang lại kinh nghiệm thực tế quý báu cho sinh viên.</li>
                    </ul>
                  </div>
                </div>

                <div className="c5-row is-rev">
                  <div className="c5-card">
                    <h4 className="c5-title">
                      <span className="c5-big-c">C</span>
                      <span>am kết phát triển toàn diện</span>
                    </h4>
                    <ul>
                      <li>Kiến thức, Kỹ năng, Ngoại ngữ, Văn hoá, Thể chất, Kỷ luật.</li>
                      <li>Đủ năng lực khởi nghiệp sau khi tốt nghiệp.</li>
                    </ul>
                  </div>
                  <div className="c5-img">
                    <SafeImage src="/brochure/ctech_official/p13_02.jpg" alt="Phát triển toàn diện sinh viên" />
                  </div>
                </div>

                <div className="c5-row">
                  <div className="c5-img">
                    <SafeImage src="/brochure/p34_0.jpg" alt="Hợp tác quốc tế CTECH" />
                  </div>
                  <div className="c5-card">
                    <h4 className="c5-title">
                      <span className="c5-big-c">C</span>
                      <span>hú trọng Hợp tác quốc tế &amp; Liên kết Doanh nghiệp</span>
                    </h4>
                    <ul>
                      <li>500+ đối tác Doanh nghiệp trong &amp; ngoài nước, quỹ học bổng lớn.</li>
                      <li>100% cơ hội việc làm &amp; liên kết ĐH học lên cao.</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="fb3d-page-foot">
                <span>MÔ HÌNH ĐẠT CHUẨN 5C</span>
                <span>TRANG 08 / {TOTAL_PAGES}</span>
              </div>
            </div>

            {/* PAGE 9: COMPREHENSIVE TRAINING JOURNEY */}
            <div className="fb-leaf-node fb3d-page rm-v2-page">
              <div className="rm-v2-page-head">
                <h2>Lộ trình Đào tạo Toàn diện</h2>
                <p className="rm-v2-sub">Hành trình 3 năm bứt phá từ Tân sinh viên đến Kỹ sư, Cử nhân thực hành toàn cầu · Chạm từng chặng để xem chi tiết.</p>
              </div>
              <RoadmapSCurve />
              <div className="fb3d-page-foot">
                <span>LỘ TRÌNH ĐÀO TẠO TOÀN DIỆN</span>
                <span>TRANG 09 / {TOTAL_PAGES}</span>
              </div>
            </div>

            {/* PAGE 10: INTERACTIVE CAMPUS MAP N01-N05 */}
            <div className="fb-leaf-node fb3d-page">
              <span className="fb3d-eyebrow">CƠ SỞ VẬT CHẤT 22.000M²</span>
              <h2>Bản đồ Campus · 5 Tòa nhà N01–N05</h2>
              <p className="fb3d-subnote">Chạm từng tòa nhà trên bản đồ để xem ảnh thực tế và tiện ích bên trong.</p>
              <CampusMapInteractive onGoVr={() => flipTo(10)} />
              <div className="fb3d-page-foot">
                <span>SƠ ĐỒ CAMPUS</span>
                <span>TRANG 10 / {TOTAL_PAGES}</span>
              </div>
            </div>

            {/* PAGE 11: VR TOUR 360 */}
            <div className="fb-leaf-node fb3d-page fb3d-vr-page">
              <div className="fb3d-vr-head" {...stopFlipProps}>
                <div>
                  <span className="fb3d-eyebrow">TRẢI NGHIỆM THỰC TẾ ẢO</span>
                  <h2>VR Tour 360° Campus</h2>
                </div>
                <a href="https://vrtour.ctech.edu.vn/" target="_blank" rel="noreferrer" className="fb3d-vr-ext">
                  <Compass size={14} /> Mở toàn màn hình <ExternalLink size={13} />
                </a>
              </div>
              <div ref={vrAnchorRef} className="fb3d-vr-frame-wrap" {...stopFlipProps}>
                <div className="fb3d-vr-placeholder">
                  <Compass size={34} color="#f9c640" />
                  <strong>VR Tour 360° Campus 22.000m²</strong>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: '#dcf1e5' }}>
                    {vrReady ? 'Đang mở không gian tham quan 360°...' : 'Đang kết nối không gian tham quan 360°...'}
                  </p>
                </div>
              </div>
              <div className="fb3d-page-foot">
                <span>VR TOUR 360° LIVE</span>
                <span>TRANG 11 / {TOTAL_PAGES}</span>
              </div>
            </div>

            {/* PAGE 12: PARTNERS DOMESTIC & FDI */}
            <div className="fb-leaf-node fb3d-page">
              <span className="fb3d-eyebrow">MẠNG LƯỚI 500+ DOANH NGHIỆP ĐỐI TÁC (1/2)</span>
              <h2>Đối tác Doanh nghiệp Trong nước &amp; FDI</h2>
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
                  <p>Doanh nghiệp trực tiếp tham gia xây dựng giáo trình, cử kỹ sư giảng dạy, tiếp nhận thực tập có lương từ năm 2 và phỏng vấn tuyển dụng ngay tại Campus.</p>
                </div>
              </div>
              <div className="fb3d-page-foot">
                <span>ĐỐI TÁC DOANH NGHIỆP</span>
                <span>TRANG 12 / {TOTAL_PAGES}</span>
              </div>
            </div>

            {/* PAGE 13: PARTNERS INTERNATIONAL & ACADEMIC */}
            <div className="fb-leaf-node fb3d-page">
              <span className="fb3d-eyebrow">MẠNG LƯỚI HỢP TÁC TOÀN CẦU (2/2)</span>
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
                  <span>Ký kết hợp tác đào tạo &amp; tuyển dụng Hàn Quốc</span>
                </div>
                <div className="p-photo-box">
                  <SafeImage src="/brochure/p34_2.jpg" alt="Ký kết Anabuki College Group" />
                  <span>Hợp tác chiến lược Anabuki College Group (Nhật Bản)</span>
                </div>
              </div>
              <div className="fb3d-page-foot">
                <span>HỢP TÁC QUỐC TẾ</span>
                <span>TRANG 13 / {TOTAL_PAGES}</span>
              </div>
            </div>

            {/* PAGE 14: EMPLOYMENT ACHIEVEMENTS & PHOTO STACK */}
            <div className="fb-leaf-node fb3d-page">
              <span className="fb3d-eyebrow">THÀNH TÍCH ĐẦU RA</span>
              <h2>Việc làm &amp; Học bổng Quốc tế</h2>
              <div className="fb3d-achievement-kpis">
                <div className="kpi-box accent">
                  <strong>100%</strong>
                  <span>Sinh viên ra trường có việc làm</span>
                </div>
                <div className="kpi-box">
                  <strong>500+</strong>
                  <span>Đối tác doanh nghiệp</span>
                </div>
                <div className="kpi-box">
                  <strong>12.2K+</strong>
                  <span>Sinh viên theo học</span>
                </div>
              </div>
              <PhotoEvidenceStack />
              <div className="fb3d-page-foot">
                <span>THÀNH TÍCH ĐẦU RA</span>
                <span>TRANG 14 / {TOTAL_PAGES}</span>
              </div>
            </div>

            {/* PAGE 15: MIND MAP 7 FACULTIES & SUB-MAJORS */}
            <div className="fb-leaf-node fb3d-page fb3d-puzzle-page mm2-page">
              <div className="mm2-head">
                <div>
                  <span className="mm2-kicker">SƠ ĐỒ HỆ THỐNG ĐÀO TẠO CTECH</span>
                  <h2 className="mm2-title">
                    <span>7</span> Khoa Đào tạo · <span>{CTECH_MAJORS.length}</span> Chuyên ngành
                  </h2>
                </div>
                <SafeImage className="mm2-head-logo" src="/brochure/ctech_logo_white.png" alt="Logo CTECH" />
              </div>
              <FacultyPuzzleMap
                ctechMajors={CTECH_MAJORS}
                onFlipTo={flipTo}
                stopFlipProps={stopFlipProps}
              />
              <div className="fb3d-page-foot">
                <span>SƠ ĐỒ 7 KHOA · 34 CHUYÊN NGÀNH</span>
                <span>TRANG 15 / {TOTAL_PAGES}</span>
              </div>
            </div>

            {/* PAGE 16: FULL-BLEED CHAPTER OPENER BEFORE 34 MAJORS */}
            <div className="fb-leaf-node fb3d-page fb3d-greeting-page gr-full-opener">
              <div className="gr-full-bg" aria-hidden="true">
                <SafeImage src="/brochure/ctech_official/p11_02.jpg" alt="Toàn cảnh 5 tòa nhà CTECH từ trên cao" />
              </div>
              <div className="gr-full-scrim" aria-hidden="true" />

              <div className="gr-full-content">
                <div className="gr-full-top">
                  <img src="/brochure/ctech_logo_white.png" alt="CTECH Logo" className="gr-full-logo" />
                </div>

                <div className="gr-full-main">
                  <div className="gr-full-title-block">
                    <div className="gr-full-accent-bar" />
                    <span className="gr-full-kicker">CHÀO MỪNG ĐẾN VỚI HỆ THỐNG ĐÀO TẠO CTECH</span>
                    <h2>
                      7 Khoa Chuyên môn
                      <br />
                      <span>34 Chuyên ngành Thực chiến</span>
                    </h2>
                  </div>

                  <div className="gr-full-stats">
                    <div className="gr-stat-pill">
                      <strong>07</strong>
                      <span>Khoa chuyên môn</span>
                    </div>
                    <div className="gr-stat-pill">
                      <strong>34</strong>
                      <span>Chuyên ngành</span>
                    </div>
                    <div className="gr-stat-pill">
                      <strong>70%</strong>
                      <span>Thực hành Xưởng &amp; Lab</span>
                    </div>
                    <div className="gr-stat-pill">
                      <strong>100%</strong>
                      <span>Có việc làm</span>
                    </div>
                  </div>

                  <div className="gr-full-quote">
                    <span className="gr-fq-mark">“</span>
                    <p>
                      Trường CTECH đào tạo đa ngành nghề, đa lĩnh vực với <strong>34 chuyên ngành</strong> thuộc <strong>07 khoa chuyên môn</strong> cùng phương châm <strong>Thực học – Thực hành – Thực nghiệp</strong> (70% thực hành tại xưởng &amp; phòng Lab 22.000m²), giúp bạn chọn đúng ngành phù hợp năng lực và <strong>100% sinh viên ra trường có việc làm</strong>.
                    </p>
                  </div>
                </div>

                <div className="fb3d-page-foot light gr-full-foot">
                  <span>CHÀO MỪNG KHỐI CHUYÊN NGÀNH</span>
                  <span>TRANG 16 / {TOTAL_PAGES}</span>
                </div>
              </div>
            </div>

            {/* PAGES 17..50: 34 CTECH MAJORS x 1 PAGE EACH */}
            {CTECH_MAJORS.map((major, idx) => {
              const pNum = String(17 + idx).padStart(2, '0');
              const practicePct = major.practicePct ?? 70;
              const theoryPct = 100 - practicePct;

              const rawKnowledge = major.knowledge.length > 0 ? major.knowledge : major.skills;
              const knowledgeItems = [...rawKnowledge];
              while (knowledgeItems.length < 3) {
                knowledgeItems.push(
                  knowledgeItems.length === 2
                    ? 'Thực hành xưởng & Doanh nghiệp: Rèn tay nghề trực tiếp trên thiết bị thực tế (70% thời lượng) và thực tập có lương tại doanh nghiệp đối tác.'
                    : 'Kỹ năng nghề nghiệp & 5S: Tác phong công nghiệp, làm việc nhóm và an toàn lao động chuẩn doanh nghiệp Nhật Bản.'
                );
              }

              const rawWhy = major.whyChoose && major.whyChoose.length > 0 ? major.whyChoose : major.highlights;
              const whyItems = [...rawWhy];
              while (whyItems.length < 3) {
                whyItems.push(
                  whyItems.length === 2
                    ? 'Cam kết việc làm 100%: 100% sinh viên ra trường có việc làm, được giới thiệu thực tập và tuyển dụng trực tiếp tại mạng lưới 500+ doanh nghiệp đối tác.'
                    : 'Đào tạo thực chiến gắn doanh nghiệp: Giáo trình cập nhật theo đặt hàng nhân lực và giảng viên chuyên gia.'
                );
              }
              const isOnDemand =
                major.trainingGroup === 'Đào tạo theo yêu cầu' && !ON_DEMAND_SHOW_FULL_DURATION.has(major.num ?? 0);
              const durationVal = isOnDemand ? 'Theo yêu cầu' : major.durationShort || '3 năm';
              const isThreeYearDuration = durationVal.trim().toLowerCase() === '3 năm';
              const theoryKpi = isOnDemand
                ? { value: '30%', label: 'Lý thuyết' }
                : major.totalHours
                  ? { value: major.totalHours, label: 'Tổng giờ đào tạo' }
                  : { value: `${theoryPct}%`, label: 'Lý thuyết nền tảng' };
              const practiceKpi = isOnDemand
                ? { value: '70%', label: 'Thực hành' }
                : major.practiceHours
                  ? { value: major.practiceHours, label: 'Giờ thực hành' }
                  : { value: `${practicePct}%`, label: 'Xưởng & Phòng Lab' };

              const splitItem = (raw: string) => {
                const colonIdx = raw.indexOf(':');
                if (colonIdx > 0 && colonIdx < 68) {
                  return {
                    head: raw.slice(0, colonIdx).trim(),
                    body: raw.slice(colonIdx + 1).trim(),
                  };
                }
                return { head: '', body: raw.trim() };
              };

              // Split list items cleanly ONLY when every item starts with an uppercase letter or semicolon
              const splitAllBullets = (raw: string) => {
                const cleaned = raw.replace(/\.$/, '').trim();
                const protectedStr = cleaned.replace(/\([^)]*\)/g, (m) => m.replace(/[,;]/g, '\u0000'));
                if (protectedStr.includes(';')) {
                  return protectedStr
                    .split(/;\s*/)
                    .map((s) => s.replace(/\u0000/g, ',').trim())
                    .filter(Boolean);
                }
                const upperParts = protectedStr
                  .split(/,\s+(?=[A-ZÀÁÂÃÈÉÊÌÍÒÓÔÕÙÚĂĐĨŨƠƯẠ-Ỹ0-9])/)
                  .map((s) => s.replace(/\u0000/g, ',').trim())
                  .filter(Boolean);
                // Only render as bullets if every item starts with uppercase/digit and is substantial (>= 10 chars)
                if (
                  upperParts.length >= 2 &&
                  upperParts.every((p) => p.length >= 10 && /^[A-ZÀÁÂÃÈÉÊÌÍÒÓÔÕÙÚĂĐĨŨƠƯẠ-Ỹ0-9]/.test(p))
                ) {
                  return upperParts;
                }
                return [raw.trim()];
              };

              const mainKnowledgeItems = knowledgeItems.slice(0, 3);
              const jobText = major.careers || major.careerNote || '';
              const jobBullets = splitAllBullets(jobText).slice(0, 5);
              const majorCode = major.code?.trim() ?? '';
              const hasCode = /^\d{5,}$/.test(majorCode);
              const majorTitle = isOnDemand ? `${major.name} (Đào tạo theo yêu cầu)` : major.name;
              const titleLen = majorTitle.length;
              const titleLenCls =
                titleLen > 38 ? 'len-xxl' : titleLen > 29 ? 'len-xl' : titleLen > 22 ? 'len-lg' : titleLen > 15 ? 'len-md' : '';

              return (
                <div key={major.id} className="fb-leaf-node fb3d-page vid-page-single mj-page">
                  <div className="mj-hero">
                    <div className="mj-hero-left">
                      <div className="mj-kicker-row">
                        <span className="mj-kicker">{stripFacultyPrefix(major.faculty)}</span>
                      </div>
                      <h2 className={`mj-title ${titleLenCls}`}>
                        {major.name}
                        {isOnDemand ? (
                          <span className="mj-title-suffix"> (Đào tạo theo yêu cầu)</span>
                        ) : null}
                      </h2>
                      <p className="mj-overview">{major.overview.trim()}</p>
                      <div className="mj-pills">
                        {hasCode && <span className="mj-pill-code">Mã ngành: {majorCode}</span>}
                        <div className="mj-top-actions" {...stopFlipProps}>
                          <button
                            type="button"
                            className="mj-action-btn"
                            onClick={() => flipTo(14)}
                            title="Quay về Sơ đồ 7 Khoa Đào tạo (Trang 15)"
                          >
                            <ArrowLeft size={11} /> 7 Khoa
                          </button>
                          <a
                            href={major.url}
                            target="_blank"
                            rel="noreferrer"
                            className="mj-action-btn primary"
                            onClick={() =>
                              trackFlipbookEvent({
                                school: 'ctech',
                                eventType: 'cta_click',
                                pageNum: 17 + idx,
                                targetLabel: `Chi tiết: ${major.name}`,
                              })
                            }
                            title={`Xem chi tiết ngành ${major.name} trên ctech.edu.vn`}
                          >
                            Chi tiết <ExternalLink size={11} />
                          </a>
                        </div>
                      </div>
                    </div>

                    <div className="mj-hero-right">
                      <div className="mj-hero-photo-wrap">
                        <SafeImage
                          src={major.imageLeft.includes('?') ? major.imageLeft : `${major.imageLeft}?v=real2`}
                          alt={major.name}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="mj-body">
                    <div className="mj-kpi-bar">
                      {isThreeYearDuration ? (
                        <>
                          <div className="mj-kpi-item">
                            <div className="mj-kpi-ico">
                              <BookOpen size={16} strokeWidth={1.9} />
                            </div>
                            <div className="mj-kpi-txt">
                              <strong>{theoryKpi.value}</strong>
                              <span>{theoryKpi.label}</span>
                            </div>
                          </div>
                          <div className="mj-kpi-item">
                            <div className="mj-kpi-ico">
                              <Wrench size={16} strokeWidth={1.9} />
                            </div>
                            <div className="mj-kpi-txt">
                              <strong>{practiceKpi.value}</strong>
                              <span>{practiceKpi.label}</span>
                            </div>
                          </div>
                          <div className="mj-kpi-item">
                            <div className="mj-kpi-ico">
                              <LockOpen size={16} strokeWidth={1.9} />
                            </div>
                            <div className="mj-kpi-txt">
                              <strong>Từ năm 2</strong>
                              <span>Mở khóa thu nhập</span>
                            </div>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="mj-kpi-item">
                            <div className="mj-kpi-ico">
                              <Clock size={16} strokeWidth={1.9} />
                            </div>
                            <div className="mj-kpi-txt">
                              <strong className={isOnDemand ? 'is-text' : undefined}>{durationVal}</strong>
                              <span>Thời gian đào tạo</span>
                            </div>
                          </div>
                          <div className="mj-kpi-item">
                            <div className="mj-kpi-ico">
                              <BookOpen size={16} strokeWidth={1.9} />
                            </div>
                            <div className="mj-kpi-txt">
                              <strong>{theoryKpi.value}</strong>
                              <span>{theoryKpi.label}</span>
                            </div>
                          </div>
                          <div className="mj-kpi-item">
                            <div className="mj-kpi-ico">
                              <Wrench size={16} strokeWidth={1.9} />
                            </div>
                            <div className="mj-kpi-txt">
                              <strong>{practiceKpi.value}</strong>
                              <span>{practiceKpi.label}</span>
                            </div>
                          </div>
                        </>
                      )}
                    </div>

                    <div className="mj-sec">
                      <div className="mj-sec-title">
                        <span className="mj-sec-bar" aria-hidden="true" />
                        <h3>Bạn sẽ được trang bị kỹ năng và kiến thức gì?</h3>
                      </div>
                      <div className="mj-learn-grid">
                        {mainKnowledgeItems.map((item, kIdx) => {
                          const { head, body } = splitItem(item);
                          const CardIcon = getKnowledgeIcon(major.id, kIdx);
                          return (
                            <div key={kIdx} className="mj-learn-card">
                              <div className="mj-learn-head">
                                <div className="mj-learn-ico">
                                  <CardIcon size={15} strokeWidth={1.9} />
                                </div>
                                <strong>{head || `Trọng tâm 0${kIdx + 1}`}</strong>
                              </div>
                              <p className="mj-learn-desc">{body}</p>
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
                          {whyItems.slice(0, 3).map((item, uIdx) => {
                            const { head, body } = splitItem(item);
                            const label = head || body;
                            return (
                              <li key={uIdx}>
                                <span className="mj-hl-tick-wrap" aria-hidden="true">
                                  <Check size={11} strokeWidth={2.6} />
                                </span>
                                <span>{label}</span>
                              </li>
                            );
                          })}
                        </ul>
                      </div>

                      <div className="mj-careers-card">
                        <div className="mj-careers-head">
                          <BriefcaseBusiness size={14} className="mj-careers-ico" strokeWidth={1.9} />
                          <span>Cơ hội nghề nghiệp</span>
                        </div>
                        <div className="mj-careers-body">
                          <div className="mj-careers-thumb">
                            <SafeImage src={getCareerPhoto(major, (major.num ?? idx + 1) - 1)} alt={`Thực hành ${major.name}`} />
                          </div>
                          {jobBullets.length > 1 ? (
                            <ul className="mj-careers-list">
                              {jobBullets.map((jb, ji) => (
                                <li key={ji}>
                                  <span className="mj-careers-bullet" aria-hidden="true" />
                                  <span>{jb}</span>
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <p className="mj-careers-fallback">{jobText}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mj-wave-foot">
                    <svg className="mj-wave-svg" viewBox="0 0 640 44" preserveAspectRatio="none" aria-hidden="true">
                      <path
                        d="M0,44 C180,38 330,36 455,20 C535,9 590,2 640,0 L640,44 L0,44 Z"
                        fill="#f5c238"
                      />
                      <path
                        d="M0,44 C210,43 355,40 475,24 C548,14 598,8 640,6 L640,44 L0,44 Z"
                        fill="#0a784a"
                      />
                    </svg>
                    <div className="mj-foot-labels">
                      <span className="mj-foot-left">CHUYÊN NGÀNH · {major.school}</span>
                      <span className="mj-foot-right">TRANG {pNum} / {TOTAL_PAGES}</span>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* PAGE 51: EVENTS, FESTIVALS & INTERNATIONAL EXCHANGE */}
            <div className="fb-leaf-node fb3d-page">
              <span className="fb3d-eyebrow">SỰ KIỆN · LỄ HỘI · GIAO LƯU QUỐC TẾ</span>
              <h2>Sự kiện, Lễ hội &amp; Kết nối Toàn cầu</h2>
              <EventsFestivalsPage />
              <div className="fb3d-page-foot">
                <span>SỰ KIỆN &amp; GIAO LƯU QUỐC TẾ</span>
                <span>TRANG {TOTAL_PAGES - 13} / {TOTAL_PAGES}</span>
              </div>
            </div>

            {/* PAGE 52: BROCHURE - GIÁO DỤC LÀ TẤM HỘ CHIẾU CHO TƯƠNG LAI */}
            <div className="fb-leaf-node fb3d-page fb3d-fullposter-page">
              <div className="fb3d-fullposter-frame">
                <SafeImage src="/brochure/ctech_edu_passport.jpg?v=7" alt="Giáo dục là tấm hộ chiếu cho tương lai - CTECH" />
              </div>
              <div className="fb3d-page-foot">
                <span>TRIẾT LÝ GIÁO DỤC CTECH</span>
                <span>TRANG {TOTAL_PAGES - 12} / {TOTAL_PAGES}</span>
              </div>
            </div>

            {/* PAGE 53: BROCHURE - MÔI TRƯỜNG NĂNG ĐỘNG */}
            <div className="fb-leaf-node fb3d-page fb3d-fullposter-page">
              <div className="fb3d-fullposter-frame">
                <SafeImage src="/brochure/ctech_env_creative.jpg?v=8" alt="Môi trường năng động tại CTECH" />
                <div className="fb3d-fullposter-title tone-gold" style={{ top: '11%' }} aria-hidden="true">
                  <strong>MÔI TRƯỜNG</strong>
                  <span>NĂNG ĐỘNG</span>
                </div>
              </div>
              <div className="fb3d-page-foot">
                <span>MÔI TRƯỜNG NĂNG ĐỘNG</span>
                <span>TRANG {TOTAL_PAGES - 11} / {TOTAL_PAGES}</span>
              </div>
            </div>

            {/* PAGE 54: BROCHURE - CÙNG NHAU TOẢ SÁNG */}
            <div className="fb-leaf-node fb3d-page fb3d-fullposter-page">
              <div className="fb3d-fullposter-frame">
                <SafeImage src="/brochure/ctech_shine_together.jpg?v=8" alt="Cùng nhau toả sáng tại CTECH" />
                <div className="fb3d-fullposter-title tone-green" style={{ top: '11%' }} aria-hidden="true">
                  <strong>CÙNG NHAU</strong>
                  <span>TOẢ SÁNG</span>
                </div>
              </div>
              <div className="fb3d-page-foot">
                <span>CÙNG NHAU TOẢ SÁNG</span>
                <span>TRANG {TOTAL_PAGES - 10} / {TOTAL_PAGES}</span>
              </div>
            </div>

            {/* PAGE 55: BROCHURE - THỰC HÀNH HÔM NAY */}
            <div className="fb-leaf-node fb3d-page fb3d-fullposter-page">
              <div className="fb3d-fullposter-frame">
                <SafeImage src="/brochure/ctech_practice_today.jpg?v=8" alt="Thực hành hôm nay tại CTECH" />
                <div className="fb3d-fullposter-title tone-gold" style={{ top: '13%' }} aria-hidden="true">
                  <strong>THỰC HÀNH</strong>
                  <span>HÔM NAY</span>
                </div>
              </div>
              <div className="fb3d-page-foot">
                <span>THỰC HÀNH HÔM NAY</span>
                <span>TRANG {TOTAL_PAGES - 9} / {TOTAL_PAGES}</span>
              </div>
            </div>

            {/* PAGE 56: BROCHURE - THỰC CHIẾN TƯƠNG LAI */}
            <div className="fb-leaf-node fb3d-page fb3d-fullposter-page">
              <div className="fb3d-fullposter-frame">
                <SafeImage src="/brochure/ctech_combat_future.jpg?v=8" alt="Thực chiến tương lai cùng CTECH" />
                <div className="fb3d-fullposter-title tone-green" style={{ top: '12%' }} aria-hidden="true">
                  <strong>THỰC CHIẾN</strong>
                  <span>TƯƠNG LAI</span>
                </div>
              </div>
              <div className="fb3d-page-foot">
                <span>THỰC CHIẾN TƯƠNG LAI</span>
                <span>TRANG {TOTAL_PAGES - 8} / {TOTAL_PAGES}</span>
              </div>
            </div>

            {/* PAGE 57: BROCHURE - CHƯƠNG TRÌNH HỌC BỔNG ĐA DẠNG */}
            <div className="fb-leaf-node fb3d-page fb3d-fullposter-page">
              <div className="fb3d-fullposter-frame">
                <SafeImage src="/brochure/ctech_scholar_diversity.jpg?v=8" alt="Chương trình học bổng đa dạng tại CTECH" />
                <div className="fb3d-fullposter-title tone-gold" style={{ top: '3%' }} aria-hidden="true">
                  <span className="is-lead">CHƯƠNG TRÌNH</span>
                  <strong>HỌC BỔNG</strong>
                  <span>ĐA DẠNG</span>
                </div>
              </div>
              <div className="fb3d-page-foot">
                <span>CHƯƠNG TRÌNH HỌC BỔNG ĐA DẠNG</span>
                <span>TRANG {TOTAL_PAGES - 7} / {TOTAL_PAGES}</span>
              </div>
            </div>

            {/* PAGE 58: BROCHURE - HỢP TÁC QUỐC TẾ RỘNG MỞ */}
            <div className="fb-leaf-node fb3d-page fb3d-fullposter-page">
              <div className="fb3d-fullposter-frame">
                <SafeImage src="/brochure/ctech_intl_open.jpg?v=8" alt="Hợp tác quốc tế rộng mở tại CTECH" />
                <div className="fb3d-fullposter-title tone-green" style={{ top: '3%' }} aria-hidden="true">
                  <span className="is-lead">HỢP TÁC</span>
                  <strong>QUỐC TẾ</strong>
                  <span>RỘNG MỞ</span>
                </div>
              </div>
              <div className="fb3d-page-foot">
                <span>HỢP TÁC QUỐC TẾ RỘNG MỞ</span>
                <span>TRANG {TOTAL_PAGES - 6} / {TOTAL_PAGES}</span>
              </div>
            </div>

            {/* PAGE 59: BROCHURE - VỮNG KIẾN THỨC */}
            <div className="fb-leaf-node fb3d-page fb3d-fullposter-page">
              <div className="fb3d-fullposter-frame">
                <SafeImage src="/brochure/ctech_skills_showcase.jpg?v=7" alt="Vững kiến thức - hoạt động và đào tạo tại CTECH" />
                <div className="fb3d-fullposter-title tone-gold" aria-hidden="true">
                  <strong>VỮNG</strong>
                  <span>KIẾN THỨC</span>
                </div>
              </div>
              <div className="fb3d-page-foot">
                <span>VỮNG KIẾN THỨC</span>
                <span>TRANG {TOTAL_PAGES - 5} / {TOTAL_PAGES}</span>
              </div>
            </div>

            {/* PAGE 60: BROCHURE - CHẮC TAY NGHỀ */}
            <div className="fb-leaf-node fb3d-page fb3d-fullposter-page">
              <div className="fb3d-fullposter-frame">
                <SafeImage src="/brochure/ctech_culture_skills.jpg?v=7" alt="Chắc tay nghề - thực hành đa ngành tại CTECH" />
                <div className="fb3d-fullposter-title tone-green" aria-hidden="true">
                  <strong>CHẮC</strong>
                  <span>TAY NGHỀ</span>
                </div>
              </div>
              <div className="fb3d-page-foot">
                <span>CHẮC TAY NGHỀ</span>
                <span>TRANG {TOTAL_PAGES - 4} / {TOTAL_PAGES}</span>
              </div>
            </div>

            {/* PAGE 61: TESTIMONIALS */}
            <div className="fb-leaf-node fb3d-page">
              <span className="fb3d-eyebrow">GÓC CHIA SẺ PHỤ HUYNH &amp; SINH VIÊN</span>
              <h2>Cảm nhận Thực tế</h2>
              <div className="fb3d-quotes-list">
                <blockquote className="fb3d-quote highlight">
                  <p>“Điều gia đình quan tâm nhất là chương trình đào tạo rõ ràng, môi trường học tập tích cực và sự đồng hành sát sao với sinh viên trong suốt quá trình học.”</p>
                  <footer className="fb3d-quote-author">
                    <SafeImage src={PDF_PORTRAIT_AVATARS.parents[0]} alt="Phụ huynh sinh viên CTECH" />
                    <span>— Anh Dương · Phụ huynh sinh viên CTECH</span>
                  </footer>
                </blockquote>
                <blockquote className="fb3d-quote">
                  <p>“Những ngày trôi qua tại CTECH đã giúp chúng em trưởng thành hơn, tự tin hơn để sẵn sàng đón nhận những cơ hội thực tập quốc tế và thử thách mới.”</p>
                  <footer className="fb3d-quote-author">
                    <SafeImage src={PDF_PORTRAIT_AVATARS.students[0]} alt="Nguyễn Thị Bích Ngọc" />
                    <span>— Nguyễn Thị Bích Ngọc · K14 Ngành Tiếng Hàn Quốc, CTECH</span>
                  </footer>
                </blockquote>
                <blockquote className="fb3d-quote">
                  <p>“Em mong muốn được học trong một môi trường có nhiều cơ hội thực hành tại Lab và phát triển dự án thực tế cùng giảng viên doanh nghiệp.”</p>
                  <footer className="fb3d-quote-author">
                    <SafeImage src={PDF_PORTRAIT_AVATARS.students[1]} alt="Nguyễn Thành Long" />
                    <span>— Nguyễn Thành Long · Sinh viên Khoa Công nghệ thông tin, CTECH</span>
                  </footer>
                </blockquote>
              </div>
              <div className="fb3d-page-foot">
                <span>CHIA SẺ THỰC TẾ</span>
                <span>TRANG {TOTAL_PAGES - 3} / {TOTAL_PAGES}</span>
              </div>
            </div>

            {/* PAGE 58: SCHOLARSHIPS & COMMITMENTS */}
            <div className="fb-leaf-node fb3d-page sc2-page">
              <div className="sc2-bg-photo" aria-hidden="true">
                <SafeImage src="/brochure/scholarship_ceremony.jpg" alt="" />
              </div>

              <div className="mv2-head">
                <div className="fw2-bar-row">
                  <span className="fw2-eyebrow">HỌC BỔNG · XÉT TUYỂN · QUYỀN LỢI</span>
                  <span className="fw2-num-badge">62</span>
                </div>
                <h2>
                  Quỹ Học bổng <span>10 Tỷ đồng</span>
                </h2>
              </div>

              <div className="sc2-fund">
                <div className="sc2-fund-head">
                  <span className="sc2-fund-kicker">
                    <Sparkles size={13} /> QUỸ HỌC BỔNG TRỊ GIÁ
                  </span>
                  <span className="sc2-fund-amount">
                    10 <small>TỶ ĐỒNG</small>
                  </span>
                </div>

                <div className="sc2-stats">
                  <div className="sc2-stat">
                    <strong>100 suất</strong>
                    <span>Học bổng <b>Nisso Kosan</b></span>
                    <em>tương đương 30–45 triệu đồng / 3 năm</em>
                  </div>
                  <div className="sc2-stat">
                    <strong>200 suất</strong>
                    <span>Học bổng từ <b>TSUNAGU</b></span>
                  </div>
                  <div className="sc2-stat">
                    <strong>500 triệu</strong>
                    <span>Từ <b>Hải Phong Group &amp; Việt Hồng Mitsubishi</b></span>
                  </div>
                </div>

                <ul className="sc2-more">
                  <li>
                    Quỹ học bổng của <b>chính phủ Nhật Bản</b> từ tập đoàn <b>Terumo</b>.
                  </li>
                  <li>
                    Hàng trăm suất học bổng dành cho Sinh viên xuất sắc từ trường <b>CTECH</b> &amp; hỗ trợ <b>70% học phí</b> Nhà nước (11 ngành đặc thù).
                  </li>
                </ul>
              </div>

              <div className="sc2-admit">
                <div className="sc2-admit-head">
                  <BookOpen size={15} />
                  <strong>Các hình thức xét tuyển bao gồm</strong>
                </div>
                <div className="sc2-admit-grid">
                  <div className="sc2-admit-card">
                    <span className="sc2-admit-num">01</span>
                    <span className="sc2-admit-ico"><Check size={14} /></span>
                    <strong>Theo học bạ</strong>
                  </div>
                  <div className="sc2-admit-card">
                    <span className="sc2-admit-num">02</span>
                    <span className="sc2-admit-ico"><Check size={14} /></span>
                    <strong>Theo điểm thi tốt nghiệp THPT</strong>
                  </div>
                </div>
              </div>
              <div className="fb3d-page-foot">
                <span>HỌC BỔNG &amp; CHÍNH SÁCH</span>
                <span>TRANG {TOTAL_PAGES - 2} / {TOTAL_PAGES}</span>
              </div>
            </div>

            {/* PAGE 63: CTECH CAM KẾT (7 GOLDEN COMMITMENTS — BENTO REDESIGN) */}
            <div className="fb-leaf-node fb3d-page fb3d-commit-page cm-page">
              <div className="cm-head">
                <span className="cm-eyebrow">
                  <ShieldCheck size={13} />
                  <span>CAM KẾT CHẤT LƯỢNG ĐÀO TẠO &amp; ĐẦU RA</span>
                </span>
                <h2>
                  <span className="cm-t-green">CAM KẾT CTECH</span>
                </h2>
              </div>

              {/* Hero Commitment Spotlight (#01) */}
              <div className="cm-hero">
                <div className="cm-hero-stat">
                  <strong>100%</strong>
                  <span>CÓ VIỆC LÀM</span>
                </div>
                <div className="cm-hero-body">
                  <div className="cm-hero-top">
                    <span className="cm-hero-tag">01 · CAM KẾT ĐẦU RA</span>
                    <Sparkles size={14} className="cm-hero-spark" />
                  </div>
                  <p>
                    Nhà trường cam kết <strong>100% sinh viên ra trường có việc làm</strong>, được kết nối phỏng vấn và tuyển dụng trực tiếp tại mạng lưới doanh nghiệp đối tác ngay sau khi tốt nghiệp.
                  </p>
                </div>
              </div>

              {/* 6 Supporting Commitments in Balanced 2x3 Bento Grid (#02-#07) */}
              <div className="cm-grid">
                <article className="cm-card">
                  <div className="cm-card-top">
                    <span className="cm-card-ico"><Globe size={15} /></span>
                    <strong>500+ Doanh nghiệp toàn cầu</strong>
                    <span className="cm-card-num">02</span>
                  </div>
                  <p>
                    Cơ hội nghề nghiệp được Nhà trường kết nối trong suốt quá trình học tập của người học tại trường với <strong>trên 500 doanh nghiệp lớn</strong> đến từ các nước phát triển như Nhật, Đức, Mỹ, Úc, Hàn Quốc, Trung Quốc...
                  </p>
                </article>

                <article className="cm-card">
                  <div className="cm-card-top">
                    <span className="cm-card-ico"><ShieldCheck size={15} /></span>
                    <strong>Công khai &amp; Công bằng</strong>
                    <span className="cm-card-num">03</span>
                  </div>
                  <p>
                    Nhà trường cam kết một môi trường giáo dục tiên tiến và nhân văn nhất nên các vấn đề liên quan tới khảo thí, cơ hội việc làm và đồng hành cùng các em được công khai và công bằng.
                  </p>
                </article>

                <article className="cm-card">
                  <div className="cm-card-top">
                    <span className="cm-card-ico"><Wallet size={15} /></span>
                    <strong>Hỗ trợ tài chính &amp; Học bổng</strong>
                    <span className="cm-card-num">04</span>
                  </div>
                  <p>
                    Các dịch vụ kết nối hỗ trợ tài chính từ ngân sách, các quỹ học bổng giúp sinh viên yên tâm học tập và giảm áp lực tài chính cho gia đình.
                  </p>
                </article>

                <article className="cm-card">
                  <div className="cm-card-top">
                    <span className="cm-card-ico"><HeartHandshake size={15} /></span>
                    <strong>Môi trường an toàn &amp; Thân thiện</strong>
                    <span className="cm-card-num">05</span>
                  </div>
                  <p>
                    Trường CTECH chủ động tạo ra môi trường học tập an toàn, thân thiện, hỗ trợ sự phát triển toàn diện của người học.
                  </p>
                </article>

                <article className="cm-card">
                  <div className="cm-card-top">
                    <span className="cm-card-ico"><Building2 size={15} /></span>
                    <strong>Cơ sở vật chất chuẩn quốc tế</strong>
                    <span className="cm-card-num">06</span>
                  </div>
                  <p>
                    Cơ sở vật chất hiện đại được đầu tư mới nhất, nhập khẩu từ các nước tiên tiến như Nhật, Đức, Hàn Quốc, Mỹ đáp ứng nhu cầu thực hành và ứng dụng trong thực tế cao.
                  </p>
                </article>

                <article className="cm-card">
                  <div className="cm-card-top">
                    <span className="cm-card-ico"><BookOpen size={15} /></span>
                    <strong>Chương trình cập nhật xu hướng</strong>
                    <span className="cm-card-num">07</span>
                  </div>
                  <p>
                    Chất lượng giảng dạy và học tập với chương trình đào tạo được thiết kế phù hợp và liên tục cập nhật những kiến thức mới hợp xu hướng.
                  </p>
                </article>
              </div>

              <div className="cm-cta-row" {...stopFlipProps}>
                <Link
                  to="/dang-ky"
                  className="cm-cta-btn"
                  onClick={() =>
                    trackFlipbookEvent({
                      school: 'ctech',
                      eventType: 'cta_click',
                      pageNum: TOTAL_PAGES - 1,
                      targetLabel: 'Đăng ký tư vấn ngay (CTECH)',
                    })
                  }
                >
                  <span>ĐĂNG KÝ TƯ VẤN NGAY</span>
                  <ArrowRight size={15} />
                </Link>
              </div>

              <div className="fb3d-page-foot">
                <span>CAM KẾT CTECH</span>
                <span>TRANG {TOTAL_PAGES - 1} / {TOTAL_PAGES}</span>
              </div>
            </div>

            {/* PAGE 64: HARD BACK COVER + JOURNEY ROADMAP */}
            <div className="fb-leaf-node fb3d-page fb3d-cover back bk-cover-v2">
              <div className="bk-top-head">
                <div className="bk-emblem">
                  <SafeImage src="/brochure/ctech_logo_white.png" alt="CTECH Official Logo" />
                </div>
                <span className="bk-kicker">KẾT NỐI TƯ VẤN &amp; THAM QUAN CAMPUS</span>
                <h2>Sẵn sàng đồng hành cùng Bạn &amp; Gia đình</h2>
              </div>

              <div className="bk-contact-grid">
                <div className="bk-contact-pill">
                  <MapPin size={14} className="bk-contact-ico" />
                  <span>Số 60 Quốc lộ 1A, xã Thường Tín, Hà Nội</span>
                </div>
                <div className="bk-contact-pill">
                  <Phone size={14} className="bk-contact-ico" />
                  <span>Hotline: 1800 6770 · 0986 301 916 · contact@ctech.edu.vn</span>
                </div>
              </div>

              <div className="bk-roadmap-slot">
                <AdmissionRoadmap />
              </div>

              <div className="bk-actions" {...stopFlipProps}>
                <Link
                  to="/dang-ky"
                  className="bk-btn-gold"
                  onClick={() =>
                    trackFlipbookEvent({
                      school: 'ctech',
                      eventType: 'cta_click',
                      pageNum: TOTAL_PAGES,
                      targetLabel: 'Đăng ký tuyển sinh (CTECH)',
                    })
                  }
                >
                  <span>ĐĂNG KÝ TUYỂN SINH</span>
                  <ArrowRight size={15} />
                </Link>
                <button type="button" className="bk-btn-ghost" onClick={copyConsultText}>
                  <Copy size={14} /> Sao chép tin nhắn gửi Zalo
                </button>
              </div>
              {copiedMsg && <p className="copied-toast bk-toast">{copiedMsg}</p>}
              <div className="fb3d-page-foot light">
                <span>CTECH SALEKIT HANDBOOK</span>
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

      {isPresenting && (
        <div
          className={`fb3d-present-hud ${hudVisible ? '' : 'is-hidden'}`}
          onMouseEnter={() => setHudVisible(true)}
        >
          <button
            type="button"
            className="fb3d-hud-btn"
            onClick={prevSlide}
            disabled={!canGoPrev}
            title="Slide trước (←)"
          >
            <ChevronLeft size={16} />
          </button>
          <span className="fb3d-hud-counter">{displayPageLabel}</span>
          <button
            type="button"
            className="fb3d-hud-btn"
            onClick={nextSlide}
            disabled={!canGoNext}
            title="Slide sau (→ / Space)"
          >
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

          <button
            type="button"
            className="fb3d-hud-btn"
            onClick={() => setShowTocDrawer((v) => !v)}
            title="Mục lục"
          >
            <List size={14} />
            <span>Mục lục</span>
          </button>

          <span className="fb3d-hud-sep" />

          <button
            type="button"
            className="fb3d-hud-btn danger"
            onClick={exitPresentation}
            title="Thoát trình chiếu (Esc)"
          >
            <X size={14} />
            <span>Thoát</span>
          </button>
        </div>
      )}

      {/* Heyzine-style Bottom Control Bar */}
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
    </div>
  );
};
