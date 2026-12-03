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
  ArrowRight,
  BookOpen,
  ExternalLink,
  Compass,
  Phone,
  MapPin,
  Mail,
  Copy,
  List,
  ZoomIn,
  ZoomOut,
  Volume2,
  VolumeX,
  Presentation,
  Crosshair,
  Columns2,
  Square,
  X,
  Users,
  Building2,
  Globe,
  GraduationCap,
  Car,
  TrendingUp,
  Clock,
  Check,
} from 'lucide-react';
import { preloadFlipSounds, playBookOpenSound, playPageFlipSound } from '../utils/flipSound';
import { useAppMode } from '../context/ModeContext';
import { SafeImage } from '../components/SafeImage';
import { CampusMapInteractive } from '../components/InteractiveBookWidgets';
import { EventsFestivalsPage } from '../components/FlipbookEnhancements';
import { DOMESTIC_PARTNER_GROUPS, INTL_PARTNER_GROUPS } from '../data/flipbookData';
import {
  THPT_INFO,
  THPT_SHARED_CAMPUS,
  THPT_PROGRAM,
  THPT_COMBOS,
  THPT_ADMISSION,
  THPT_SCHOLARSHIP,
  THPT_LIFE,
  THPT_COMMITMENTS,
  THPT_POSTERS,
  THPT_JOURNEY,
  THPT_CAMPUS,
  THPT_FAQ,
} from '../data/thptData';
import '../styles/thpt-flipbook.css';

/** Thứ tự trang. Thêm/bớt trang chỉ cần sửa danh sách này, số trang tự cập nhật. */
const PAGE_IDS: string[] = [
  'cover',
  'overview',
  'foreword',
  'principal',
  'toc',
  'ecosystem',
  'mission',
  'why',
  'model',
  'journey',
  'schedule',
  'campus-map',
  'vr',
  'labs',
  'partners-domestic',
  'partners-intl',
  'program-opener',
  'core-subjects',
  ...THPT_COMBOS.map((_, i) => `combo-${i}`),
  'languages',
  'stem',
  'career',
  'after12',
  'teachers',
  'care',
  'clubs',
  'events',
  'achievements',
  'testimonials',
  ...THPT_POSTERS.map((_, i) => `poster-${i}`),
  'scholarship',
  'admission',
  'documents',
  'tuition',
  'commitments',
  'faq',
  'back',
];
const TOTAL_PAGES = PAGE_IDS.length;
const pageIdx = (id: string) => PAGE_IDS.indexOf(id);
const pageNo = (id: string) => String(pageIdx(id) + 1).padStart(2, '0');
const VR_IDX = pageIdx('vr');

const TOC_ITEMS = [
  { id: 'cover', label: 'Bìa & Tổng quan THPT Hà Nội' },
  { id: 'foreword', label: 'Lời nói đầu & Thư Hiệu trưởng' },
  { id: 'ecosystem', label: 'Trong hệ sinh thái CTECH · Hải Phong Group' },
  { id: 'model', label: 'Mô hình THPT + Kỹ năng + Hướng nghiệp' },
  { id: 'campus-map', label: `Campus ${THPT_SHARED_CAMPUS.area} & VR Tour 360°` },
  { id: 'partners-domestic', label: `Mạng lưới ${THPT_SHARED_CAMPUS.partners} doanh nghiệp đối tác` },
  { id: 'program-opener', label: 'Chương trình học & 4 nhóm chương trình' },
  { id: 'career', label: 'Hướng nghiệp & Lộ trình sau lớp 12' },
  { id: 'teachers', label: 'Đội ngũ & Đời sống học sinh' },
  { id: 'scholarship', label: 'Học bổng · Tuyển sinh lớp 10 · Học phí' },
  { id: 'commitments', label: 'Cam kết với phụ huynh & Liên hệ' },
  { id: 'faq', label: 'Câu hỏi thường gặp' },
].map((it) => ({ ...it, pageIdx: pageIdx(it.id), pageNum: pageNo(it.id) }));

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

/* ------------------------------------------------------------------------ */
/* Khối hiển thị dùng chung                                                  */
/* ------------------------------------------------------------------------ */

const PendingNote: React.FC<{ code: string; label: string; hint?: string; dark?: boolean }> = ({
  code,
  label,
  hint,
  dark,
}) => (
  <div className={`th-pending ${dark ? 'on-dark' : ''}`}>
    <span className="th-pending-code">{code}</span>
    <div className="th-pending-body">
      <strong>{label}</strong>
      <span>{hint ? `[CHỜ BỔ SUNG] · ${hint}` : '[CHỜ BỔ SUNG]'}</span>
    </div>
  </div>
);

/** Hiện danh sách nếu đã có nội dung, ngược lại hiện khung chờ bổ sung */
const ItemsOrPending: React.FC<{
  items: string[] | null;
  code: string;
  label: string;
  hint?: string;
}> = ({ items, code, label, hint }) =>
  items && items.length > 0 ? (
    <div className="th-block">
      <h3 className="th-block-title">{label}</h3>
      <ul className="th-list">
        {items.map((it) => (
          <li key={it}>
            <Check size={12} strokeWidth={2.6} />
            <span>{it}</span>
          </li>
        ))}
      </ul>
    </div>
  ) : (
    <PendingNote code={code} label={label} hint={hint} />
  );

const PageHead: React.FC<{ eyebrow: string; id: string; title: string; accent?: string }> = ({
  eyebrow,
  id,
  title,
  accent,
}) => (
  <div className="mv2-head th-head">
    <div className="fw2-bar-row">
      <span className="fw2-eyebrow">{eyebrow}</span>
      <span className="fw2-num-badge">{pageNo(id)}</span>
    </div>
    <h2>
      {title} {accent ? <span>{accent}</span> : null}
    </h2>
  </div>
);

const PageFoot: React.FC<{ id: string; label: string; light?: boolean }> = ({ id, label, light }) => (
  <div className={`fb3d-page-foot ${light ? 'light' : ''}`}>
    <span>{label}</span>
    <span>
      TRANG {pageNo(id)} / {TOTAL_PAGES}
    </span>
  </div>
);

type SectionBlock = { code: string; label: string; hint?: string; items: string[] | null };

/** Trang chuẩn: tiêu đề + các khối nội dung (hoặc khung chờ) + dải ảnh campus minh họa */
const SectionPage: React.FC<{
  id: string;
  eyebrow: string;
  title: string;
  accent?: string;
  lead?: React.ReactNode;
  blocks: SectionBlock[];
  photos?: string[];
  footLabel: string;
}> = ({ id, eyebrow, title, accent, lead, blocks, photos, footLabel }) => (
  <div className="fb-leaf-node fb3d-page th-page">
    <PageHead eyebrow={eyebrow} id={id} title={title} accent={accent} />
    {lead ? <p className="th-lead">{lead}</p> : null}
    <div className="th-blocks">
      {blocks.map((b) => (
        <ItemsOrPending key={b.code + b.label} items={b.items} code={b.code} label={b.label} hint={b.hint} />
      ))}
    </div>
    {photos && photos.length > 0 ? (
      <div className={`th-photo-strip n${photos.length}`}>
        {photos.map((src) => (
          <div key={src} className="th-photo">
            <SafeImage src={src} alt="Ảnh minh họa campus" />
          </div>
        ))}
        <span className="th-photo-note">Ảnh minh họa campus · thay bằng ảnh THPT khi có</span>
      </div>
    ) : null}
    <PageFoot id={id} label={footLabel} />
  </div>
);

const ComboPage: React.FC<{ index: number }> = ({ index }) => {
  const combo = THPT_COMBOS[index];
  const id = `combo-${index}`;
  return (
    <div className="fb-leaf-node fb3d-page th-page th-combo-page">
      <div className="th-combo-hero">
        <SafeImage src={combo.photo} alt="Ảnh minh họa tổ hợp môn" />
        <div className="th-combo-hero-cap">
          <span className="th-combo-kicker">NHÓM CHƯƠNG TRÌNH · {String(index + 1).padStart(2, '0')}</span>
          <h2>{combo.name ?? `Chương trình ${index + 1} [CHỜ BỔ SUNG]`}</h2>
        </div>
      </div>
      <div className="th-blocks">
        <ItemsOrPending items={combo.subjects} code="B4" label="Nội dung trọng tâm" />
        {combo.suitableFor ? (
          <div className="th-block">
            <h3 className="th-block-title">Phù hợp với học sinh</h3>
            <p className="th-text">{combo.suitableFor}</p>
          </div>
        ) : (
          <PendingNote code="B4" label="Phù hợp với học sinh nào" hint="1–2 câu" />
        )}
        <ItemsOrPending items={combo.careerPaths} code="B4" label="Định hướng ngành nghề / đại học" hint="3–5 ngành" />
        <ItemsOrPending items={combo.activities} code="B4" label="Hoạt động thực hành / trải nghiệm tại CTECH" />
      </div>
      <PageFoot id={id} label="4 NHÓM CHƯƠNG TRÌNH" />
    </div>
  );
};

/* ------------------------------------------------------------------------ */

export const SalekitThptFlipbook: React.FC = () => {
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

  const [vrReady, setVrReady] = useState<boolean>(false);
  const [vrRect, setVrRect] = useState<{ top: number; left: number; width: number; height: number } | null>(null);
  const [currentPage, setCurrentPage] = useState<number>(0);
  const [showTocDrawer, setShowTocDrawer] = useState<boolean>(false);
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
    if (!isCompact) return;
    setShowSwipeHint(true);
    const t = setTimeout(() => setShowSwipeHint(false), 4200);
    return () => clearTimeout(t);
  }, [isCompact]);

  const isVrPageVisible =
    !showTocDrawer &&
    !isBookMoving &&
    (isCompact
      ? currentPage === vrPageIdxRef.current
      : Math.floor(currentPage / 2) === Math.floor(VR_IDX / 2));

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
      if (target?.closest('button, a, input, select, iframe, [role="button"], .ux-map-wrap, .fb3d-toc-inner')) {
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
    const msg = `Tôi muốn nhận tư vấn tuyển sinh lớp 10 tại ${THPT_INFO.name}.`;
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

  const info = THPT_INFO;
  const contact = info.contact;
  const contactLine = [contact.hotline && `Hotline: ${contact.hotline}`, contact.email].filter(Boolean).join(' · ');

  return (
    <div
      className={`fb3d-app-shell th-book ${isFullscreen || isPresenting ? 'is-fullscreen' : ''} ${isPresenting ? 'is-presenting' : ''} ${isPresenting && laserOn ? 'has-laser' : ''}`}
    >
      {isPresenting && laserOn && (
        <div
          className="fb3d-laser-dot"
          style={{ transform: `translate3d(${laserPos.x}px, ${laserPos.y}px, 0)` }}
          aria-hidden="true"
        />
      )}

      {/* VR Tour dùng chung campus CTECH, đặt nổi trên khung trang VR */}
      <div
        className={`fb3d-vr-overlay ${isVrPageVisible && vrRect ? 'is-visible' : ''}`}
        style={
          vrRect
            ? { top: vrRect.top, left: vrRect.left, width: vrRect.width, height: vrRect.height }
            : { top: -9999, left: -9999, width: 488, height: 495 }
        }
      >
        <iframe
          src={THPT_SHARED_CAMPUS.vrTourUrl}
          title="VR Tour 360 Campus"
          onLoad={() => setVrReady(true)}
          allowFullScreen
        />
      </div>

      <header className="fb3d-topbar">
        <div className="fb3d-topbar-left">
          <Link to="/" className="fb3d-icon-btn" title="Về trang tổng quan">
            <ArrowLeft size={16} />
            <span>Tổng quan</span>
          </Link>
          <div className="fb3d-brand-pill">
            <BookOpen size={15} />
            <span>Cẩm nang {info.shortName}</span>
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

      {showTocDrawer && (
        <>
          <div className="tq-backdrop" onClick={() => setShowTocDrawer(false)} aria-hidden="true" />
          <div className="fb3d-toc-drawer tq-drawer">
            <div className="tq-head">
              <SafeImage className="tq-logo th-tq-logo" src={info.logoWhite ?? info.logo} alt={`Logo ${info.shortName}`} />
              <div className="tq-head-text">
                <span>MỤC LỤC NHANH</span>
                <strong>
                  <b>{TOTAL_PAGES}</b> trang · <b>{THPT_COMBOS.length}</b> nhóm chương trình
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
                    key={item.id}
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
          </div>
        </>
      )}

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
            {/* ===== BÌA TRƯỚC ===== */}
            <div className="fb-leaf-node fb3d-page fb3d-cover front-hero th-cover">
              <div className="fb3d-cover-bg">
                <SafeImage src="/brochure/ctech_official/p11_01.jpg" alt="Toàn cảnh campus" />
              </div>
              <div className="fb3d-cover-content">
                <div className="th-cover-logo">
                  <SafeImage src={info.logoWhite ?? info.logo} alt={`Logo ${info.shortName}`} />
                </div>
                <span className="fb3d-cover-kicker">CẨM NANG TUYỂN SINH LỚP 10</span>
                <h1 className="th-cover-name">{info.officialName ?? info.name}</h1>
                {info.slogan ? (
                  <p className="th-cover-slogan">{info.slogan}</p>
                ) : (
                  <PendingNote code="A5" label="Khẩu hiệu (slogan) của trường" dark />
                )}
                <div className="fb3d-cover-stats-bar">
                  <div><strong>470</strong><span>Chỉ tiêu lớp 10 · tối đa 30/lớp</span></div>
                  <div><strong>{THPT_SHARED_CAMPUS.area}</strong><span>Campus dùng chung CTECH</span></div>
                  <div><strong>{THPT_SHARED_CAMPUS.partners}</strong><span>Doanh nghiệp đối tác</span></div>
                </div>
                <div className="fb3d-cover-hint">Kéo góc trang, vuốt hoặc bấm mũi tên để lật sách →</div>
              </div>
              <div className="fb3d-page-foot light" style={{ position: 'relative', zIndex: 2 }}>
                <span>{info.shortName.toUpperCase()} · CẨM NANG</span>
                <span>TRANG {pageNo('cover')} / {TOTAL_PAGES}</span>
              </div>
            </div>

            {/* ===== TỔNG QUAN ===== */}
            <div className="fb-leaf-node fb3d-page ov2-page">
              <div className="ov2-head">
                <div className="ov2-eyebrow-row">
                  <span className="ov2-eyebrow">GIỚI THIỆU TỔNG QUAN</span>
                </div>
                <h2>
                  Học THPT trong <span>Không gian Đại học</span>
                </h2>
                <p className="ov2-lead">
                  Học sinh {info.shortName} học tập ngay tại campus <strong>{THPT_SHARED_CAMPUS.area}</strong> của CTECH,
                  kết hợp <strong>văn hóa theo Chương trình GDPT 2018</strong> với kỹ năng, ngoại ngữ và{' '}
                  <strong>hướng nghiệp thực tế</strong> tại xưởng, phòng lab.
                </p>
              </div>

              <div className="ov2-kpi-grid">
                <div className="ov2-kpi-card is-featured">
                  <div className="ov2-kpi-top">
                    <span className="ov2-kpi-ico"><GraduationCap size={16} /></span>
                    <span className="ov2-kpi-tag">CHƯƠNG TRÌNH</span>
                  </div>
                  <strong>GDPT 2018</strong>
                  <span>Văn hóa + Kỹ năng + Hướng nghiệp</span>
                </div>
                <div className="ov2-kpi-card">
                  <div className="ov2-kpi-top">
                    <span className="ov2-kpi-ico"><Building2 size={16} /></span>
                    <span className="ov2-kpi-tag">CAMPUS</span>
                  </div>
                  <strong>{THPT_SHARED_CAMPUS.area}</strong>
                  <span>{THPT_SHARED_CAMPUS.buildings}, lab &amp; xưởng</span>
                </div>
                <div className="ov2-kpi-card">
                  <div className="ov2-kpi-top">
                    <span className="ov2-kpi-ico"><Globe size={16} /></span>
                    <span className="ov2-kpi-tag">HỆ SINH THÁI</span>
                  </div>
                  <strong>{THPT_SHARED_CAMPUS.partners}</strong>
                  <span>Doanh nghiệp đối tác của CTECH</span>
                </div>
              </div>

              <div className="th-blocks">
                {info.legal ? (
                  <p className="th-text">{info.legal}</p>
                ) : (
                  <PendingNote code="A2" label="Loại hình trường, quyết định thành lập, mã trường" />
                )}
                {info.firstIntake ? (
                  <p className="th-text">Khóa đầu tiên: {info.firstIntake}</p>
                ) : (
                  <PendingNote code="A3" label="Năm bắt đầu tuyển sinh / khóa đầu tiên" />
                )}
              </div>

              <div className="ov2-photo-card">
                <SafeImage src="/brochure/ctech_official/p11_02.jpg" alt="Toàn cảnh campus" />
                <div className="ov2-photo-cap">
                  <div className="ov2-photo-cap-bar" />
                  <div>
                    <strong>{contact.address}</strong>
                    <span>{THPT_SHARED_CAMPUS.buildings} · Phòng lab &amp; xưởng thực hành dùng chung</span>
                  </div>
                </div>
              </div>

              <PageFoot id="overview" label="TỔNG QUAN" />
            </div>

            {/* ===== LỜI NÓI ĐẦU ===== */}
            <div className="fb-leaf-node fb3d-page fw2-page">
              <div className="fw2-top">
                <div className="fw2-bar-row">
                  <span className="fw2-eyebrow">THƯ NGỎ TỪ BAN GIÁM HIỆU</span>
                  <span className="fw2-num-badge">{pageNo('foreword')}</span>
                </div>
                <h2 className="fw2-title">LỜI NÓI ĐẦU</h2>
                <div className="fw2-accent" />
                <div className="fw2-letter">
                  <p className="fw2-salutation">Thưa các Quý phụ huynh và các em học sinh thân mến,</p>
                  {info.foreword ? (
                    info.foreword.map((p) => <p key={p}>{p}</p>)
                  ) : (
                    <PendingNote code="A8" label="Lời nói đầu của cuốn cẩm nang" hint="80–150 chữ" />
                  )}
                  {info.foreword && info.draftNotice ? (
                    <p className="th-draft-note">{info.draftNotice}</p>
                  ) : null}
                </div>
              </div>
              <PageFoot id="foreword" label="LỜI NÓI ĐẦU" />
            </div>

            {/* ===== THƯ HIỆU TRƯỞNG ===== */}
            <div className="fb-leaf-node fb3d-page pr2-page">
              <div className="pr2-top">
                <div className="fw2-bar-row">
                  <span className="fw2-eyebrow">TÂM THƯ HIỆU TRƯỞNG</span>
                  <span className="fw2-num-badge">{pageNo('principal')}</span>
                </div>
                <div className="pr2-hero">
                  <div className="pr2-text">
                    <h3 className="pr2-name">{info.principal.name ?? 'Hiệu trưởng [CHỜ BỔ SUNG]'}</h3>
                    <span className="pr2-role">{info.principal.title ?? `Hiệu trưởng ${info.name}`}</span>
                    <div className="fw2-accent" />
                    {info.principalLetter ? (
                      info.principalLetter.map((p) => (
                        <p key={p} className="pr2-body">{p}</p>
                      ))
                    ) : (
                      <PendingNote code="A7" label="Thư Hiệu trưởng gửi học sinh & phụ huynh" hint="150–250 chữ" />
                    )}
                    {info.principalLetter && info.draftNotice ? (
                      <p className="th-draft-note">{info.draftNotice}</p>
                    ) : null}
                  </div>
                  <div className="pr2-portrait-wrap">
                    {info.principal.photo ? (
                      <SafeImage src={info.principal.photo} alt={info.principal.name ?? 'Hiệu trưởng'} />
                    ) : (
                      <div className="th-portrait-empty">
                        <Users size={34} />
                        <span>A6 · Ảnh chân dung Hiệu trưởng</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              <PageFoot id="principal" label="THÔNG ĐIỆP HIỆU TRƯỞNG" />
            </div>

            {/* ===== MỤC LỤC ===== */}
            <div className="fb-leaf-node fb3d-page tc2-page">
              <div className="tc2-head">
                <span className="tc2-kicker">CẨM NANG {info.shortName.toUpperCase()}</span>
                <h2 className="tc2-title">Mục lục</h2>
                <span className="tc2-rule" aria-hidden="true" />
              </div>

              <div className="fb3d-toc-inner tc2-list" {...stopFlipProps}>
                {TOC_ITEMS.slice(0, 9).map((it) => (
                  <button key={it.id} type="button" className="tc2-row" onClick={() => flipTo(it.pageIdx)}>
                    <span className="tc2-num">{it.pageNum}</span>
                    <span className="tc2-label">{it.label}</span>
                    <ChevronRight className="tc2-arrow" size={15} />
                  </button>
                ))}
                <div className="tc2-extra">
                  {TOC_ITEMS.slice(9).map((it) => (
                    <button key={it.id} type="button" className="tc2-chip" onClick={() => flipTo(it.pageIdx)}>
                      <span className="tc2-chip-num">{it.pageNum}</span>
                      <span>{it.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="tc2-logo th-tc2-logo">
                <span className="tc2-logo-line" aria-hidden="true" />
                <SafeImage src={info.logoWhite ?? info.logo} alt={`Logo ${info.shortName}`} />
                <span className="tc2-logo-line" aria-hidden="true" />
              </div>
              <PageFoot id="toc" label="BẤM VÀO MỤC ĐỂ LẬT TRANG" />
            </div>

            {/* ===== HỆ SINH THÁI CTECH · HẢI PHONG GROUP ===== */}
            <div className="fb-leaf-node fb3d-page hs2-page">
              <PageHead eyebrow="NỀN TẢNG HỆ SINH THÁI" id="ecosystem" title="Trong hệ sinh thái" accent="CTECH" />
              <p className="hs2-intro">
                {info.shortName} học tập trong cùng campus với Trường Cao đẳng Kỹ thuật – Công nghệ Bách Khoa (CTECH),
                thành viên của <strong>{THPT_SHARED_CAMPUS.group}</strong>, thừa hưởng cơ sở vật chất, phòng lab, xưởng
                thực hành và mạng lưới doanh nghiệp đối tác.
              </p>
              <div className="hs2-body">
                <ol className="hs2-timeline">
                  <li className="hs2-step hs2-step--green">
                    <div className="hs2-year-row">
                      <span className="hs2-node" aria-hidden="true" />
                      <span className="hs2-year">2008</span>
                      <span className="hs2-tag">CTECH</span>
                    </div>
                    <p>Ngày <strong>01/10/2008</strong> thành lập Trường Cao đẳng Kỹ thuật – Công nghệ Bách Khoa (CTECH).</p>
                  </li>
                  <li className="hs2-step hs2-step--gold">
                    <div className="hs2-year-row">
                      <span className="hs2-node" aria-hidden="true" />
                      <span className="hs2-year">2019</span>
                      <span className="hs2-tag">{THPT_SHARED_CAMPUS.group}</span>
                    </div>
                    <p>CTECH trở thành thành viên của <strong>{THPT_SHARED_CAMPUS.group}</strong>:</p>
                    <ul className="hs2-fields">
                      <li><Users size={13} /> Phái cử &amp; cung ứng nhân lực</li>
                      <li><BookOpen size={13} /> Giáo dục &amp; đào tạo</li>
                      <li><Car size={13} /> Phân phối &amp; bảo dưỡng ô tô</li>
                      <li><TrendingUp size={13} /> Tư vấn đầu tư &amp; phát triển dự án</li>
                    </ul>
                  </li>
                  <li className="hs2-step hs2-step--green">
                    <div className="hs2-year-row">
                      <span className="hs2-node" aria-hidden="true" />
                      <span className="hs2-year">{info.firstIntake ?? '20__'}</span>
                      <span className="hs2-tag">{info.shortName}</span>
                    </div>
                    {info.firstIntake ? (
                      <p>{info.shortName} tuyển sinh khóa đầu tiên.</p>
                    ) : (
                      <PendingNote code="A3" label="Mốc thành lập / khóa đầu tiên của THPT" />
                    )}
                  </li>
                </ol>
                <div className="hs2-photo">
                  <SafeImage src="/brochure/p08_1.jpg" alt="Tòa nhà campus" />
                </div>
              </div>
              <PageFoot id="ecosystem" label="HỆ SINH THÁI GIÁO DỤC" />
            </div>

            {/* ===== SỨ MỆNH · TẦM NHÌN ===== */}
            <SectionPage
              id="mission"
              eyebrow="ĐỊNH HƯỚNG PHÁT TRIỂN"
              title="Sứ mệnh"
              accent="& Tầm nhìn"
              blocks={[
                { code: 'B3', label: 'Sứ mệnh', items: THPT_PROGRAM.mission ? [THPT_PROGRAM.mission] : null },
                { code: 'B3', label: 'Tầm nhìn', items: THPT_PROGRAM.vision ? [THPT_PROGRAM.vision] : null },
                { code: 'B3', label: 'Giá trị cốt lõi', items: THPT_PROGRAM.coreValues },
              ]}
              photos={['/brochure/ctech_official/p11_01.jpg']}
              footLabel="SỨ MỆNH · TẦM NHÌN"
            />

            {/* ===== VÌ SAO CHỌN ===== */}
            <SectionPage
              id="why"
              eyebrow="LÝ DO LỰA CHỌN"
              title="Vì sao chọn"
              accent={info.shortName}
              lead={
                <>
                  Học THPT ngay trong hệ sinh thái <strong>CTECH · {THPT_SHARED_CAMPUS.group}</strong>.
                </>
              }
              blocks={[
                {
                  code: 'B2',
                  label: 'Lý do chọn trường',
                  hint: '3–5 lý do, mỗi lý do 1–2 câu',
                  items: THPT_PROGRAM.whyReasons?.map((r) => `${r.title}: ${r.body}`) ?? null,
                },
              ]}
              photos={['/brochure/ctech_official/p15_01.jpg', '/brochure/ctech_official/p15_02.jpg']}
              footLabel="VÌ SAO CHỌN"
            />

            {/* ===== MÔ HÌNH GIÁO DỤC ===== */}
            <SectionPage
              id="model"
              eyebrow="MÔ HÌNH GIÁO DỤC"
              title="Văn hóa + Kỹ năng"
              accent="+ Hướng nghiệp"
              lead={THPT_PROGRAM.modelSummary ?? undefined}
              blocks={[
                ...(THPT_PROGRAM.modelSummary
                  ? []
                  : [{ code: 'B1', label: 'Mô tả mô hình đào tạo', hint: '100–150 chữ', items: null }]),
                { code: 'B1', label: 'Điểm khác biệt nổi bật', hint: '3–5 điểm', items: THPT_PROGRAM.modelHighlights },
                {
                  code: 'B1',
                  label: 'Campus chuẩn 5C',
                  hint: 'khung truyền thông — chờ duyệt',
                  items: THPT_PROGRAM.campus5C,
                },
                { code: 'B1', label: '9 đặc quyền học sinh', items: THPT_PROGRAM.privileges9 },
                { code: 'B1', label: '5 đảm bảo toàn diện (mục tiêu đào tạo)', items: THPT_PROGRAM.guarantees5 },
              ]}
              photos={['/brochure/ctech_official/p13_02.jpg', '/brochure/ctech_official/p23_03.jpg']}
              footLabel="MÔ HÌNH GIÁO DỤC"
            />

            {/* ===== LỘ TRÌNH LỚP 10 → 12 ===== */}
            <div className="fb-leaf-node fb3d-page th-page">
              <PageHead eyebrow="LỘ TRÌNH 3 NĂM" id="journey" title="Hành trình" accent="Lớp 10 → 12" />
              <ol className="th-journey">
                {THPT_JOURNEY.grades.map((g, i) => (
                  <li key={g.title} className="th-journey-step">
                    <span className="th-journey-dot">{String(i + 1).padStart(2, '0')}</span>
                    <div className="th-journey-card">
                      <strong>{g.title}</strong>
                      <ul className="th-journey-list">
                        {g.items.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    </div>
                  </li>
                ))}
                <li className="th-journey-step is-final">
                  <span className="th-journey-dot"><GraduationCap size={16} /></span>
                  <div className="th-journey-card">
                    <strong>Sau lớp 12</strong>
                    <span className="th-text">{THPT_JOURNEY.after12.join(' · ')}</span>
                  </div>
                </li>
              </ol>
              <PageFoot id="journey" label="LỘ TRÌNH LỚP 10 → 12" />
            </div>

            {/* ===== TỔ CHỨC HỌC TẬP ===== */}
            <SectionPage
              id="schedule"
              eyebrow="TỔ CHỨC HỌC TẬP"
              title="Một ngày"
              accent="tại trường"
              blocks={[
                {
                  code: 'B8',
                  label: 'Học 1 hay 2 buổi/ngày, giờ học, bán trú/nội trú, sĩ số, số lớp',
                  items: THPT_PROGRAM.schedule,
                },
                {
                  code: 'B9',
                  label: 'Thời khóa biểu mẫu một tuần',
                  hint: 'ảnh hoặc bảng',
                  items: THPT_PROGRAM.timetableImage ? ['Xem ảnh thời khóa biểu'] : null,
                },
              ]}
              photos={['/brochure/ctech_official/p20_02.jpg']}
              footLabel="TỔ CHỨC HỌC TẬP"
            />

            {/* ===== BẢN ĐỒ CAMPUS (dùng chung CTECH) ===== */}
            <div className="fb-leaf-node fb3d-page">
              <span className="fb3d-eyebrow">CƠ SỞ VẬT CHẤT {THPT_SHARED_CAMPUS.area.toUpperCase()}</span>
              <h2>Bản đồ Campus · {THPT_SHARED_CAMPUS.buildings}</h2>
              <p className="fb3d-subnote">Chạm từng tòa nhà trên bản đồ để xem ảnh thực tế và tiện ích bên trong.</p>
              <CampusMapInteractive onGoVr={() => flipTo(VR_IDX)} />
              <PageFoot id="campus-map" label="SƠ ĐỒ CAMPUS" />
            </div>

            {/* ===== VR TOUR 360 ===== */}
            <div className="fb-leaf-node fb3d-page fb3d-vr-page">
              <div className="fb3d-vr-head" {...stopFlipProps}>
                <div>
                  <span className="fb3d-eyebrow">TRẢI NGHIỆM THỰC TẾ ẢO</span>
                  <h2>VR Tour 360° Campus</h2>
                </div>
                <a href={THPT_SHARED_CAMPUS.vrTourUrl} target="_blank" rel="noreferrer" className="fb3d-vr-ext">
                  <Compass size={14} /> Mở toàn màn hình <ExternalLink size={13} />
                </a>
              </div>
              <div ref={vrAnchorRef} className="fb3d-vr-frame-wrap" {...stopFlipProps}>
                <div className="fb3d-vr-placeholder">
                  <Compass size={34} color="#f9c640" />
                  <strong>VR Tour 360° Campus {THPT_SHARED_CAMPUS.area}</strong>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: '#dcf1e5' }}>
                    {vrReady ? 'Đang mở không gian tham quan 360°...' : 'Đang kết nối không gian tham quan 360°...'}
                  </p>
                </div>
              </div>
              <PageFoot id="vr" label="VR TOUR 360° LIVE" />
            </div>

            {/* ===== KHU HỌC TẬP · LAB · XƯỞNG ===== */}
            <SectionPage
              id="labs"
              eyebrow="KHÔNG GIAN HỌC TẬP"
              title="Lab, xưởng &"
              accent="khu học tập THPT"
              blocks={[
                { code: 'H1', label: 'Khu học tập THPT trong campus', items: THPT_CAMPUS.h1 },
                { code: 'H2', label: 'Phạm vi sử dụng cơ sở vật chất', items: THPT_CAMPUS.h2 },
              ]}
              photos={[
                '/brochure/ctech_official/p15_01.jpg',
                '/brochure/ctech_official/p13_06.jpg',
                '/brochure/ctech_official/p16_01.jpg',
              ]}
              footLabel="KHÔNG GIAN HỌC TẬP"
            />

            {/* ===== ĐỐI TÁC TRONG NƯỚC (dùng chung CTECH) ===== */}
            <div className="fb-leaf-node fb3d-page">
              <span className="fb3d-eyebrow">MẠNG LƯỚI {THPT_SHARED_CAMPUS.partners} DOANH NGHIỆP ĐỐI TÁC (1/2)</span>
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
                <SafeImage src="/brochure/pdf_library/p36_04.jpg" alt="Ngày hội hướng nghiệp doanh nghiệp" />
                <div>
                  <strong>Hướng nghiệp sớm cùng doanh nghiệp</strong>
                  <p>Học sinh được tiếp cận mạng lưới doanh nghiệp đối tác của hệ sinh thái CTECH qua các hoạt động tham quan và trải nghiệm nghề.</p>
                </div>
              </div>
              <PageFoot id="partners-domestic" label="ĐỐI TÁC DOANH NGHIỆP" />
            </div>

            {/* ===== ĐỐI TÁC QUỐC TẾ (dùng chung CTECH) ===== */}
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
                  <span>Ký kết hợp tác đào tạo Hàn Quốc</span>
                </div>
                <div className="p-photo-box">
                  <SafeImage src="/brochure/p34_2.jpg" alt="Ký kết Anabuki College Group" />
                  <span>Hợp tác Anabuki College Group (Nhật Bản)</span>
                </div>
              </div>
              <PageFoot id="partners-intl" label="HỢP TÁC QUỐC TẾ" />
            </div>

            {/* ===== MỞ CHƯƠNG: CHƯƠNG TRÌNH HỌC ===== */}
            <div className="fb-leaf-node fb3d-page fb3d-greeting-page gr-full-opener">
              <div className="gr-full-bg" aria-hidden="true">
                <SafeImage src="/brochure/ctech_official/p11_02.jpg" alt="Toàn cảnh campus" />
              </div>
              <div className="gr-full-scrim" aria-hidden="true" />
              <div className="gr-full-content">
                <div className="gr-full-top">
                  <img src={info.logoWhite ?? info.logo} alt={`Logo ${info.shortName}`} className="gr-full-logo th-opener-logo" />
                </div>
                <div className="gr-full-main">
                  <div className="gr-full-title-block">
                    <div className="gr-full-accent-bar" />
                    <span className="gr-full-kicker">CHƯƠNG TRÌNH HỌC TẠI {info.shortName.toUpperCase()}</span>
                    <h2>
                      Môn bắt buộc
                      <br />
                      <span>&amp; {THPT_COMBOS.length} nhóm chương trình</span>
                    </h2>
                  </div>
                  <div className="gr-full-stats">
                    <div className="gr-stat-pill">
                      <strong>GDPT</strong>
                      <span>Chương trình 2018</span>
                    </div>
                    <div className="gr-stat-pill">
                      <strong>{String(THPT_COMBOS.length).padStart(2, '0')}</strong>
                      <span>Nhóm chương trình</span>
                    </div>
                    <div className="gr-stat-pill">
                      <strong>Lab</strong>
                      <span>Xưởng &amp; phòng thực hành</span>
                    </div>
                  </div>
                </div>
                <div className="fb3d-page-foot light gr-full-foot">
                  <span>CHƯƠNG TRÌNH HỌC</span>
                  <span>TRANG {pageNo('program-opener')} / {TOTAL_PAGES}</span>
                </div>
              </div>
            </div>

            {/* ===== MÔN BẮT BUỘC ===== */}
            <SectionPage
              id="core-subjects"
              eyebrow="CHƯƠNG TRÌNH GDPT 2018"
              title="Các môn"
              accent="bắt buộc"
              blocks={[{ code: 'B4', label: 'Danh sách môn học bắt buộc', items: THPT_PROGRAM.coreSubjects }]}
              photos={['/brochure/ctech_official/p20_02.jpg', '/brochure/ctech_official/p25_02.jpg']}
              footLabel="MÔN BẮT BUỘC"
            />

            {/* ===== TỔ HỢP MÔN LỰA CHỌN ===== */}
            {THPT_COMBOS.map((_, i) => (
              <ComboPage key={`combo-${i}`} index={i} />
            ))}

            {/* ===== NGOẠI NGỮ ===== */}
            <SectionPage
              id="languages"
              eyebrow="NGOẠI NGỮ HỘI NHẬP"
              title="Ngoại ngữ"
              accent="& chứng chỉ"
              blocks={[
                {
                  code: 'B5',
                  label: 'Tiếng Anh tăng cường, ngoại ngữ 2, chứng chỉ mục tiêu',
                  items: THPT_PROGRAM.languages,
                },
              ]}
              photos={['/brochure/ctech_official/p34_01.jpg', '/brochure/ctech_official/p13_08.jpg']}
              footLabel="NGOẠI NGỮ"
            />

            {/* ===== STEM & KỸ NĂNG ===== */}
            <SectionPage
              id="stem"
              eyebrow="STEM · TIN HỌC · KỸ NĂNG"
              title="STEM &"
              accent="kỹ năng sống"
              blocks={[
                { code: 'B6', label: 'STEM, tin học, kỹ năng sống, kỹ năng số: nội dung & thời lượng', items: THPT_PROGRAM.stemSkills },
              ]}
              photos={['/brochure/ctech_official/p23_03.jpg', '/brochure/ctech_official/p13_06.jpg']}
              footLabel="STEM & KỸ NĂNG"
            />

            {/* ===== HƯỚNG NGHIỆP ===== */}
            <SectionPage
              id="career"
              eyebrow="HƯỚNG NGHIỆP THỰC TẾ"
              title="Trải nghiệm nghề"
              accent="tại xưởng CTECH"
              blocks={[
                {
                  code: 'B7',
                  label: 'Số buổi/năm tại xưởng, lab CTECH và doanh nghiệp tham quan',
                  items: THPT_PROGRAM.careerGuidance,
                },
              ]}
              photos={['/brochure/ctech_official/p16_01.jpg', '/brochure/ctech_official/p13_07.jpg']}
              footLabel="HƯỚNG NGHIỆP"
            />

            {/* ===== SAU LỚP 12 ===== */}
            <SectionPage
              id="after12"
              eyebrow="LỘ TRÌNH SAU LỚP 12"
              title="Đại học · Du học"
              accent="· Liên thông"
              blocks={[
                { code: 'B7', label: 'Lộ trình sau lớp 12', items: THPT_PROGRAM.afterGrade12 },
                { code: 'H3', label: 'Cơ chế ưu tiên / liên thông lên CTECH và đại học đối tác', items: null },
                { code: 'H4', label: 'Chứng chỉ nghề / kỹ năng cấp song song bằng THPT', items: null },
              ]}
              footLabel="LỘ TRÌNH SAU LỚP 12"
            />

            {/* ===== ĐỘI NGŨ ===== */}
            <SectionPage
              id="teachers"
              eyebrow="ĐỘI NGŨ SƯ PHẠM"
              title="Đội ngũ"
              accent="giáo viên"
              blocks={[
                {
                  code: 'E1',
                  label: 'Tổng số giáo viên, tỷ lệ thạc sĩ/tiến sĩ, kinh nghiệm',
                  items: THPT_LIFE.teachersSummary ? [THPT_LIFE.teachersSummary] : null,
                },
                {
                  code: 'E1',
                  label: 'Giáo viên tiêu biểu',
                  hint: '3–5 người: ảnh, tên, môn, 1 câu giới thiệu',
                  items: THPT_LIFE.featuredTeachers?.map((t) => [t.name, t.title].filter(Boolean).join(' · ')) ?? null,
                },
                { code: 'G5', label: 'Ảnh tập thể giáo viên / ban giám hiệu', items: null },
              ]}
              footLabel="ĐỘI NGŨ GIÁO VIÊN"
            />

            {/* ===== QUẢN LÝ · AN TOÀN · BÁN TRÚ ===== */}
            <SectionPage
              id="care"
              eyebrow="AN TÂM CHO PHỤ HUYNH"
              title="Quản lý, an toàn"
              accent="& bán trú"
              blocks={[
                { code: 'E2', label: 'Quản lý học sinh & an toàn', items: THPT_LIFE.safety },
                { code: 'E3', label: 'Bán trú / nội trú / căng tin / xe đưa đón', items: THPT_LIFE.boarding },
              ]}
              photos={['/brochure/ctech_official/p11_01.jpg']}
              footLabel="QUẢN LÝ & AN TOÀN"
            />

            {/* ===== CÂU LẠC BỘ ===== */}
            <SectionPage
              id="clubs"
              eyebrow="ĐỜI SỐNG HỌC SINH"
              title="Câu lạc bộ"
              accent="& ngoại khóa"
              blocks={[
                { code: 'E4', label: 'Câu lạc bộ, hoạt động ngoại khóa, sự kiện trong năm', items: THPT_LIFE.clubs },
                { code: 'E5', label: 'Đồng phục', hint: 'ảnh mẫu', items: THPT_LIFE.uniformPhoto ? ['Xem ảnh đồng phục'] : null },
              ]}
              photos={['/brochure/events/ev_04.jpg', '/brochure/events/ev_05.jpg']}
              footLabel="ĐỜI SỐNG HỌC SINH"
            />

            {/* ===== SỰ KIỆN CHUNG CAMPUS ===== */}
            <div className="fb-leaf-node fb3d-page">
              <span className="fb3d-eyebrow">SỰ KIỆN · LỄ HỘI · GIAO LƯU TẠI CAMPUS</span>
              <h2>Sự kiện &amp; Lễ hội tại Campus</h2>
              <EventsFestivalsPage />
              <PageFoot id="events" label="SỰ KIỆN TẠI CAMPUS" />
            </div>

            {/* ===== THÀNH TÍCH ===== */}
            <SectionPage
              id="achievements"
              eyebrow="MỤC TIÊU SAU 3 NĂM"
              title="Chân dung"
              accent="học sinh"
              lead={THPT_LIFE.achievementsNote ?? undefined}
              blocks={[
                {
                  code: 'E6',
                  label: 'Mục tiêu đào tạo (không phải thành tích đã đạt)',
                  items: THPT_LIFE.achievements,
                },
              ]}
              photos={['/brochure/ctech_official/p33_06.jpg']}
              footLabel="THÀNH TÍCH"
            />

            {/* ===== CẢM NHẬN ===== */}
            <div className="fb-leaf-node fb3d-page">
              <span className="fb3d-eyebrow">GÓC CHIA SẺ HỌC SINH &amp; PHỤ HUYNH</span>
              <h2>Cảm nhận Thực tế</h2>
              {THPT_LIFE.testimonials ? (
                <div className="fb3d-quotes-list">
                  {THPT_LIFE.testimonials.map((t, i) => (
                    <blockquote key={t.author} className={`fb3d-quote ${i === 0 ? 'highlight' : ''}`}>
                      <p>“{t.quote}”</p>
                      <footer className="fb3d-quote-author">
                        {t.photo ? <SafeImage src={t.photo} alt={t.author} /> : null}
                        <span>— {t.author} · {t.role}</span>
                      </footer>
                    </blockquote>
                  ))}
                </div>
              ) : (
                <div className="th-blocks">
                  <PendingNote code="E7" label="Lời cảm nhận của học sinh / phụ huynh" hint="3–6 người, 40–80 chữ, kèm ảnh" />
                </div>
              )}
              <PageFoot id="testimonials" label="CHIA SẺ THỰC TẾ" />
            </div>

            {/* ===== POSTER THƯƠNG HIỆU ===== */}
            {THPT_POSTERS.map((p, i) => (
              <div key={p.src} className="fb-leaf-node fb3d-page fb3d-fullposter-page">
                <div className="fb3d-fullposter-frame">
                  <SafeImage src={p.src} alt={p.alt} />
                  <div className={`fb3d-fullposter-title tone-${p.tone}`} style={{ top: p.top }} aria-hidden="true">
                    {p.lines.map((ln) =>
                      ln.kind === 'strong' ? (
                        <strong key={ln.text}>{ln.text}</strong>
                      ) : (
                        <span key={ln.text} className={ln.kind === 'lead' ? 'is-lead' : undefined}>
                          {ln.text}
                        </span>
                      ),
                    )}
                  </div>
                </div>
                <PageFoot id={`poster-${i}`} label={p.footLabel} />
              </div>
            ))}

            {/* ===== HỌC BỔNG ===== */}
            <SectionPage
              id="scholarship"
              eyebrow="HỌC BỔNG & ƯU ĐÃI"
              title="Học bổng"
              accent={THPT_SCHOLARSHIP.totalFund ?? 'lớp 10'}
              blocks={[
                {
                  code: 'D1',
                  label: 'Danh sách học bổng: tên, giá trị, số suất, điều kiện',
                  items: THPT_SCHOLARSHIP.items?.map((s) => `${s.name} – ${s.value}${s.slots ? ` (${s.slots})` : ''}: ${s.condition}`) ?? null,
                },
                { code: 'D2', label: 'Ưu đãi khác (anh chị em ruột, đăng ký sớm…)', items: THPT_SCHOLARSHIP.otherOffers },
                ...(THPT_SCHOLARSHIP.totalFund ? [] : [{ code: 'D3', label: 'Tổng quỹ học bổng (nếu công bố)', items: null }]),
              ]}
              photos={['/brochure/scholarship_ceremony.jpg']}
              footLabel="HỌC BỔNG & ƯU ĐÃI"
            />

            {/* ===== TUYỂN SINH: CHỈ TIÊU & PHƯƠNG THỨC ===== */}
            <SectionPage
              id="admission"
              eyebrow="TUYỂN SINH LỚP 10"
              title="Chỉ tiêu &"
              accent="phương thức"
              blocks={[
                { code: 'C1', label: 'Chỉ tiêu tuyển sinh năm học tới', items: THPT_ADMISSION.quota ? [THPT_ADMISSION.quota] : null },
                { code: 'C2', label: 'Đối tượng & điều kiện dự tuyển', items: THPT_ADMISSION.eligibility },
                { code: 'C3', label: 'Phương thức tuyển sinh & tiêu chí', items: THPT_ADMISSION.methods },
              ]}
              footLabel="TUYỂN SINH LỚP 10"
            />

            {/* ===== HỒ SƠ & MỐC THỜI GIAN ===== */}
            <div className="fb-leaf-node fb3d-page th-page">
              <PageHead eyebrow="TUYỂN SINH LỚP 10" id="documents" title="Hồ sơ &" accent="mốc thời gian" />
              <div className="th-blocks">
                <ItemsOrPending items={THPT_ADMISSION.documents} code="C4" label="Hồ sơ cần nộp" />
                {THPT_ADMISSION.timeline ? (
                  <div className="th-block">
                    <h3 className="th-block-title">Các mốc thời gian</h3>
                    <ul className="th-timeline">
                      {THPT_ADMISSION.timeline.map((t) => (
                        <li key={t.label}>
                          <Clock size={13} />
                          <strong>{t.date}</strong>
                          <span>{t.label}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <PendingNote code="C5" label="Các mốc: mở đăng ký, hạn nộp, công bố kết quả, nhập học" />
                )}
                <ItemsOrPending items={THPT_ADMISSION.howToRegister} code="C6" label="Cách đăng ký (trực tuyến / trực tiếp)" />
              </div>
              <PageFoot id="documents" label="HỒ SƠ & THỜI GIAN" />
            </div>

            {/* ===== HỌC PHÍ ===== */}
            <div className="fb-leaf-node fb3d-page th-page">
              <PageHead eyebrow="HỌC PHÍ & CÁC KHOẢN THU" id="tuition" title="Học phí" accent="năm học" />
              <div className="th-blocks">
                {THPT_ADMISSION.tuition ? (
                  <table className="th-fee-table">
                    <tbody>
                      {THPT_ADMISSION.tuition.map((f) => (
                        <tr key={f.item}>
                          <th>{f.item}</th>
                          <td>
                            <strong>{f.amount}</strong>
                            {f.note ? <small>{f.note}</small> : null}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <PendingNote
                    code="C7"
                    label="Học phí theo tháng / kỳ / năm và các khoản khác"
                    hint="bán trú, ăn, đồng phục, sách, xe đưa đón…"
                  />
                )}
                {THPT_ADMISSION.tuitionDisclaimer ? (
                  <p className="th-tuition-disclaimer">{THPT_ADMISSION.tuitionDisclaimer}</p>
                ) : null}
                <ItemsOrPending items={THPT_ADMISSION.paymentPolicy} code="C8" label="Hình thức, thời hạn đóng & chính sách hoàn phí" />
              </div>
              <PageFoot id="tuition" label="HỌC PHÍ" />
            </div>

            {/* ===== CAM KẾT VỚI PHỤ HUYNH ===== */}
            <div className="fb-leaf-node fb3d-page th-page">
              <PageHead eyebrow="CAM KẾT VỚI PHỤ HUYNH" id="commitments" title="Cam kết" accent={info.shortName} />
              {THPT_COMMITMENTS ? (
                <div className="cm-grid">
                  {THPT_COMMITMENTS.map((c, i) => (
                    <article key={c.title} className="cm-card">
                      <div className="cm-card-top">
                        <strong>{c.title}</strong>
                        <span className="cm-card-num">{String(i + 1).padStart(2, '0')}</span>
                      </div>
                      <p>{c.body}</p>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="th-blocks">
                  <PendingNote code="F1" label="5–7 cam kết của nhà trường" hint="mỗi cam kết: tiêu đề 3–6 chữ + 1 câu" />
                </div>
              )}
              {THPT_COMMITMENTS ? (
                <p className="th-draft-note is-inline">Cam kết đề xuất — chờ Ban Giám hiệu duyệt trước khi công bố chính thức.</p>
              ) : null}
              <div className="cm-cta-row" {...stopFlipProps}>
                <Link to="/dang-ky" className="cm-cta-btn">
                  <span>ĐĂNG KÝ TƯ VẤN NGAY</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
              <PageFoot id="commitments" label="CAM KẾT" />
            </div>

            {/* ===== FAQ ===== */}
            <div className="fb-leaf-node fb3d-page th-page th-faq-page">
              <PageHead eyebrow="PHỤ HUYNH THƯỜNG HỎI" id="faq" title="Câu hỏi" accent="thường gặp" />
              <dl className="th-faq-list">
                {THPT_FAQ.map((item, i) => (
                  <div key={item.q} className="th-faq-item">
                    <dt>
                      <span className="th-faq-num">{String(i + 1).padStart(2, '0')}</span>
                      {item.q}
                    </dt>
                    <dd>{item.a}</dd>
                  </div>
                ))}
              </dl>
              <PageFoot id="faq" label="HỎI ĐÁP" />
            </div>

            {/* ===== BÌA SAU ===== */}
            <div className="fb-leaf-node fb3d-page fb3d-cover back bk-cover-v2">
              <div className="bk-top-head">
                <div className="bk-emblem th-bk-emblem">
                  <SafeImage src={info.logoWhite ?? info.logo} alt={`Logo ${info.shortName}`} />
                </div>
                <span className="bk-kicker">KẾT NỐI TƯ VẤN &amp; THAM QUAN CAMPUS</span>
                <h2>Sẵn sàng đồng hành cùng Con &amp; Gia đình</h2>
              </div>

              <div className="bk-contact-grid">
                <div className="bk-contact-pill">
                  <MapPin size={14} className="bk-contact-ico" />
                  <span>{contact.address}</span>
                </div>
                <div className="bk-contact-pill">
                  <Phone size={14} className="bk-contact-ico" />
                  <span>{contactLine || 'Hotline · Email: [CHỜ BỔ SUNG – A9]'}</span>
                </div>
                <div className="bk-contact-pill">
                  <Mail size={14} className="bk-contact-ico" />
                  <span>
                    {[contact.website, contact.fanpage, contact.zalo].filter(Boolean).join(' · ') ||
                      'Website · Fanpage · Zalo OA: [CHỜ BỔ SUNG – A9]'}
                  </span>
                </div>
              </div>

              <div className="bk-actions" {...stopFlipProps}>
                {contact.registerUrl ? (
                  <a href={contact.registerUrl} target="_blank" rel="noreferrer" className="bk-btn-gold">
                    <span>ĐĂNG KÝ TUYỂN SINH LỚP 10</span>
                    <ArrowRight size={15} />
                  </a>
                ) : (
                  <Link to="/dang-ky" className="bk-btn-gold">
                    <span>ĐĂNG KÝ TƯ VẤN</span>
                    <ArrowRight size={15} />
                  </Link>
                )}
                <button type="button" className="bk-btn-ghost" onClick={copyConsultText}>
                  <Copy size={14} /> Sao chép tin nhắn gửi Zalo
                </button>
              </div>
              <PageFoot id="back" label={`${info.shortName.toUpperCase()} · CẨM NANG`} light />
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

      {copiedMsg && <p className="copied-toast th-toast">{copiedMsg}</p>}

      {isPresenting && (
        <div
          className={`fb3d-present-hud ${hudVisible ? '' : 'is-hidden'}`}
          onMouseEnter={() => setHudVisible(true)}
        >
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
