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
  Calendar,
  Layers,
  Gauge,
  Briefcase,
  CheckCircle2,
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
} from 'lucide-react';
import {
  preloadFlipSounds,
  playBookOpenSound,
  playPageFlipSound,
} from '../utils/flipSound';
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
} from '../components/FlipbookEnhancements';
import { REAL_IMAGES } from '../data/ecosystemData';
import {
  BOOK_LOGOS,
  BOOK_MAJORS,
  type BookMajorSpread,
  MAJOR_INTERACTIVE_EXTRAS,
  DOMESTIC_PARTNER_GROUPS,
  INTL_PARTNER_GROUPS,
  PDF_GALLERY_PHOTOS,
  PDF_PORTRAIT_AVATARS,
  TEXT_PARTNERS_CTECH,
} from '../data/flipbookData';

const CTECH_MAJORS = BOOK_MAJORS.filter((m) => m.school === 'CTECH');
const TOTAL_PAGES = 16 + CTECH_MAJORS.length + 14; // 16 intro (incl. greeting) + 34 CTECH majors + 14 closing = 64 pages

const TOC_ITEMS = [
  { pageNum: '01', pageIdx: 0, label: 'Bìa & Tổng quan CTECH' },
  { pageNum: '03', pageIdx: 2, label: 'Lời nói đầu & Tâm thư Hiệu trưởng (TS. Lê Kim Dung)' },
  { pageNum: '06', pageIdx: 5, label: 'Lịch sử Hình thành (2008 · 2019) & Sứ mệnh – Tầm nhìn' },
  { pageNum: '08', pageIdx: 7, label: 'Mô hình Trường Thực nghiệm Đạt chuẩn 5C' },
  { pageNum: '09', pageIdx: 8, label: 'Lộ trình Đào tạo Toàn diện (Roadmap)' },
  { pageNum: '10', pageIdx: 9, label: 'Cơ sở vật chất 22.000m² & Trải nghiệm VR Tour 360°' },
  { pageNum: '12', pageIdx: 11, label: 'Mạng lưới 500+ Đối tác Trong nước & Quốc tế (2 Trang)' },
  { pageNum: '15', pageIdx: 14, label: 'Sơ đồ Tư duy 7 Khoa · Chào mừng 34 Chuyên ngành' },
  { pageNum: '17', pageIdx: 16, label: 'Chi tiết 34 Chuyên ngành (Mỗi ngành 1 mặt riêng)' },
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

function getMajorHeroIcon(id: string) {
  if (id.includes('thi-t-k-d-hoa')) return Palette;
  if (id.includes('cong-ngh-thong-tin') || id.includes('l-p-trinh')) return Code2;
  if (id.includes('o-to')) return Car;
  if (id.includes('vi-mach')) return Cpu;
  if (id.includes('co-di-n-t') || id.includes('cnc') || id.includes('co-khi')) return Cog;
  if (id.includes('di-n') || id.includes('di-u-khi-n')) return Zap;
  if (id.includes('quan-tri-kinh-doanh')) return TrendingUp;
  if (id.includes('marketing') || id.includes('quan-h-cong-chung')) return Megaphone;
  if (id.includes('logistics')) return Truck;
  if (id.includes('truy-n-thong')) return Camera;
  if (id.includes('du-lich')) return MapIcon;
  if (id.includes('mon-an')) return UtensilsCrossed;
  if (id.includes('y-si')) return Stethoscope;
  if (id.includes('di-u-du-ng') || id.includes('cao-tu-i')) return HeartPulse;
  if (id.includes('s-c-dep')) return Sparkles;
  if (id.includes('hoa-hoc')) return FlaskConical;
  if (id.includes('nong-nghi-p')) return Sprout;
  if (id.includes('ki-n-truc')) return Compass;
  if (id.includes('xay-d-ng')) return HardHat;
  if (id.includes('ti-ng-')) return Languages;
  return Globe;
}

function getKnowledgeIcon(id: string, kIdx: number) {
  if (id.includes('thi-t-k-d-hoa')) return [PenTool, Palette, Film][kIdx % 3];
  if (id.includes('cong-ngh-thong-tin') || id.includes('l-p-trinh'))
    return [Code2, Database, Smartphone][kIdx % 3];
  if (id.includes('o-to')) return [Wrench, Cpu, Car][kIdx % 3];
  if (id.includes('vi-mach') || id.includes('di-n') || id.includes('di-u-khi-n'))
    return [CircuitBoard, Zap, Cpu][kIdx % 3];
  if (id.includes('co-khi') || id.includes('cnc')) return [Cog, Wrench, Gauge][kIdx % 3];
  if (id.includes('kinh-doanh') || id.includes('marketing'))
    return [TrendingUp, Megaphone, Briefcase][kIdx % 3];
  if (id.includes('logistics')) return [Truck, Layers, Globe][kIdx % 3];
  if (id.includes('truy-n-thong') || id.includes('quan-h')) return [Camera, Megaphone, Sparkles][kIdx % 3];
  if (id.includes('du-lich')) return [MapIcon, Globe, Compass][kIdx % 3];
  if (id.includes('mon-an')) return [UtensilsCrossed, Sparkles, CheckCircle2][kIdx % 3];
  if (id.includes('di-u-du-ng') || id.includes('y-si') || id.includes('cao-tu-i'))
    return [Stethoscope, HeartPulse, CheckCircle2][kIdx % 3];
  if (id.includes('s-c-dep')) return [Sparkles, HeartPulse, Palette][kIdx % 3];
  if (id.includes('hoa-hoc')) return [FlaskConical, Layers, CheckCircle2][kIdx % 3];
  if (id.includes('nong-nghi-p')) return [Sprout, Cpu, Layers][kIdx % 3];
  if (id.includes('ki-n-truc') || id.includes('xay-d-ng'))
    return [Compass, HardHat, Building2][kIdx % 3];
  if (id.includes('ti-ng-')) return [Languages, Globe, BookOpen][kIdx % 3];
  return [Layers, Cpu, CheckCircle2][kIdx % 3];
}

function formatPracticePct(major: BookMajorSpread): string {
  const total = Number(String(major.totalHours || '').replace(/[^\d]/g, ''));
  const prac = Number(String(major.practiceHours || '').replace(/[^\d]/g, ''));
  if (total > 0 && prac > 0) {
    const pct = ((prac / total) * 100).toFixed(1).replace('.', ',').replace(',0', '');
    return `≈ ${pct}%`;
  }
  return `≈ ${major.practicePct ?? 70}%`;
}

function truncateClean(text: string, maxLen: number): string {
  const clean = text.trim();
  if (clean.length <= maxLen) return clean;
  const cut = clean.slice(0, maxLen);
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > maxLen * 0.5 ? cut.slice(0, lastSpace) : cut).replace(/[,;:\-]+$/, '')}…`;
}

export const SalekitFlipbook: React.FC = () => {
  const { isFullscreen } = useAppMode();
  const sourceRef = useRef<HTMLDivElement | null>(null);
  const hostRef = useRef<HTMLDivElement | null>(null);
  const vrAnchorRef = useRef<HTMLDivElement | null>(null);
  const pfRef = useRef<PageFlip | null>(null);

  const [showIntro, setShowIntro] = useState<boolean>(true);
  const [vrReady, setVrReady] = useState<boolean>(false);
  const [vrRect, setVrRect] = useState<{ top: number; left: number; width: number; height: number } | null>(null);
  const [currentPage, setCurrentPage] = useState<number>(0);
  const [showTocDrawer, setShowTocDrawer] = useState<boolean>(false);
  const [tocFacultyFilter, setTocFacultyFilter] = useState<string>(`Tất cả (${CTECH_MAJORS.length})`);
  const [zoomed, setZoomed] = useState<boolean>(false);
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

  const isVrPageVisible = !showIntro && !showTocDrawer && !isBookMoving && (currentPage === 10 || currentPage === 11);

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
  }, [isVrPageVisible, zoomed, isFullscreen]);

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

    const pf = new PageFlip(pfBlock, {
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
    });

    pf.loadFromHTML(leafNodes);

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
      if (soundEnabledRef.current && Date.now() - lastSoundFlipRef.current > 140) {
        lastSoundFlipRef.current = Date.now();
        playPageFlipSound();
      }
    });

    pf.on('changeState', (e) => {
      const stateStr = String(e.data);
      setIsBookMoving(stateStr === 'flipping' || stateStr === 'user_fold');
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
  }, []);

  const triggerFlipPrev = useCallback((pf: PageFlip) => {
    // StPageFlip.flipPrev() hardcodes x: 10 / y: height-2 without rect offset,
    // failing isPointOnCorners() when the book is centered on screen.
    const internal = pf as unknown as {
      getBoundsRect(): { left: number; top: number; height: number };
      getFlipController(): { flip(pos: { x: number; y: number }): void };
    };
    const rect = internal.getBoundsRect();
    internal.getFlipController().flip({ x: rect.left + 10, y: rect.top + rect.height - 2 });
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
  const displayPageLabel =
    isPresenting && slideMode === 'single' && activeSlidePageNum !== null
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
        </div>
      </header>

      {/* Quick TOC Drawer */}
      {showTocDrawer && (
        <div className="fb3d-toc-drawer">
          <div className="fb3d-toc-drawer-head">
            <strong>Mục lục nhanh ({TOTAL_PAGES} trang)</strong>
            <button type="button" onClick={() => setShowTocDrawer(false)}>Đóng</button>
          </div>
          <div className="fb3d-toc-grid">
            {TOC_ITEMS.map((item) => (
              <button
                key={item.pageNum}
                type="button"
                className={`fb3d-toc-jump ${Math.abs(currentPage - item.pageIdx) <= 1 ? 'active' : ''}`}
                onClick={() => flipTo(item.pageIdx)}
              >
                <span className="num">{item.pageNum}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </div>
          <div className="fb3d-toc-majors">
            <span className="label">Nhảy thẳng tới từng chuyên ngành (1 trang/ngành · 7 Khoa CTECH):</span>
            <div className="fb3d-toc-filter-tabs">
              {TOC_FACULTY_FILTERS.map((f) => (
                <button
                  key={f}
                  type="button"
                  className={tocFacultyFilter === f ? 'active' : ''}
                  onClick={() => setTocFacultyFilter(f)}
                >
                  {f}
                </button>
              ))}
            </div>
            <div className="fb3d-major-chips">
              {CTECH_MAJORS.map((m, idx) => {
                if (tocFacultyFilter.startsWith('Khoa ') && !m.faculty.startsWith(tocFacultyFilter)) return null;
                const pIdx = 16 + idx;
                return (
                  <button
                    key={m.id}
                    type="button"
                    className={currentPage === pIdx ? 'active' : ''}
                    onClick={() => flipTo(pIdx)}
                  >
                    {m.name}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* StPageFlip Stage */}
      <main className="fb3d-stage">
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
          className={`fb3d-stf-outer ${zoomed && !isPresenting ? 'is-zoomed' : ''} ${
            isPresenting && slideMode === 'single' ? `slide-single focus-${singleSide}` : ''
          }`}
        >
          <div ref={hostRef} className="fb3d-stf-host" />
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
                <div className="fb3d-cover-hint">Kéo góc trang hoặc bấm mũi tên để lật sách →</div>
              </div>
              <div className="fb3d-page-foot light" style={{ position: 'relative', zIndex: 2 }}>
                <span>CTECH OFFICIAL HANDBOOK</span>
                <span>TRANG 01 / {TOTAL_PAGES}</span>
              </div>
            </div>

            {/* PAGE 2: OVERVIEW STATS */}
            <div className="fb-leaf-node fb3d-page">
              <span className="fb3d-eyebrow">GIỚI THIỆU TỔNG QUAN CTECH</span>
              <h2>Ngôi trường Thực hành Chuẩn Quốc tế</h2>
              <p className="fb3d-lead">
                Tại CTECH, người học được trực tiếp cầm tay chỉ việc tại xưởng thực hành 70% thời lượng, tiếp xúc doanh nghiệp sớm và đảm bảo đầu ra nghề nghiệp vững vàng sau tốt nghiệp.
              </p>
              <div className="fb3d-highlight-cards">
                <div className="fb3d-mini-stat">
                  <strong>100%</strong>
                  <span>Sinh viên ra trường có việc làm</span>
                </div>
                <div className="fb3d-mini-stat">
                  <strong>500+</strong>
                  <span>Doanh nghiệp đối tác trong &amp; ngoài nước</span>
                </div>
                <div className="fb3d-mini-stat">
                  <strong>22.000 m²</strong>
                  <span>Campus 5 tòa nhà &amp; xưởng thực hành</span>
                </div>
              </div>
              <div className="fb3d-photo-box">
                <SafeImage src={REAL_IMAGES.campusOverview} alt="Toàn cảnh khuôn viên CTECH" />
              </div>
              <div className="fb3d-page-foot">
                <span>TỔNG QUAN CTECH</span>
                <span>TRANG 02 / {TOTAL_PAGES}</span>
              </div>
            </div>

            {/* PAGE 3: FOREWORD / LỜI NÓI ĐẦU */}
            <div className="fb-leaf-node fb3d-page fb3d-foreword-page">
              <div className="fb3d-foreword-bar">
                <span className="bar-fill" />
                <span className="bar-badge">03</span>
              </div>
              <h2 className="fb3d-foreword-title">LỜI NÓI ĐẦU</h2>
              <div className="fb3d-foreword-body">
                <p><strong>Thưa các Quý phụ huynh, các em Học sinh – Sinh viên thân mến,</strong></p>
                <p>
                  Các em đang đứng trước một trong những quyết định quan trọng nhất trong cuộc đời: <strong>Lựa chọn ngôi trường sẽ định hình tương lai của mình.</strong> Nếu các em có khát vọng trở thành một người lao động lành nghề, một chuyên gia trong các lĩnh vực kỹ thuật – công nghệ phục vụ công cuộc công nghiệp hóa hiện đại hóa đất nước thì Trường Cao đẳng Kỹ thuật Công nghệ Bách Khoa chính là nơi dành cho các em!
                </p>
                <p>
                  Trong bối cảnh nền kinh tế tri thức và công nghiệp 4.0 đang phát triển mạnh mẽ, yêu cầu về nguồn nhân lực kỹ thuật – công nghệ chất lượng cao ngày càng trở nên cấp thiết. CTECH hướng đến mục tiêu đào tạo toàn diện về kiến thức chuyên môn, kỹ năng nghề nghiệp và năng lực hội nhập quốc tế.
                </p>
              </div>
              <div className="fb3d-foreword-why">
                <h3>Tại sao nên chọn CTECH?</h3>
                <ul>
                  <li><strong>Chất lượng giảng dạy:</strong> Đội ngũ giảng viên tại CTECH không chỉ giỏi chuyên môn mà còn đến từ các doanh nghiệp lớn, mang lại kinh nghiệm thực tế quý báu cho sinh viên.</li>
                  <li><strong>Cơ sở vật chất hiện đại:</strong> Đầu tư mạnh mẽ hệ thống phòng học, phòng thí nghiệm và xưởng thực hành đạt tiêu chuẩn quốc tế.</li>
                  <li><strong>Chương trình đào tạo thực tiễn:</strong> Tiếp cận dự án thực tế ngay trong quá trình học, thực hành 70% thời lượng.</li>
                  <li><strong>Cộng đồng doanh nghiệp hợp tác &amp; Hội nhập quốc tế:</strong> Mạng lưới 500+ đối tác trong và ngoài nước đảm bảo cơ hội thực tập có lương và việc làm ngay sau tốt nghiệp.</li>
                </ul>
              </div>
              <div className="fb3d-page-foot">
                <span>LỜI NÓI ĐẦU</span>
                <span>TRANG 03 / {TOTAL_PAGES}</span>
              </div>
            </div>

            {/* PAGE 4: PRINCIPAL MESSAGE - TS. LÊ KIM DUNG */}
            <div className="fb-leaf-node fb3d-page fb3d-principal-page">
              <div className="fb3d-foreword-bar">
                <span className="bar-fill" />
                <span className="bar-badge">04</span>
              </div>
              <div className="fb3d-principal-top">
                <div className="fb3d-principal-text">
                  <span className="fb3d-eyebrow">TÂM THƯ HIỆU TRƯỞNG</span>
                  <h3>TS. Lê Kim Dung</h3>
                  <div className="p-divider" />
                  <p>
                    Học tập tại CTECH không chỉ là trang bị kiến thức mà còn là hành trình chinh phục tương lai. Chúng tôi cam kết mang đến cho sinh viên một môi trường học tập hiện đại, giàu trải nghiệm, giúp các bạn tự tin bước vào thị trường lao động toàn cầu.
                  </p>
                  <p className="p-welcome">
                    Chúng tôi chào đón các em tại CTECH!
                  </p>
                </div>
                <div className="fb3d-principal-photo-wrap">
                  <div className="p-photo-accent" />
                  <SafeImage src="/brochure/principal_le_kim_dung.jpg" alt="TS. Lê Kim Dung - Hiệu trưởng Trường CTECH" />
                </div>
              </div>
              <div className="fb3d-principal-quote-banner">
                <span className="q-icon">“</span>
                <div className="q-body">
                  <strong>Nâng tầm tri thức<br />Kiến tạo tương lai</strong>
                  <small>— TS. Lê Kim Dung · Hiệu trưởng Trường Cao đẳng Kỹ thuật – Công nghệ Bách Khoa (CTECH)</small>
                </div>
              </div>
              <div className="fb3d-page-foot">
                <span>THÔNG ĐIỆP HIỆU TRƯỞNG</span>
                <span>TRANG 04 / {TOTAL_PAGES}</span>
              </div>
            </div>

            {/* PAGE 5: HEYZINE-STYLE TOC (BRAND GREEN + GOLD ACCENT) */}
            <div className="fb-leaf-node fb3d-page fb3d-toc-page">
              <div className="fb3d-toc-inner">
                <div className="fb3d-toc-left-col" {...stopFlipProps}>
                  <span className="fb3d-eyebrow">MỤC LỤC</span>
                  {TOC_ITEMS.slice(0, 9).map((it) => (
                    <button key={it.pageNum} type="button" className="toc-num-btn" onClick={() => flipTo(it.pageIdx)}>
                      {it.pageNum}
                    </button>
                  ))}
                </div>
                <div className="fb3d-toc-right-col" {...stopFlipProps}>
                  {TOC_ITEMS.slice(0, 9).map((it) => (
                    <button key={it.pageNum} type="button" className="toc-label-btn" onClick={() => flipTo(it.pageIdx)}>
                      {it.label}
                    </button>
                  ))}
                  <div className="fb3d-toc-extra">
                    <button type="button" onClick={() => flipTo(TOTAL_PAGES - 14)}>
                      {TOTAL_PAGES - 13} · Sự kiện – Lễ hội &amp; Hoạt động Sinh viên CTECH
                    </button>
                    <button type="button" onClick={() => flipTo(TOTAL_PAGES - 2)}>
                      {TOTAL_PAGES - 1} · CTECH Cam kết &amp; Roadmap Nhập học
                    </button>
                  </div>
                </div>
              </div>
              <div className="fb3d-page-foot">
                <span>BẤM VÀO MỤC ĐỂ LẬT TRANG</span>
                <span>TRANG 05 / {TOTAL_PAGES}</span>
              </div>
            </div>

            {/* PAGE 4: LỊCH SỬ HÌNH THÀNH (CTECH 2008 · 2019) */}
            <div className="fb-leaf-node fb3d-page">
              <span className="fb3d-eyebrow">NỀN TẢNG VỮNG CHẮC TỪ 2008</span>
              <h2>Lịch sử Hình thành</h2>
              <p className="fb3d-history-intro">
                Được thành lập bởi các giáo sư và tiến sĩ của Đại học Bách Khoa Hà Nội, trường CTECH là cơ sở giáo dục nghề nghiệp uy tín, hướng đến mục tiêu trang bị toàn diện cho sinh viên về kiến thức chuyên môn, kỹ năng nghề nghiệp và hiểu biết xã hội, giúp họ tự tin hòa nhập thị trường lao động trong nước và quốc tế.
              </p>
              <div className="fb3d-history-grid">
                <div className="fb3d-history-timeline">
                  <div className="fb3d-history-milestone">
                    <span className="year-pill">2008</span>
                    <p>Ngày <strong>01/10/2008</strong> chính thức thành lập Trường Cao đẳng Kỹ thuật – Công nghệ Bách Khoa (CTECH).</p>
                  </div>
                  <div className="fb3d-history-milestone">
                    <span className="year-pill">2019</span>
                    <p>Trường CTECH chính thức trở thành thành viên của <strong>Hải Phong Group</strong> – đơn vị hoạt động trong các lĩnh vực:</p>
                    <ul>
                      <li>Phái cử &amp; cung ứng nhân lực</li>
                      <li>Giáo dục &amp; đào tạo</li>
                      <li>Phân phối &amp; bảo dưỡng ô tô</li>
                      <li>Tư vấn đầu tư &amp; phát triển dự án</li>
                    </ul>
                  </div>
                </div>
                <div className="fb3d-history-photo">
                  <div className="fb3d-history-accent" />
                  <SafeImage src="/brochure/p08_1.jpg" alt="Tòa nhà Trường Cao đẳng Kỹ thuật - Công nghệ Bách Khoa (CTECH)" />
                </div>
              </div>
              <div className="fb3d-page-foot">
                <span>LỊCH SỬ HÌNH THÀNH</span>
                <span>TRANG 06 / {TOTAL_PAGES}</span>
              </div>
            </div>

            {/* PAGE 7: SỨ MỆNH & TẦM NHÌN */}
            <div className="fb-leaf-node fb3d-page">
              <span className="fb3d-eyebrow">ĐỊNH HƯỚNG PHÁT TRIỂN</span>
              <h2>Sứ mệnh &amp; Tầm nhìn</h2>
              <div className="fb3d-mission-box">
                <h3>SỨ MỆNH</h3>
                <p>Đào tạo nguồn nhân lực chất lượng cao, góp phần nâng tầm giá trị con người Việt Nam.</p>
              </div>
              <div className="fb3d-vision-card">
                <div className="fb3d-vision-left">
                  <h3>TẦM NHÌN</h3>
                  <p>
                    CTECH hướng tới mục tiêu trở thành cơ sở đào tạo nguồn nhân lực hàng đầu trong lĩnh vực kỹ thuật và công nghệ, đồng thời hợp tác với doanh nghiệp để thúc đẩy hoạt động kinh doanh quốc tế và nâng cao giá trị của nguồn nhân lực Việt Nam.
                  </p>
                </div>
                <div className="fb3d-vision-quote">
                  <span className="q-mark">“</span>
                  <strong>Từ nền tảng vững chắc đến tầm nhìn toàn cầu</strong>
                </div>
              </div>
              <div className="fb3d-org-aerial">
                <div className="fb3d-org-mini">
                  <strong>Cơ cấu Tổ chức Chính quy</strong>
                  <ul>
                    <li><strong>Ban Quản trị &amp; Ban Giám hiệu:</strong> Định hướng chiến lược &amp; điều hành trực tiếp.</li>
                    <li><strong>Hội đồng Khoa học &amp; Đào tạo:</strong> Chuẩn hóa giáo trình gắn thực tiễn doanh nghiệp.</li>
                    <li><strong>7 Phòng / Ban Chuyên môn:</strong> Tuyển sinh, Đào tạo, Công tác Sinh viên, Hợp tác Quốc tế.</li>
                    <li><strong>7 Khoa Đào tạo Trực thuộc:</strong> Quản lý 34 chuyên ngành thực chiến 70%.</li>
                  </ul>
                </div>
                <div className="fb3d-aerial-thumb">
                  <SafeImage src="/brochure/ctech_official/p11_01.jpg" alt="Toàn cảnh Campus CTECH từ trên cao" />
                </div>
              </div>
              <div className="fb3d-page-foot">
                <span>SỨ MỆNH · TẦM NHÌN</span>
                <span>TRANG 07 / {TOTAL_PAGES}</span>
              </div>
            </div>

            {/* PAGE 8: MÔ HÌNH TRƯỜNG THỰC NGHIỆM ĐẠT CHUẨN 5C (ZIG-ZAG BROCHURE LAYOUT) */}
            <div className="fb-leaf-node fb3d-page">
              <div className="fb3d-5c-banner-head">
                <div className="left">
                  <span className="fb3d-eyebrow" style={{ marginBottom: '2px' }}>MÔ HÌNH TRƯỜNG THỰC NGHIỆM</span>
                  <h2>ĐẠT CHUẨN</h2>
                </div>
                <span className="fb3d-5c-gold-num">5C</span>
              </div>
              <div className="fb3d-5c-zigzag">
                <div className="fb3d-5c-row">
                  <div className="fb3d-5c-img"><SafeImage src="/brochure/ctech_official/p15_01.jpg" alt="Cơ sở vật chất hiện đại CTECH" /></div>
                  <div className="fb3d-5c-card">
                    <h4><span className="gold-c">C</span>ơ sở vật chất hiện đại</h4>
                    <ul>
                      <li>Tiêu chuẩn quốc tế.</li>
                      <li>Trang thiết bị tối tân phục vụ học tập – nghiên cứu.</li>
                    </ul>
                  </div>
                </div>

                <div className="fb3d-5c-row reverse">
                  <div className="fb3d-5c-card">
                    <h4><span className="gold-c">C</span>hương trình giảng dạy linh hoạt – thực tiễn</h4>
                    <ul>
                      <li>70% thực hành, thực tập tối thiểu 6 tháng.</li>
                      <li>Tham gia dự án thực tế ngay trong quá trình học.</li>
                    </ul>
                  </div>
                  <div className="fb3d-5c-img"><SafeImage src="/brochure/ctech_official/p15_02.jpg" alt="Thực hành tại CTECH" /></div>
                </div>

                <div className="fb3d-5c-row">
                  <div className="fb3d-5c-img"><SafeImage src="/brochure/p08_0.jpg" alt="Giảng viên chuyên gia CTECH" /></div>
                  <div className="fb3d-5c-card">
                    <h4><span className="gold-c">C</span>hất lượng giảng viên cao, đến từ Doanh nghiệp lớn</h4>
                    <ul>
                      <li>Đội ngũ giảng viên giỏi chuyên môn, tâm huyết giảng dạy.</li>
                      <li>Đến từ các doanh nghiệp lớn, mang lại kinh nghiệm thực tế quý báu cho sinh viên.</li>
                    </ul>
                  </div>
                </div>

                <div className="fb3d-5c-row reverse">
                  <div className="fb3d-5c-card">
                    <h4><span className="gold-c">C</span>am kết phát triển toàn diện</h4>
                    <ul>
                      <li>Kiến thức, Kỹ năng, Ngoại ngữ, Văn hoá, Thể chất, Kỷ luật.</li>
                      <li>Đủ năng lực khởi nghiệp sau khi tốt nghiệp.</li>
                    </ul>
                  </div>
                  <div className="fb3d-5c-img"><SafeImage src="/brochure/ctech_official/p13_02.jpg" alt="Phát triển toàn diện sinh viên" /></div>
                </div>

                <div className="fb3d-5c-row">
                  <div className="fb3d-5c-img"><SafeImage src="/brochure/p34_0.jpg" alt="Hợp tác quốc tế CTECH" /></div>
                  <div className="fb3d-5c-card">
                    <h4><span className="gold-c">C</span>hú trọng Hợp tác quốc tế &amp; Liên kết Doanh nghiệp</h4>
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

            {/* PAGE 9: S-CURVE ROADMAP */}
            <div className="fb-leaf-node fb3d-page">
              <span className="fb3d-eyebrow">SƠ ĐỒ ROADMAP</span>
              <h2>Lộ trình Đào tạo Toàn diện</h2>
              <p className="fb3d-subnote">Bấm vào từng điểm chốt trên cung đường để xem chi tiết từng giai đoạn.</p>
              <RoadmapSCurve />
              <div className="fb3d-page-foot">
                <span>ROADMAP ĐÀO TẠO</span>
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
            <div className="fb-leaf-node fb3d-page fb3d-puzzle-page">
              <span className="fb3d-eyebrow">SƠ ĐỒ HỆ THỐNG ĐÀO TẠO CTECH</span>
              <h2>7 Khoa Đào tạo · 34 Chuyên ngành</h2>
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

            {/* PAGE 16: BROCHURE GREETINGS OPENER BEFORE 34 MAJORS */}
            <div className="fb-leaf-node fb3d-page fb3d-greeting-page">
              <div className="gr-hero-card">
                <div className="gr-hero-bg">
                  <SafeImage src="/brochure/ctech_official/p11_02.jpg" alt="Toàn cảnh 5 tòa nhà CTECH từ trên cao" />
                </div>
                <div className="gr-hero-overlay">
                  <img src="/brochure/ctech_logo_white.png" alt="CTECH Logo" className="gr-hero-logo" />
                  <span className="gr-hero-kicker">CHÀO MỪNG ĐẾN VỚI HỆ THỐNG ĐÀO TẠO CTECH</span>
                  <h2>7 Khoa Chuyên môn<br /><span>34 Chuyên ngành Thực chiến</span></h2>
                </div>
              </div>

              <div className="gr-quote-strip">
                <span className="gr-q-mark">“</span>
                <div>
                  <p>
                    Trường CTECH đào tạo đa ngành nghề, đa lĩnh vực với <strong>34 chuyên ngành</strong> thuộc <strong>07 khoa chuyên môn</strong> cùng phương châm <strong>Thực học – Thực hành – Thực nghiệp</strong> (70% thực hành tại xưởng &amp; phòng Lab 22.000m²), giúp bạn chọn đúng ngành phù hợp năng lực và <strong>100% sinh viên ra trường có việc làm</strong>.
                  </p>
                </div>
              </div>

              <div className="gr-photo-trio">
                <div className="gr-photo-card">
                  <SafeImage src="/brochure/ctech_official/p16_01.jpg" alt="Thực tập doanh nghiệp VinFast" />
                  <div className="gr-photo-cap">
                    <strong>Thực tập 500+ Đối tác FDI</strong>
                    <span>Nissan, VinFast, Toyota, Pegatron</span>
                  </div>
                </div>
                <div className="gr-photo-card">
                  <SafeImage src="/brochure/ctech_official/p16_03.jpg" alt="Thực hành phòng Lab & Bệnh viện" />
                  <div className="gr-photo-cap">
                    <strong>70% Thực hành Lab &amp; Xưởng</strong>
                    <span>Thiết bị chuẩn Nhật · Đức · Hàn</span>
                  </div>
                </div>
                <div className="gr-photo-card">
                  <SafeImage src="/brochure/ctech_official/p20_01.jpg" alt="Giao lưu văn hóa & việc làm quốc tế" />
                  <div className="gr-photo-cap">
                    <strong>Hội nhập &amp; Việc làm Toàn cầu</strong>
                    <span>Phái cử Nhật Bản, Đức, Hàn Quốc</span>
                  </div>
                </div>
              </div>

              <div className="gr-cta-bar" {...stopFlipProps}>
                <div className="gr-cta-info">
                  <strong>Sẵn sàng khám phá chi tiết từng chuyên ngành?</strong>
                  <span>Bấm để mở ngay trang ngành đầu tiên hoặc lật trang tiếp theo</span>
                </div>
                <button type="button" className="gr-start-btn" onClick={() => flipTo(16)}>
                  Khám phá 34 Ngành →
                </button>
              </div>

              <div className="fb3d-page-foot">
                <span>CHÀO MỪNG KHỐI CHUYÊN NGÀNH</span>
                <span>TRANG 16 / {TOTAL_PAGES}</span>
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
              const durationVal = major.durationShort || '3 năm';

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
              const jobBullets = splitAllBullets(jobText).slice(0, 4);
              const HeroIcon = getMajorHeroIcon(major.id);
              const practicePctText = formatPracticePct(major);
              const titleLenCls = major.name.length > 40 ? 'len-xl' : major.name.length > 26 ? 'len-lg' : '';

              return (
                <div key={major.id} className="fb-leaf-node fb3d-page vid-page-single mj-page">
                  <div className="mj-hero">
                    <div className="mj-hero-left">
                      <div className="mj-kicker-row">
                        <span className="mj-kicker">{stripFacultyPrefix(major.faculty)} · CTECH</span>
                      </div>
                      <h2 className={`mj-title ${titleLenCls}`}>{major.name}</h2>
                      <p className="mj-overview">{truncateClean(major.overview, 170)}</p>
                      <div className="mj-pills">
                        <span className="mj-pill-code">
                          {major.code ? `Mã ngành: ${major.code}` : 'CTECH · Thực hành'}
                        </span>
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
                      <div className={`mj-hero-badge ${idx % 2 === 1 ? 'gold' : ''}`}>
                        <HeroIcon size={20} strokeWidth={2.2} />
                      </div>
                    </div>
                  </div>

                  <div className="mj-body">
                    <div className="mj-kpi-bar">
                      <div className="mj-kpi-item">
                        <div className="mj-kpi-ico">
                          <Calendar size={18} strokeWidth={2.1} />
                        </div>
                        <div className="mj-kpi-txt">
                          <strong>{durationVal}</strong>
                          <span>Thời gian đào tạo</span>
                        </div>
                      </div>
                      <div className="mj-kpi-item">
                        <div className="mj-kpi-ico">
                          <Layers size={18} strokeWidth={2.1} />
                        </div>
                        <div className="mj-kpi-txt">
                          <strong>{major.totalHours || `${theoryPct}%`}</strong>
                          <span>{major.totalHours ? 'Tổng giờ đào tạo' : 'Lý thuyết nền tảng'}</span>
                        </div>
                      </div>
                      <div className="mj-kpi-item accent">
                        <div className="mj-kpi-ico">
                          <Gauge size={18} strokeWidth={2.1} />
                        </div>
                        <div className="mj-kpi-txt">
                          <strong>{major.practiceHours || `${practicePct}%`}</strong>
                          <span>
                            {major.practiceHours ? `Giờ thực hành (${practicePctText})` : 'Xưởng & Phòng Lab'}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="mj-sec">
                      <div className="mj-sec-title">
                        <span className="mj-slash">//</span>
                        <h3>Bạn sẽ được trang bị kỹ năng và kiến thức gì?</h3>
                      </div>
                      <div className="mj-learn-grid">
                        {mainKnowledgeItems.map((item, kIdx) => {
                          const { head, body } = splitItem(item);
                          const CardIcon = getKnowledgeIcon(major.id, kIdx);
                          return (
                            <div key={kIdx} className={`mj-learn-card tone-${kIdx}`}>
                              <div className="mj-learn-head">
                                <div className={`mj-learn-ico tone-${kIdx}`}>
                                  <CardIcon size={16} strokeWidth={2.2} />
                                </div>
                                <strong>{head || `Trọng tâm 0${kIdx + 1}`}</strong>
                              </div>
                              <p className="mj-learn-desc">{truncateClean(body, 155)}</p>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div className="mj-bottom">
                      <div className="mj-highlights">
                        <div className="mj-sec-title">
                          <span className="mj-slash">//</span>
                          <h3>Tại sao lại chọn {major.name}?</h3>
                        </div>
                        <ul className="mj-hl-list">
                          {whyItems.slice(0, 3).map((item, uIdx) => {
                            const { head, body } = splitItem(item);
                            const label = head ? truncateClean(head, 78) : truncateClean(body, 88);
                            return (
                              <li key={uIdx}>
                                <CheckCircle2 size={14} className="mj-hl-tick" />
                                <span>{label}</span>
                              </li>
                            );
                          })}
                        </ul>
                      </div>

                      <div className="mj-careers-card">
                        <div className="mj-careers-head">
                          <Briefcase size={14} className="mj-careers-ico" />
                          <span>Cơ hội nghề nghiệp</span>
                        </div>
                        <div className="mj-careers-body">
                          <div className="mj-careers-thumb">
                            <SafeImage src={getCareerPhoto(major, idx)} alt={`Thực hành ${major.name}`} />
                          </div>
                          {jobBullets.length > 1 ? (
                            <ul className="mj-careers-list">
                              {jobBullets.map((jb, ji) => (
                                <li key={ji}>{truncateClean(jb, 75)}</li>
                              ))}
                            </ul>
                          ) : (
                            <p className="mj-careers-fallback">{truncateClean(jobText, 185)}</p>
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

            {/* PAGE 53: BROCHURE - MÔI TRƯỜNG NĂNG ĐỘNG, SÁNG TẠO */}
            <div className="fb-leaf-node fb3d-page fb3d-fullposter-page">
              <div className="fb3d-fullposter-frame">
                <SafeImage src="/brochure/ctech_env_creative.jpg?v=7" alt="Môi trường năng động, sáng tạo tại CTECH" />
              </div>
              <div className="fb3d-page-foot">
                <span>MÔI TRƯỜNG NĂNG ĐỘNG, SÁNG TẠO</span>
                <span>TRANG {TOTAL_PAGES - 11} / {TOTAL_PAGES}</span>
              </div>
            </div>

            {/* PAGE 54: BROCHURE - CÙNG NHAU TOẢ SÁNG */}
            <div className="fb-leaf-node fb3d-page fb3d-fullposter-page">
              <div className="fb3d-fullposter-frame">
                <SafeImage src="/brochure/ctech_shine_together.jpg?v=7" alt="Cùng nhau toả sáng tại CTECH" />
              </div>
              <div className="fb3d-page-foot">
                <span>CÙNG NHAU TOẢ SÁNG</span>
                <span>TRANG {TOTAL_PAGES - 10} / {TOTAL_PAGES}</span>
              </div>
            </div>

            {/* PAGE 55: BROCHURE - THỰC HÀNH HÔM NAY */}
            <div className="fb-leaf-node fb3d-page fb3d-fullposter-page">
              <div className="fb3d-fullposter-frame">
                <SafeImage src="/brochure/ctech_practice_today.jpg?v=7" alt="Thực hành hôm nay tại CTECH" />
              </div>
              <div className="fb3d-page-foot">
                <span>THỰC HÀNH HÔM NAY</span>
                <span>TRANG {TOTAL_PAGES - 9} / {TOTAL_PAGES}</span>
              </div>
            </div>

            {/* PAGE 56: BROCHURE - THỰC CHIẾN TƯƠNG LAI */}
            <div className="fb-leaf-node fb3d-page fb3d-fullposter-page">
              <div className="fb3d-fullposter-frame">
                <SafeImage src="/brochure/ctech_combat_future.jpg?v=7" alt="Thực chiến tương lai cùng CTECH" />
              </div>
              <div className="fb3d-page-foot">
                <span>THỰC CHIẾN TƯƠNG LAI</span>
                <span>TRANG {TOTAL_PAGES - 8} / {TOTAL_PAGES}</span>
              </div>
            </div>

            {/* PAGE 57: BROCHURE - CHƯƠNG TRÌNH HỌC BỔNG ĐA DẠNG */}
            <div className="fb-leaf-node fb3d-page fb3d-fullposter-page">
              <div className="fb3d-fullposter-frame">
                <SafeImage src="/brochure/ctech_scholar_diversity.jpg?v=7" alt="Chương trình học bổng đa dạng tại CTECH" />
              </div>
              <div className="fb3d-page-foot">
                <span>CHƯƠNG TRÌNH HỌC BỔNG ĐA DẠNG</span>
                <span>TRANG {TOTAL_PAGES - 7} / {TOTAL_PAGES}</span>
              </div>
            </div>

            {/* PAGE 58: BROCHURE - HỢP TÁC QUỐC TẾ RỘNG MỞ */}
            <div className="fb-leaf-node fb3d-page fb3d-fullposter-page">
              <div className="fb3d-fullposter-frame">
                <SafeImage src="/brochure/ctech_intl_open.jpg?v=7" alt="Hợp tác quốc tế rộng mở tại CTECH" />
              </div>
              <div className="fb3d-page-foot">
                <span>HỢP TÁC QUỐC TẾ RỘNG MỞ</span>
                <span>TRANG {TOTAL_PAGES - 6} / {TOTAL_PAGES}</span>
              </div>
            </div>

            {/* PAGE 59: BROCHURE - KỸ NĂNG NGHỀ & HOẠT ĐỘNG CTECH */}
            <div className="fb-leaf-node fb3d-page fb3d-fullposter-page">
              <div className="fb3d-fullposter-frame">
                <SafeImage src="/brochure/ctech_skills_showcase.jpg?v=7" alt="Kỹ năng nghề và hoạt động sinh viên CTECH" />
              </div>
              <div className="fb3d-page-foot">
                <span>KỸ NĂNG NGHỀ &amp; HOẠT ĐỘNG CTECH</span>
                <span>TRANG {TOTAL_PAGES - 5} / {TOTAL_PAGES}</span>
              </div>
            </div>

            {/* PAGE 60: BROCHURE - THỰC HÀNH ĐA NGÀNH & VĂN HOÁ */}
            <div className="fb-leaf-node fb3d-page fb3d-fullposter-page">
              <div className="fb3d-fullposter-frame">
                <SafeImage src="/brochure/ctech_culture_skills.jpg?v=7" alt="Thực hành đa ngành và giao lưu văn hoá CTECH" />
              </div>
              <div className="fb3d-page-foot">
                <span>THỰC HÀNH ĐA NGÀNH &amp; VĂN HOÁ</span>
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
            <div className="fb-leaf-node fb3d-page">
              <span className="fb3d-eyebrow">HỌC BỔNG · XÉT TUYỂN · QUYỀN LỢI</span>
              <h2>Quỹ Học bổng 10 Tỷ đồng &amp; Cam kết</h2>
              <div className="fb3d-scholar-poster">
                <div className="sch-poster-card highlight">
                  <div className="sch-poster-head">
                    <Sparkles size={16} />
                    <strong>QUỸ HỌC BỔNG TRỊ GIÁ 10 TỶ ĐỒNG</strong>
                  </div>
                  <ul>
                    <li><strong>100 suất</strong> học bổng <strong>Nisso Kosan</strong> (tương đương 30–45 triệu đồng / 3 năm).</li>
                    <li><strong>200 suất</strong> học bổng từ <strong>TSUNAGU</strong>.</li>
                    <li>Quỹ học bổng của <strong>chính phủ Nhật Bản</strong> từ tập đoàn <strong>Terumo</strong>.</li>
                    <li>Quỹ học bổng <strong>500 triệu đồng</strong> từ <strong>Hải Phong Group &amp; Việt Hồng Mitsubishi</strong>.</li>
                    <li>Hàng trăm suất học bổng dành cho Sinh viên xuất sắc từ trường <strong>CTECH</strong> &amp; hỗ trợ 70% học phí Nhà nước (11 ngành đặc thù).</li>
                  </ul>
                </div>

                <div className="sch-poster-card admissions">
                  <div className="sch-poster-head">
                    <BookOpen size={15} />
                    <strong>Các hình thức xét tuyển bao gồm:</strong>
                  </div>
                  <div className="sch-admit-pills">
                    <span>✓ Theo học bạ</span>
                    <span>✓ Theo điểm thi tốt nghiệp THPT</span>
                  </div>
                </div>

                <div className="sch-poster-card">
                  <div className="sch-poster-head">
                    <Sparkles size={15} />
                    <strong>Cam kết 100% Sinh viên nhận được các quyền lợi:</strong>
                  </div>
                  <ul>
                    <li>Học tập và phát triển kiến thức, kỹ năng toàn diện.</li>
                    <li>Tối thiểu 6 tháng thực hành có thu nhập tại doanh nghiệp.</li>
                    <li>Được tư vấn giới thiệu việc làm ngay khi tốt nghiệp.</li>
                    <li>Cơ hội liên thông Đại học trong nước và Quốc tế.</li>
                    <li>Cơ hội tham gia các chương trình trải nghiệm Quốc tế.</li>
                    <li>Cơ hội nhận học bổng từ các tổ chức liên kết trong nước và quốc tế.</li>
                  </ul>
                </div>
              </div>
              <div className="fb3d-page-foot">
                <span>HỌC BỔNG &amp; CHÍNH SÁCH</span>
                <span>TRANG {TOTAL_PAGES - 2} / {TOTAL_PAGES}</span>
              </div>
            </div>

            {/* PAGE 55: CTECH CAM KẾT (7 COMMITMENTS) */}
            <div className="fb-leaf-node fb3d-page fb3d-commit-page">
              <div className="fb3d-commit-head">
                <span className="fb3d-eyebrow">CAM KẾT CHẤT LƯỢNG ĐÀO TẠO &amp; ĐẦU RA</span>
                <h2><span className="c-green">CTECH</span> <span className="c-dark">CAM KẾT?</span></h2>
              </div>
              <ol className="fb3d-commit-list">
                <li>
                  <span className="cm-num">1.</span>
                  <p>Nhà trường cam kết một môi trường giáo dục tiên tiến và nhân văn nhất nên các vấn đề liên quan tới khảo thí, cơ hội việc làm và đồng hành cùng các em được công khai và công bằng.</p>
                </li>
                <li>
                  <span className="cm-num">2.</span>
                  <p>Nhà trường cam kết <strong>100% sinh viên ra trường có việc làm</strong>, được kết nối phỏng vấn và tuyển dụng trực tiếp tại mạng lưới doanh nghiệp đối tác ngay sau khi tốt nghiệp.</p>
                </li>
                <li>
                  <span className="cm-num">3.</span>
                  <p>Cơ hội nghề nghiệp được Nhà trường kết nối trong suốt quá trình học tập của người học tại trường với <strong>trên 500 doanh nghiệp lớn</strong> đến từ các nước phát triển như Nhật, Đức, Mỹ, Úc, Hàn Quốc, Trung Quốc...</p>
                </li>
                <li>
                  <span className="cm-num">4.</span>
                  <p>Các dịch vụ kết nối hỗ trợ tài chính từ ngân sách, các quỹ học bổng giúp sinh viên yên tâm học tập và giảm áp lực tài chính cho gia đình.</p>
                </li>
                <li>
                  <span className="cm-num">5.</span>
                  <p>Trường CTECH chủ động tạo ra môi trường học tập an toàn, thân thiện, hỗ trợ sự phát triển toàn diện của người học.</p>
                </li>
                <li>
                  <span className="cm-num">6.</span>
                  <p>Cơ sở vật chất hiện đại được đầu tư mới nhất, nhập khẩu từ các nước tiên tiến như Nhật, Đức, Hàn Quốc, Mỹ đáp ứng nhu cầu thực hành và ứng dụng trong thực tế cao.</p>
                </li>
                <li>
                  <span className="cm-num">7.</span>
                  <p>Chất lượng giảng dạy và học tập với chương trình đào tạo được thiết kế phù hợp và liên tục cập nhật những kiến thức mới hợp xu hướng.</p>
                </li>
              </ol>
              <div className="fb3d-commit-cta" {...stopFlipProps}>
                <Link to="/dang-ky" className="btn-commit-gold">ĐĂNG KÝ TƯ VẤN</Link>
              </div>
              <div className="fb3d-page-foot">
                <span>7 CAM KẾT VÀNG CTECH</span>
                <span>TRANG {TOTAL_PAGES - 1} / {TOTAL_PAGES}</span>
              </div>
            </div>

            {/* PAGE 54: HARD BACK COVER */}
            <div className="fb-leaf-node fb3d-page fb3d-cover back">
              <div className="fb3d-back-emblem">
                <SafeImage src="/brochure/ctech_logo_white.png" alt="CTECH Official Logo" />
              </div>
              <span className="fb3d-cover-kicker">KẾT NỐI TƯ VẤN & THAM QUAN CAMPUS</span>
              <h2>Sẵn sàng đồng hành cùng Bạn &amp; Gia đình</h2>
              <div className="fb3d-contact-cards">
                <div><MapPin size={16} /> Số 60 Quốc lộ 1A, xã Thường Tín, Hà Nội</div>
                <div><Phone size={16} /> Hotline: 1800 6770 · 0986 301 916 · contact@ctech.edu.vn</div>
              </div>
              <div className="fb3d-back-steps-wrap">
                <AdmissionRoadmap />
              </div>
              <div className="fb3d-back-actions" {...stopFlipProps}>
                <Link to="/dang-ky" className="btn-gold">ĐĂNG KÝ TUYỂN SINH</Link>
                <button type="button" className="btn-ghost" onClick={copyConsultText}>
                  <Copy size={14} /> Sao chép tin nhắn gửi Zalo
                </button>
              </div>
              {copiedMsg && <p className="copied-toast">{copiedMsg}</p>}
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
