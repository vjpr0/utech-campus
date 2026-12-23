import React, { useState, useEffect, useRef, useCallback, memo } from 'react';
import { Link } from 'react-router-dom';
import { PageFlip } from 'page-flip/dist/js/page-flip.module.js';
import {
  KeyRound,
  Landmark,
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
  Check,
  CalendarDays,
  FilePenLine, FileBadge, IdCard, Camera, House, Award, ScrollText, NotebookText,
  School, MapPinned, CalendarCheck, Files, FileCheck2, ClipboardCheck,
  ClipboardList,
  FlaskConical,
  Lightbulb,
  Wallet,
  Cpu,
  MessagesSquare,
  Dumbbell,
} from 'lucide-react';
import { preloadFlipSounds, playBookOpenSound, playPageFlipSound } from '../utils/flipSound';
import { useAppMode } from '../context/ModeContext';
import { SafeImage } from '../components/SafeImage';
import { CampusMapInteractive } from '../components/InteractiveBookWidgets';
import { DOMESTIC_PARTNER_GROUPS, INTL_PARTNER_GROUPS } from '../data/flipbookData';
import {
  THPT_INFO,
  THPT_PHOTOS,
  type ThptPhoto,
  THPT_COVER_LOGO,
  THPT_INTRODUCTION,
  THPT_HISTORY,
  THPT_SHARED_CAMPUS,
  THPT_PROGRAM,
  THPT_COMBOS,
  THPT_ADMISSION,
  THPT_LIFE,
  THPT_POSTERS,
  THPT_PHOTO_COLLAGES,
  THPT_JOURNEY,
  THPT_CAMPUS,
  THPT_PRIVILEGES,
} from '../data/thptData';
import '../styles/thpt-flipbook.css';

/** Thứ tự trang. Thêm/bớt trang chỉ cần sửa danh sách này, số trang tự cập nhật. */
const PAGE_IDS: string[] = [
  'cover',
  'overview',
  'foreword',
  'toc',
  'ecosystem',
  'mission',
  'why',
  'model',
  'privileges-campus',
  'privileges-future',
  'journey',
  'portrait',
  'labs',
  'events',
  'campus-map',
  'vr',
  'partners-domestic',
  'partners-intl',
  'program-opener',
  'core-subjects',
  ...THPT_COMBOS.map((_, i) => `combo-${i}`),
  'languages',
  'stem',
  'career',
  'after12',
  'care',
  'clubs',
  ...THPT_POSTERS.map((_, i) => `poster-${i}`),
  ...THPT_PHOTO_COLLAGES.map((page) => page.id),
  'admission',
  'documents',
  'registration',
  'commitments',
  'back',
];
const TOTAL_PAGES = PAGE_IDS.length;
const pageIdx = (id: string) => PAGE_IDS.indexOf(id);
const pageNo = (id: string) => String(pageIdx(id) + 1).padStart(2, '0');
const VR_IDX = pageIdx('vr');

const TOC_ITEMS = [
  { id: 'cover', label: 'Bìa & Tổng quan THPT Hà Nội' },
  { id: 'foreword', label: 'Câu chuyện nhà trường' },
  { id: 'ecosystem', label: 'Lịch sử THPT Hà Nội & Hệ sinh thái giáo dục' },
  { id: 'model', label: 'Mô hình THPT + Kỹ năng + Hướng nghiệp' },
  { id: 'privileges-campus', label: '9 đặc quyền học sinh' },
  { id: 'campus-map', label: `Campus ${THPT_SHARED_CAMPUS.area} & VR Tour 360°` },
  { id: 'partners-domestic', label: `Mạng lưới ${THPT_SHARED_CAMPUS.partners} doanh nghiệp đối tác` },
  { id: 'program-opener', label: 'Chương trình học & 4 nhóm chương trình' },
  { id: 'career', label: 'Hướng nghiệp & Lộ trình sau lớp 12' },
  { id: 'care', label: 'An toàn & Đời sống học sinh' },
  { id: 'admission', label: 'Tuyển sinh lớp 10 · Hồ sơ xét tuyển' },
  { id: 'registration', label: '5 bước đăng ký xét tuyển' },
  { id: 'commitments', label: 'Chọn trường cùng con' },
].map((it) => ({ ...it, pageIdx: pageIdx(it.id), pageNum: pageNo(it.id) }));

/** Điện thoại & máy tính bảng dọc: hiển thị 1 trang, giữ bố cục gốc rồi thu phóng cho vừa màn hình */
const COMPACT_QUERY = '(max-width: 900px), (max-width: 1180px) and (orientation: portrait), (max-width: 1024px) and (max-height: 500px)';
const TABLET_QUERY = '(max-width: 1180px), (pointer: coarse)';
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
  'button, a, input, select, textarea, iframe, [role="button"], .fb3d-vr-frame-wrap, .mm2-board, .th-roadmap, .th-course-browser';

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

const PublishedList: React.FC<{
  items: string[] | null;
  code: string;
  label: string;
  hint?: string;
}> = ({ items, label }) =>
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
  ) : null;

const PageHead: React.FC<{ eyebrow: string; id: string; title: string; accent?: string }> = ({
  eyebrow,
  id,
  title,
  accent,
}) => (
  <div className="th-head">
    <div className="th-feature-line">
      <span>{eyebrow}</span>
      <b>{pageNo(id)}</b>
    </div>
    <h2>
      {title} {accent ? <span>{accent}</span> : null}
    </h2>
  </div>
);

const CampusModel: React.FC = () => {
  const [active, setActive] = useState(0);
  const current = THPT_PROGRAM.campus5C[active];
  return (
    <div className="th-model-layout">
      <p className="th-model-summary">{THPT_PROGRAM.modelSummary}</p>
      <figure className="th-model-photo" aria-live="polite">
        <SafeImage key={current.code} src={current.photo.src} alt={current.photo.alt} style={{ objectPosition: current.photo.position }} />
        <figcaption>
          <span className="th-model-mark">Campus chuẩn <b>5C</b></span>
          <div className="th-model-caption">
            <strong aria-hidden="true">{current.code}</strong>
            <div><h3>{current.title}</h3><p>{current.body}</p></div>
          </div>
        </figcaption>
      </figure>
      <div className="th-model-choice" role="group" aria-label="Campus chuẩn 5C" {...stopFlipProps}>
        {THPT_PROGRAM.campus5C.map(({ code, title, photo }, i) => (
          <button type="button" key={code} aria-label={code + ' ' + title} title={title}
            aria-pressed={active === i} onClick={() => setActive(i)}>
            <SafeImage src={photo.src} alt="" style={{ objectPosition: photo.position }} />
            <strong>{code}</strong>
          </button>
        ))}
      </div>
      <section className="th-model-outcomes">
        <h3>5 mục tiêu toàn diện</h3>
        <ul>{THPT_PROGRAM.guarantees5.map(goal => <li key={goal}>{goal}</li>)}</ul>
      </section>
    </div>
  );
};

/** Lộ trình tương tác theo giao diện CTECH; nội dung riêng cho bậc THPT. */
const ThptJourney: React.FC = () => {
  const [active, setActive] = useState(0);
  const stages = [
    { title: THPT_JOURNEY.grades[0].title, short: 'Khám phá bản thân', badge: 'KHỞI ĐẦU', icon: Compass, items: THPT_JOURNEY.grades[0].items, x: 70, y: 256, cardX: 16, cardY: 164 },
    { title: THPT_JOURNEY.grades[1].title, short: 'Trải nghiệm thực tiễn', badge: 'TRẢI NGHIỆM', icon: Lightbulb, items: THPT_JOURNEY.grades[1].items, x: 218, y: 194, cardX: 150, cardY: 232 },
    { title: THPT_JOURNEY.grades[2].title, short: 'Định hướng tương lai', badge: 'SẴN SÀNG', icon: BookOpen, items: THPT_JOURNEY.grades[2].items, x: 366, y: 126, cardX: 236, cardY: 38 },
    { title: 'Sau lớp 12', short: 'Mở lối tương lai', badge: 'BƯỚC TIẾP', icon: GraduationCap, items: THPT_JOURNEY.after12, x: 508, y: 58, cardX: 384, cardY: 156 },
  ];
  const current = stages[active];
  const CurrentIcon = current.icon;
  const stagePhoto = [THPT_PHOTOS.introPractice, THPT_PHOTOS.journey, THPT_PHOTOS.schedule, THPT_PHOTOS.posterFriends][active];
  const curve = 'M 42 268 C 98 244, 160 222, 218 194 S 308 156, 366 126 S 468 80, 508 58';
  return (
    <div className="th-roadmap" {...stopFlipProps}>
      <p className="th-roadmap-sub">Hành trình 3 năm học tập và trưởng thành · Chạm từng chặng để xem chi tiết.</p>
      <div className="th-roadmap-stage">
        <div className="th-roadmap-stage-top">
          <span className="th-roadmap-chip">HÀNH TRÌNH 3 NĂM</span>
          <span>CHẶNG <strong>{String(active + 1).padStart(2, '0')}</strong> / 04</span>
        </div>
        <svg viewBox="0 0 580 318" className="th-roadmap-svg" role="group" aria-label="Bốn chặng lộ trình THPT Hà Nội">
          <defs>
            <linearGradient id="thJourneyTrack" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#34d399" /><stop offset="55%" stopColor="#f7ca44" /><stop offset="100%" stopColor="#fde68a" />
            </linearGradient>
            <linearGradient id="thJourneyArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f7ca44" stopOpacity=".16" /><stop offset="100%" stopColor="#10b981" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="thJourneyHalo"><stop stopColor="#f7ca44" stopOpacity=".34" /><stop offset="100%" stopColor="#f7ca44" stopOpacity="0" /></radialGradient>
          </defs>
          {[76, 136, 196, 256].map(y => <line key={y} x1="22" y1={y} x2="558" y2={y} stroke="#ffffff14" strokeDasharray="3 6" />)}
          <path d={`${curve} L 508 308 L 42 308 Z`} fill="url(#thJourneyArea)" />
          <circle cx="508" cy="58" r="56" fill="url(#thJourneyHalo)" />
          <path d={curve} fill="none" stroke="#ffffff2e" strokeWidth="12" strokeLinecap="round" />
          <path d={curve} fill="none" stroke="#ffffff57" strokeWidth="2" strokeDasharray="5 7" />
          <path className="th-roadmap-progress" d={curve} fill="none" stroke="url(#thJourneyTrack)" strokeWidth="6" strokeLinecap="round" pathLength={100} strokeDasharray="100" strokeDashoffset={100 - [6, 36, 68, 100][active]} />
          {stages.map((stage, i) => {
            const Icon = stage.icon;
            const selected = active === i;
            return (
              <g key={stage.title} className="th-roadmap-node" onClick={e => { e.stopPropagation(); setActive(i); }}>
                <line x1={stage.x} y1={stage.y} x2={stage.cardX + 85} y2={stage.cardY < stage.y ? stage.cardY + 48 : stage.cardY} stroke={selected ? '#f7ca44' : '#ffffff47'} strokeDasharray={selected ? undefined : '3 3'} />
                <g role="button" tabIndex={0} aria-label={`Xem chặng ${stage.title}`} aria-pressed={selected} aria-controls="th-journey-detail" onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); setActive(i); } }}>
                <rect className="th-roadmap-label" x={stage.cardX} y={stage.cardY} width="174" height="48" rx="11" fill={selected ? '#fff' : '#ffffff1c'} stroke={selected ? '#f7ca44' : '#ffffff3d'} strokeWidth={selected ? 2 : 1} />
                <text x={stage.cardX + 12} y={stage.cardY + 18} fill={selected ? '#0a784a' : '#fde07a'} fontSize="11" fontWeight="800">{stage.title.toLocaleUpperCase('vi-VN')}</text>
                <text x={stage.cardX + 12} y={stage.cardY + 35} fill={selected ? '#063d2b' : '#fff'} fontSize="11.5" fontWeight="800">{stage.short}</text>
                </g>
                {selected && <circle cx={stage.x} cy={stage.y} r="27" fill="#f7ca44" opacity=".22" />}
                <circle cx={stage.x} cy={stage.y} r={selected ? 20 : 17} fill={selected ? '#f7ca44' : i < active ? '#0d8a58' : '#06402c'} stroke={selected ? '#fff' : i < active ? '#f7ca44' : '#ffffff80'} strokeWidth="2" />
                <foreignObject x={stage.x - 11} y={stage.y - 11} width="22" height="22" style={{ pointerEvents: 'none' }}>
                  <div className={`th-roadmap-icon ${selected ? 'is-active' : ''}`}><Icon size={16} /></div>
                </foreignObject>
              </g>
            );
          })}
        </svg>
        <div className="th-roadmap-legend"><span>Bắt đầu · Lớp 10</span><span>Tương lai · Theo năng lực và nguyện vọng</span></div>
      </div>
      <div className="th-roadmap-inspector">
        <div className="th-roadmap-stepper" aria-label="Chọn chặng lộ trình">
          {stages.map((stage, i) => <React.Fragment key={stage.title}>
            <button type="button" className={`th-roadmap-step ${active === i ? 'is-active' : ''} ${i < active ? 'is-done' : ''}`} aria-label={`Chi tiết ${stage.title}`} aria-pressed={active === i} aria-controls="th-journey-detail" onClick={() => setActive(i)}>{String(i + 1).padStart(2, '0')}</button>
            {i < stages.length - 1 && <span className={`th-roadmap-connector ${i < active ? 'is-done' : ''}`} aria-hidden="true" />}
          </React.Fragment>)}
          <span className="th-roadmap-badge">{current.badge}</span>
        </div>
        <div id="th-journey-detail" className="th-roadmap-detail" role="region" aria-label="Chi tiết chặng đang chọn" aria-live="polite" aria-atomic="true">
          <div>
            <span className="th-roadmap-detail-label"><CurrentIcon size={13} />CHẶNG {String(active + 1).padStart(2, '0')} · {current.title.toLocaleUpperCase('vi-VN')}</span>
            <h3>{current.short}</h3>
            <ul>{current.items.map(item => <li key={item}><Check size={14} /><span>{item}</span></li>)}</ul>
          </div>
          <SafeImage key={active} src={stagePhoto.src} alt={stagePhoto.alt} style={{ objectPosition: stagePhoto.position }} />
        </div>
      </div>
    </div>
  );
};

/** Cùng cấu hình chọn nhóm và bảng chi tiết của sơ đồ khoa CTECH. */
const ThptProgramHub: React.FC<{ onOpen: (index: number) => void }> = ({ onOpen }) => {
  const [active, setActive] = useState(0);
  const combo = THPT_COMBOS[active];
  const Icon = PROGRAM_ICONS[active];
  const accents = ['#38bdf8', '#fb923c', '#a78bfa', '#2dd4bf'];
  return (
    <div className="th-program-browser" style={{ '--th-hub-accent': accents[active] } as React.CSSProperties} {...stopFlipProps}>
      <p className="th-hub-guide">Chạm hoặc rê chuột vào từng nhóm để khám phá nội dung. Chọn “Xem chi tiết” để mở trang chương trình.</p>
      <div className="th-hub-board">
        <div className="th-hub-options" aria-label="Chọn nhóm chương trình">
          {THPT_COMBOS.map((item, i) => {
            const ItemIcon = PROGRAM_ICONS[i];
            return <button type="button" key={item.name} className={`th-hub-option ${active === i ? 'is-active' : ''}`} style={{ '--th-hub-option-accent': accents[i] } as React.CSSProperties} aria-pressed={active === i} aria-controls="th-program-panel" onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => setActive(i)}>
              <span className="th-hub-option-number">{String(i + 1).padStart(2, '0')}</span>
              <span className="th-hub-option-icon"><ItemIcon size={21} aria-hidden="true" /></span>
              <strong>{item.name}</strong>
              <ChevronRight className="th-hub-option-arrow" size={15} aria-hidden="true" />
            </button>;
          })}
        </div>
        <section className="th-hub-panel" id="th-program-panel" aria-label="Nội dung nhóm chương trình" aria-live="polite" aria-atomic="true">
          <SafeImage key={active} className="th-hub-photo" src={combo.subjects.photo.src} alt={combo.subjects.photo.alt} style={{ objectPosition: combo.subjects.photo.position }} />
          <div className="th-hub-panel-head">
            <span className="th-hub-panel-icon"><Icon size={23} aria-hidden="true" /></span>
            <div><span>NHÓM {String(active + 1).padStart(2, '0')}</span><h3>{combo.name}</h3></div>
          </div>
          <p className="th-hub-suitable">{combo.benefit}</p>
          <h4>Nội dung trọng tâm</h4>
          <ul className="th-hub-subjects">
            {combo.subjects.rows.map(row => <li key={row.title}><Check size={13} aria-hidden="true" /><span>{row.title}</span></li>)}
          </ul>
          <button type="button" className="th-hub-open" aria-label={`Xem chi tiết ${combo.name}`} onClick={() => onOpen(active)}>
            <span>Xem chi tiết <small>Trang {pageNo(`combo-${active}`)}</small></span><ArrowRight size={18} aria-hidden="true" />
          </button>
        </section>
      </div>
      <div className="th-hub-switcher">
        <div><span>4 NHÓM CHƯƠNG TRÌNH</span><span>Chọn hướng khám phá của bạn</span></div>
        <div className="th-hub-switcher-bar" aria-label="Chọn nhanh nhóm chương trình">{THPT_COMBOS.map((item, i) => <button type="button" key={item.name} aria-label={`Chọn nhanh ${item.name}`} aria-pressed={active === i} aria-controls="th-program-panel" className={active === i ? 'is-active' : ''} onMouseEnter={() => setActive(i)} onClick={() => setActive(i)}>{String(i + 1).padStart(2, '0')}</button>)}</div>
      </div>
    </div>
  );
};

const PageFoot: React.FC<{ id: string; label: string; light?: boolean }> = ({ id, label, light }) => (
  <div className={`fb3d-page-foot ${light ? 'light' : ''}`}>
    <span>{label}</span>
    <span>
      TRANG {pageNo(id)} / {TOTAL_PAGES}
    </span>
  </div>
);

const privilegeIcons = [Building2, Globe, GraduationCap, Wallet, Compass, MessagesSquare, Cpu, Users, ClipboardList];

const PrivilegesPage = ({ id, start, end, photo }: {
  id: string; start: number; end: number; photo: ThptPhoto;
}) => {
  const [active, setActive] = useState(start);
  const selected = THPT_PRIVILEGES.items[active];
  const panelId = `th-${id}-detail`;
  return (
    <div className="fb-leaf-node fb3d-page th-page th-privileges-page">
      <div className="th-perks-art">
        <SafeImage src={photo.src} alt={photo.alt} style={{ objectPosition: photo.position }} />
      </div>
      <header className="th-perks-heading">
        <h2><strong>{THPT_PRIVILEGES.items.length}</strong><span>đặc quyền<small>Học sinh THPT Hà Nội</small></span></h2>
        <span className="fw2-num-badge">{pageNo(id)}</span>
      </header>
      <section className="th-perks-detail" id={panelId} aria-live="polite" aria-atomic="true">
        <h3>{selected.title}</h3>
        <p>{selected.body}</p>
      </section>
      <div className="th-perks-picker" {...stopFlipProps}>
        <div className="th-perks-guide">
          <span>Chọn đặc quyền để xem chi tiết</span>
          <span aria-hidden="true">{THPT_PRIVILEGES.items.map((item, i) => (
            <i key={item.title} className={active === i ? 'is-current' : i >= start && i < end ? 'is-local' : ''} />
          ))}</span>
        </div>
        {THPT_PRIVILEGES.items.slice(start, end).map((item, i) => {
          const index = start + i;
          const Icon = privilegeIcons[index];
          return (
            <button type="button" key={item.title} aria-controls={panelId} aria-pressed={active === index}
              onClick={() => setActive(index)}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <Icon size={21} aria-hidden="true" />
              {item.title}
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          );
        })}
      </div>
      <PageFoot id={id} label={`ĐẶC QUYỀN ${String(start + 1).padStart(2, '0')} – ${String(end).padStart(2, '0')}`} light />
    </div>
  );
};

const portraitIcons = { study: BookOpen, communication: MessagesSquare, technology: Cpu, sport: Dumbbell, career: Compass };

const StudentPortrait = () => (
  <div className="fb-leaf-node fb3d-page th-page th-portrait">
    <div className="th-portrait-art">
      <SafeImage src={THPT_PHOTOS.introPractice.src} alt="Bạn nữ tập trung vẽ bên giá tranh" />
    </div>
    <div className="th-portrait-header">
      <span>Trưởng thành sau 3 năm</span>
      <span className="fw2-num-badge">{pageNo('portrait')}</span>
    </div>
    <h2>Chân dung <em>học sinh</em></h2>
    <ul className="th-portrait-goals" aria-label="5 mục tiêu phát triển sau 3 năm">
      {THPT_LIFE.portrait.map(({ id, title, body }) => {
        const Icon = portraitIcons[id];
        return (
          <li key={id}>
            <Icon aria-hidden="true" />
            <div><h3>{title}</h3><p>{body}</p></div>
          </li>
        );
      })}
    </ul>
    <PageFoot id="portrait" label="THPT HÀ NỘI" light />
  </div>
);

type SectionBlock = { code: string; label: string; hint?: string; items: string[] | null };

const FeatureHeader: React.FC<{
  id: string; eyebrow: string; title: string; accent: string; photo: ThptPhoto; companion?: ThptPhoto;
}> = ({ id, eyebrow, title, accent, photo, companion }) => (
  <header className="th-feature-header">
    <SafeImage src={photo.src} alt={photo.alt} style={{ objectPosition: photo.position }} />
    {companion && <SafeImage className="th-graduation-photo" src={companion.src} alt={companion.alt} style={{ objectPosition: companion.position }} />}
    <div className="th-feature-line"><span>{eyebrow}</span><b>{pageNo(id)}</b></div>
    <h2>{title} <em>{accent}</em></h2>
  </header>
);

/** Cùng cách chọn mục như trang đặc quyền, giữ nguyên văn bản trong từng mục. */
const FeaturePicker: React.FC<{
  id: string; eyebrow: string; title: string; accent: string; lead?: string;
  entries: readonly { title: string; body: string }[]; photos: readonly ThptPhoto[];
}> = ({ id, eyebrow, title, accent, lead, entries, photos }) => {
  const [selected, setSelected] = useState(0);
  return (
    <>
      <FeatureHeader id={id} eyebrow={eyebrow} title={title} accent={accent} photo={photos[selected]} />
      {lead && <p className="th-story-lead">{lead}</p>}
      <div className="th-pick" {...stopFlipProps}>
        {entries.map((entry, i) => {
          const panel = id + '-panel-' + i;
          const open = selected === i;
          return (
            <section key={entry.title}>
              <h3>
                <button type="button" aria-expanded={open} aria-disabled={open} aria-controls={panel}
                  onClick={() => setSelected(i)}>
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  {entry.title}
                  <ChevronRight size={18} aria-hidden="true" />
                </button>
              </h3>
              <p id={panel} hidden={!open}>{entry.body}</p>
            </section>
          );
        })}
      </div>
    </>
  );
};

const SectionGallery: React.FC<{ photos: ThptPhoto[] }> = ({ photos }) => (
  <figure className="th-editorial-gallery" style={{ gridTemplateColumns: photos.length > 1 ? `1.45fr repeat(${photos.length - 1}, minmax(0, 1fr))` : undefined }}>
    {photos.map((photo) => (
      <SafeImage key={photo.sourceUrl} src={photo.src} alt={photo.alt} style={{ objectPosition: photo.position }} />
    ))}
  </figure>
);

const CurriculumPage = () => {
  const [extended, setExtended] = useState(false);
  const plan = THPT_PROGRAM.curriculum;
  return (
    <div className="fb-leaf-node fb3d-page th-page th-editorial-page th-plan">
      <PageHead id="core-subjects" eyebrow={extended ? 'HỌC TĂNG CƯỜNG' : `GDPT 2018 · THAM KHẢO NĂM HỌC ${plan.year}`} title="Môn học" accent="và thời lượng" />
      <div className="th-plan-switch" role="group" aria-label="Xem kế hoạch học tập" {...stopFlipProps}>
        <button type="button" aria-pressed={!extended} onClick={() => setExtended(false)}>Khung chương trình</button>
        <button type="button" aria-pressed={extended} onClick={() => setExtended(true)}>Học tăng cường</button>
      </div>
      {extended ? (
        <>
          <EnglishHours />
          <section className="th-plan-box">
            <h3>Phần chung cho cả hai hướng <small>Tiết mỗi tuần</small></h3>
            {plan.shared.map(({ name, periods }) => <div key={name}>{name}<b>{periods}</b></div>)}
          </section>
          <div className="th-plan-pair">
            {plan.tracks.map(({ name, subjects }, i) => (
              <section key={name} className="th-plan-box">
                <h3>{i ? <Globe size={19} /> : <FlaskConical size={19} />}{name}</h3>
                {subjects.map(subject => <div key={subject}>{subject}<b>2</b></div>)}
              </section>
            ))}
          </div>
          <SectionGallery photos={[THPT_PHOTOS.core]} />
          <p className="th-plan-summary">Các tiết tăng cường giúp học sinh củng cố kiến thức, luyện giải bài và bồi dưỡng năng khiếu. Giờ tiếng Anh rèn nghe, nói, đọc, viết. Giờ kỹ năng sống giúp các em tự tin giao tiếp và hòa nhập.</p>
        </>
      ) : (
        <>
          <div className="th-plan-banner">
            <strong>{plan.annual}</strong><span>tiết mỗi năm học</span>
            <strong>{plan.weekly}</strong><span>tiết trung bình mỗi tuần</span>
            <small>Không tính các môn tự chọn</small>
          </div>
          <section className="th-plan-box">
            <h3>6 môn bắt buộc <small>Thời lượng</small></h3>
            <ul>{plan.required.map(({ name, periods, unit }) => (
              <li key={name} className={unit === 'tuần' ? 'th-weekly' : undefined}>
                {name}<b>{periods} tiết/{unit ?? 'năm'}</b>
              </li>
            ))}</ul>
          </section>
          <section className="th-plan-box th-plan-options">
            <h3>Môn lựa chọn <small>70 tiết/môn/năm</small></h3>
            {plan.electives.map(({group, subjects}) => <div key={group}><strong>{group}</strong><span>{subjects}</span></div>)}
          </section>
          <div className="th-plan-extras">
            {plan.activities.map(({name, periods}) => <div key={name}><strong>{periods} <small>tiết/năm</small></strong>{name}</div>)}
          </div>
          <p className="th-plan-summary">{plan.englishSummary} Trường còn tổ chức STEM, kỹ năng sống và các câu lạc bộ.</p>
        </>
      )}
      <PageFoot id="core-subjects" label="KẾ HOẠCH GIÁO DỤC" />
    </div>
  );
};

const EnglishHours = () => {
  const { weekly, native } = THPT_PROGRAM.curriculum.english;
  return (
    <div className="th-english-hours">
      <span>Tiếng Anh</span>
      <div><strong>{weekly}</strong><b>tiết/tuần</b></div>
      <div><strong>{native}</strong><b>tiết với giáo viên bản ngữ</b><small>trong tổng số {weekly} tiết/tuần</small></div>
    </div>
  );
};

function StudyPanels({ id, blocks }: { id: string; blocks: SectionBlock[] }) {
  const [selected, setSelected] = useState(0);
  return (
    <div className="th-pick th-study-panels" {...stopFlipProps}>
      {blocks.filter(b => b.items?.length).map(({label, items}, i) => {
        const open = i === selected;
        const panel = id + '-details-' + i;
        return (
          <section key={label}>
            <h3>
              <button type="button" aria-expanded={open} aria-controls={panel}
                onClick={() => setSelected(open ? -1 : i)}>
                <span>{String(i + 1).padStart(2, '0')}</span>{label}
                <ChevronRight size={17} aria-hidden="true" />
              </button>
            </h3>
            <ul id={panel} hidden={!open}>
              {items?.map(item => <li key={item}>{item}</li>)}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

function LifePage({ id }: { id: 'care' | 'clubs' }) {
  const care = id === 'care';
  const rows = care
    ? THPT_LIFE.care
    : THPT_LIFE.clubs.map(item => {
        const [title, body] = item.split(': ');
        return { title, body };
      });
  return (
    <div className="fb-leaf-node fb3d-page th-page th-feature th-day th-life-spread">
      <FeatureHeader id={id} eyebrow={care ? 'AN TÂM CHO PHỤ HUYNH' : 'ĐỜI SỐNG HỌC SINH'}
        title={care ? 'Quản lý, an toàn' : 'Câu lạc bộ'}
        accent={care ? '& bán trú' : '& ngoại khóa'}
        photo={care ? THPT_PHOTOS.care : THPT_PHOTOS.clubs} />
      <h3>{care ? 'Đồng hành cùng học sinh mỗi ngày' : 'Trải nghiệm thực tiễn theo sở thích'}</h3>
      <dl className={care ? 'th-care-summary' : undefined}>
        {rows.map(({ title, body }, i) => (
          <div key={title}>
            <dt><span aria-hidden="true">0{i + 1}</span>{title}</dt>
            <dd>{body}</dd>
          </div>
        ))}
      </dl>
      <PageFoot id={id} label={care ? 'QUẢN LÝ & AN TOÀN' : 'ĐỜI SỐNG HỌC SINH'} />
    </div>
  );
}

function AdmissionList({ heading, items, icons }: {
  heading: string; items: string[]; icons: typeof BookOpen[];
}) {
  return (
    <section className="th-entry-list">
      <h3>{heading}</h3>
      <ul>
        {items.map((item, i) => {
          const Icon = icons[i] ?? ClipboardList;
          return <li key={item}><Icon size={20} strokeWidth={1.7} aria-hidden="true" /><span>{item}</span></li>;
        })}
      </ul>
    </section>
  );
}

const stepIcons = [FilePenLine, Files, ClipboardCheck, Mail, School];

function CampusGallery({ study = false }: { study?: boolean }) {
  const id = study ? 'labs' : 'events';
  const panels = study
    ? THPT_CAMPUS
    : [THPT_PHOTOS.music, THPT_PHOTOS.sport].map(photo => ({ photo, title: photo.alt, detail: '' }));
  const inset = study ? THPT_PHOTOS.privilegeCampus : THPT_PHOTOS.languages;
  return (
    <div className="fb-leaf-node fb3d-page th-page th-day th-campus-gallery">
      <PageHead id={id} eyebrow={study ? 'KHÔNG GIAN HỌC TẬP' : 'ĐỜI SỐNG HỌC ĐƯỜNG'}
        title="Không gian" accent={study ? 'học tập và thực hành' : 'kết nối và trải nghiệm'} />
      <div className="th-campus-panels">
        {panels.map(({ photo, title, detail }, i) => (
          <figure key={photo.sourceUrl} className={study && i === 1 ? 'th-lab-triptych' : undefined}>
            {study && i === 1 ? (
              <>
                <SafeImage src="/brochure/ctech_official/p19_02.jpg" alt="Giá ống nghiệm trong phòng thí nghiệm" style={{ objectPosition: '67% 50%' }} />
                <SafeImage src="/brochure/ctech_official/p13_06.jpg" alt="Thực hành với bảng mạch điện" style={{ objectPosition: '59% 50%' }} />
                <SafeImage src="/brochure/ctech_official/p16_03.jpg" alt="Mô hình cơ thể người trong phòng thực hành" style={{ objectPosition: '91% 50%' }} />
              </>
            ) : (
              <SafeImage src={photo.src} alt={photo.alt} style={{ objectPosition: photo.position }} />
            )}
            {i === 0 && <SafeImage src={inset.src} alt={inset.alt}
              style={{ objectPosition: study ? '74% 50%' : '65% 45%' }} />}
            <figcaption>
              {title}
              {detail && <small>{detail}</small>}
            </figcaption>
          </figure>
        ))}
      </div>
      <PageFoot id={id} label={study ? 'KHÔNG GIAN HỌC TẬP' : 'ĐỜI SỐNG TẠI CAMPUS'} light />
    </div>
  );
}

const SectionPage: React.FC<{
  id: string;
  eyebrow: string;
  title: string;
  accent?: string;
  lead?: React.ReactNode;
  blocks: SectionBlock[];
  photos: [ThptPhoto, ThptPhoto?];
  footLabel: string;
}> = ({ id, eyebrow, title, accent, lead, blocks, photos, footLabel }) => {
  const visible = blocks.filter(b => b.items?.length);
  return (
    <div className={`fb-leaf-node fb3d-page th-page th-editorial-page th-section-${id} th-feature th-day`}>
      <FeatureHeader eyebrow={eyebrow} id={id} title={title} accent={accent ?? ''} photo={photos[0]} companion={photos[1]} />
      {lead && <p className="th-lead th-editorial-lead">{lead}</p>}
      {visible.length > 1 ? (
        <StudyPanels id={id} blocks={blocks} />
      ) : visible.map(({ label, items }) => (
        <section key={label} className="th-study-list">
          <h3>{label}</h3>
          <ol>
            {items?.map((item, i) => {
              const separator = id === 'career' ? ' · ' : ': ';
              const split = item.indexOf(separator);
              const grade = id === 'career' && split > 0;
              return (
                <li key={item}>
                  <span>{grade ? item.slice(0, split) : String(i + 1).padStart(2, '0')}</span>
                  <div>{grade ? item.slice(split + separator.length) : split > 0
                    ? <><strong>{item.slice(0, split + 1)}</strong>{item.slice(split + 1)}</> : item}</div>
                </li>
              );
            })}
          </ol>
        </section>
      ))}
      <PageFoot id={id} label={footLabel} />
    </div>
  );
};

const PROGRAM_ICONS = [BookOpen, FlaskConical, Globe, Compass];

type CourseTopic = { label: string; photo: ThptPhoto; rows: { title: string; body: string }[] };

function CourseBrowser({ id, name, topics, active, setActive }: {
  id: string; name: string; topics: CourseTopic[]; active: number;
  setActive: React.Dispatch<React.SetStateAction<number>>;
}) {
  const { rows, label } = topics[active];
  const swipe = useRef<{ x: number; y: number } | null>(null);
  return (
    <div className="th-course-browser"
      onPointerDown={e => {
        const scrollingText = (e.target as Element).closest('.th-reader-scroll .th-course-details');
          swipe.current = !scrollingText && e.isPrimary && e.pointerType === 'touch'
            ? { x: e.clientX, y: e.clientY } : null;
      }}
      onPointerCancel={() => { swipe.current = null; }}
      onPointerUp={e => {
        const start = swipe.current;
        swipe.current = null;
        if (!start) return;
        const dy = start.y - e.clientY;
        if (Math.abs(dy) > Math.max(24, Math.abs(start.x - e.clientX))) {
          setActive(i => Math.max(0, Math.min(topics.length - 1, i + Math.sign(dy))));
        }
      }}>
      <div className="th-course-choices" role="group" aria-label={name} {...stopFlipProps}>
        {topics.map((topic, i) => (
          <button key={topic.label} type="button" aria-pressed={i === active} aria-controls={id + '-topic'}
            onPointerEnter={e => {
              if (e.pointerType === 'mouse') setActive(i);
            }}
            onFocus={() => setActive(i)}
            onClick={() => setActive(i)}>
            <span>0{i + 1}</span>{topic.label}
          </button>
        ))}
      </div>
      <dl className="th-course-details" id={id + '-topic'} aria-live="polite" aria-label={label}>
        {rows.map(row => <div key={row.title}><dt>{row.title}</dt><dd>{row.body}</dd></div>)}
      </dl>
    </div>
  );
}

function PracticePage({ id }: { id: 'languages' | 'stem' }) {
  const [active, setActive] = useState(0);
  const languages = id === 'languages';
  const topics = languages ? THPT_PROGRAM.languages : THPT_PROGRAM.stemSkills;
  const stem = languages ? null : THPT_PROGRAM.stemSkills[active];
  const { weekly, native } = THPT_PROGRAM.curriculum.english;
  const name = languages ? 'Ngoại ngữ' : 'STEM & kỹ năng sống';
  return (
    <div className={`fb-leaf-node fb3d-page th-page th-feature th-day th-practice th-section-${id}`}>
      <FeatureHeader id={id} photo={topics[active].photo}
        eyebrow={languages ? 'NGOẠI NGỮ HỘI NHẬP' : 'STEM & KỸ NĂNG SỐNG'}
        title={stem?.title ?? 'Tự tin giao tiếp'}
        accent={stem?.accent ?? 'bằng ngoại ngữ'} />
      <div className="th-practice-band">
        {languages ? (
          <>
            <div><strong>{weekly}</strong><span>tiết tiếng Anh<br />mỗi tuần</span></div>
            <div><small>Trong đó</small><strong>{native}</strong><span>tiết với giáo viên<br />bản ngữ</span></div>
          </>
        ) : (
          <p>{stem?.lead}</p>
        )}
      </div>
      <CourseBrowser id={id} name={name} topics={topics} active={active} setActive={setActive} />
      <PageFoot id={id} label={languages ? 'NGOẠI NGỮ' : 'STEM & KỸ NĂNG'} />
    </div>
  );
}

const ComboPage: React.FC<{ index: number; onOverview: () => void }> = ({ index, onOverview }) => {
  const combo = THPT_COMBOS[index];
  const id = `combo-${index}`;
  const [active, setActive] = useState(0);
  const topics = [
    { label: 'Kiến thức & kỹ năng', ...combo.subjects },
    { label: 'Trải nghiệm thực hành', ...combo.activities },
    { label: 'Định hướng tương lai', ...combo.careerPaths },
  ];
  const { photo } = topics[active];
  const [title, subtitle] = combo.name.split(' & ');
  return (
    <div className="fb-leaf-node fb3d-page th-page th-combo-page th-day">
      <header className="th-course-photo">
        <SafeImage key={photo.sourceUrl} src={photo.src} alt={photo.alt} style={{ objectPosition: photo.position }} />
        <button type="button" onClick={onOverview} {...stopFlipProps}>
          <ArrowLeft size={15} /> Các nhóm chương trình
        </button>
        <h2>
          <span aria-hidden="true">0{index + 1}</span>
          <span>{title}{subtitle && <> &amp; <em>{subtitle}</em></>}</span>
        </h2>
      </header>
      <p className="th-course-intro">{combo.benefit}</p>
      <CourseBrowser id={id} name={combo.name} topics={topics} active={active} setActive={setActive} />
      <PageFoot id={id} label="4 NHÓM CHƯƠNG TRÌNH" />
    </div>
  );
};

/* ------------------------------------------------------------------------ */

// Some Georgia versions give the tone mark its own advance width.
// Check each face used by the book before choosing a font for the whole spread.
function canUseVietnameseGeorgia() {
  if (typeof document === 'undefined') return false;
  const ctx = document.createElement('canvas').getContext('2d');
  if (!ctx) return false;
  const vowels = 'âăêôơưÂĂÊÔƠƯ';
  for (const style of ['normal', 'bold', 'italic', 'italic bold']) {
    ctx.font = style + ' 64px Georgia, monospace';
    const width = (text: string) => ctx.measureText(text).width;
    if (width('W') === width('i')) return false;
    for (const vowel of vowels) {
      const base = width(vowel);
      for (const tone of ['\u0300', '\u0301', '\u0309', '\u0303', '\u0323']) {
        if (Math.abs(width((vowel + tone).normalize('NFC')) - base) > 1) return false;
      }
    }
  }
  return true;
}

export const SalekitThptFlipbook: React.FC = () => {
  const [useGeorgia] = useState(canUseVietnameseGeorgia);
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

  const [compactViewport, setCompactViewport] = useState<boolean>(
    () => typeof window !== 'undefined' && window.matchMedia(COMPACT_QUERY).matches,
  );
  const [tabletSingle, setTabletSingle] = useState(false);
  const isCompact = compactViewport || tabletSingle;
  const [readingMode, setReadingMode] = useState<'auto' | 'fit' | 'large'>('auto');
  const [pageSpace, setPageSpace] = useState({ width: 384, height: 470 });
  const fitScale = Math.min(pageSpace.width / COMPACT_PAGE_W, pageSpace.height / COMPACT_PAGE_H);
  const shortScreen = pageSpace.height < 410 && pageSpace.width > pageSpace.height;

  const [spreadScale, setSpreadScale] = useState<number | null>(() =>
    typeof window !== 'undefined' && window.matchMedia(COMPACT_QUERY).matches ? null : computeSpreadScale(false),
  );
  const spreadScaleRef = useRef<number>(spreadScale ?? 1);
  const isScaledSpread = !isCompact && spreadScale !== null;
  const [showSwipeHint, setShowSwipeHint] = useState<boolean>(false);

  const [vrReady, setVrReady] = useState<boolean>(false);
  const [vrRect, setVrRect] = useState<{ top: number; left: number; width: number; height: number } | null>(null);
  const [currentPage, setCurrentPage] = useState<number>(0);
  // Keep the live VR overlay aligned to a fully visible page.
  const enlarged = isCompact && currentPage !== VR_IDX &&
    (readingMode === 'large' || (readingMode === 'auto' && shortScreen));
  const compactScale = enlarged
    ? shortScreen ? Math.min(1.3, pageSpace.width / COMPACT_PAGE_W) : Math.max(1, fitScale * 1.45)
    : fitScale;
  const panPage = enlarged && !shortScreen;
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
    const tablet = window.matchMedia(TABLET_QUERY);
    const onChange = () => {
      setCompactViewport(mq.matches);
      setTabletSingle(false);
      setReadingMode('auto');
      setZoomed(false);
    };
    mq.addEventListener('change', onChange);
    tablet.addEventListener('change', onChange);
    return () => {
      mq.removeEventListener('change', onChange);
      tablet.removeEventListener('change', onChange);
    };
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
      setPageSpace(prev => prev.width === w && prev.height === h ? prev : { width: w, height: h });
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

  useEffect(() => {
    if (isCompact) stageRef.current?.scrollTo(0, 0);
  }, [currentPage, isCompact, compactScale]);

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
      if (target?.closest('button, a, input, select, iframe, [role="button"], .ux-map-wrap, .fb3d-toc-inner, .th-roadmap, .th-course-browser')) {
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

  const jumpTo = (target: number) => {
    const pf = pfRef.current;
    if (!pf) return;
    pf.turnToPage(target);
    setCurrentPage(target);
    setSingleSide(target % 2 === 0 ? 'left' : 'right');
    setIsBookMoving(false);
    setShowTocDrawer(false);
  };

  const flipNext = useCallback(() => {
    const pf = pfRef.current;
    if (!pf) return;
    const step = isCompact ? 1 : 2;
    if (pf.getCurrentPageIndex() + step >= TOTAL_PAGES) return;
    setIsBookMoving(true);
    triggerFlipNext(pf);
  }, [isCompact, triggerFlipNext]);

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
    if (!isCompact || panPage || e.touches.length !== 1) {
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
    if (!isCompact || panPage || isPinchZoomed() || !start || start.ignore || e.changedTouches.length !== 1) return;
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
    if (!isCompact || panPage || isPinchZoomed() || Date.now() - lastTouchEndRef.current < 700) return;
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
  const atEnd = isCompact ? currentPage >= TOTAL_PAGES - 1 : spreadLeftIdx + 2 >= TOTAL_PAGES;
  const activeSlidePageNum =
    slideMode === 'single'
      ? Math.min(TOTAL_PAGES, spreadLeftIdx + 1 + (singleSide === 'right' ? 1 : 0))
      : null;
  const displayPageLabel = isCompact
    ? `Trang ${String(currentPage + 1).padStart(2, '0')} / ${TOTAL_PAGES}`
    : isPresenting && slideMode === 'single' && activeSlidePageNum !== null
      ? `Slide ${String(activeSlidePageNum).padStart(2, '0')} / ${TOTAL_PAGES}`
      : spreadLeftIdx + 1 === TOTAL_PAGES
        ? `Trang ${TOTAL_PAGES} / ${TOTAL_PAGES}`
        : `Trang ${String(spreadLeftIdx + 1).padStart(2, '0')}–${String(Math.min(TOTAL_PAGES, spreadLeftIdx + 2)).padStart(2, '0')} / ${TOTAL_PAGES}`;

  const canGoPrev =
    isPresenting && slideMode === 'single'
      ? !(spreadLeftIdx === 0 && singleSide === 'left')
      : currentPage > 0;
  const canGoNext =
    isPresenting && slideMode === 'single'
      ? (activeSlidePageNum ?? 1) < TOTAL_PAGES
      : !atEnd;

  const zoomLabel = tabletSingle ? 'Xem hai trang' : enlarged || zoomed ? 'Thu nhỏ' : 'Phóng to';
  const info = THPT_INFO;
  const contact = info.contact;

  return (
    <div
      className={`fb3d-app-shell th-book ${useGeorgia ? 'th-georgia' : ''} ${isCompact ? 'th-single' : ''} ${isFullscreen || isPresenting ? 'is-fullscreen' : ''} ${isPresenting ? 'is-presenting' : ''} ${isPresenting && laserOn ? 'has-laser' : ''}`}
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
          <Link to="/" className="fb3d-icon-btn" title="Về trang tổng quan" aria-label="Về trang tổng quan">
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
          <button type="button" className="fb3d-icon-btn" aria-label="Mục lục" onClick={() => setShowTocDrawer((v) => !v)}>
            <List size={16} />
            <span>Mục lục</span>
          </button>
          <button type="button" className="fb3d-icon-btn th-reader-zoom"
            disabled={compactViewport && currentPage === VR_IDX}
            aria-pressed={enlarged || tabletSingle || zoomed}
            aria-label={zoomLabel}
            title={zoomLabel}
            onClick={() => {
              if (compactViewport) setReadingMode(enlarged ? 'fit' : 'large');
              else if (window.matchMedia(TABLET_QUERY).matches) setTabletSingle(v => !v);
              else setZoomed(v => !v);
              setShowSwipeHint(false);
            }}>
            {enlarged || tabletSingle || zoomed ? <ZoomOut size={18} /> : <ZoomIn size={18} />}
          </button>
          {!isCompact && (
            <>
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
              <SafeImage className="tq-logo th-tq-logo" src={THPT_COVER_LOGO} alt={`Logo ${info.shortName}`} />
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
                const isCurrent = isCompact
                  ? item.pageIdx === currentPage
                  : isPresenting && activeSlidePageNum !== null
                    ? item.pageIdx === activeSlidePageNum - 1
                    : item.pageIdx === spreadLeftIdx || item.pageIdx === spreadLeftIdx + 1;
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`tq-jump ${isCurrent ? 'active' : ''}`}
                    onClick={() => jumpTo(item.pageIdx)}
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
        className={`fb3d-stage${enlarged ? ' th-reader-scroll' : ''}`}
        onTouchCancel={() => { touchStartRef.current = null; }}
        onTouchStart={onStageTouchStart}
        onTouchEnd={onStageTouchEnd}
        onClick={onStageClick}
      >
        {isCompact && !enlarged && pageSpace.height - COMPACT_PAGE_H * compactScale > 100 && showSwipeHint && (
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
                <SafeImage src={THPT_PHOTOS.cover.src} alt={THPT_PHOTOS.cover.alt} style={{ objectPosition: THPT_PHOTOS.cover.position }} loading="eager" />
              </div>
              <div className="fb3d-cover-content">
                <div className="th-cover-logo">
                  <SafeImage src={THPT_COVER_LOGO} alt="Logo THPT Hà Nội" loading="eager" />
                </div>
                <h1 className="th-cover-name">{(info.officialName ?? info.name).toLocaleUpperCase('vi-VN')}</h1>
                {info.slogan ? (
                  <p className="th-cover-slogan">{info.slogan.split(' – ').map((line, i) =>
                    i ? <em key={line}>{line}</em> : line)}</p>
                ) : null}
                <div className="th-cover-statistics">
                  <div className="th-cover-stat"><strong>30<small>năm</small></strong><span>Bề dày lịch sử</span></div>
                  <div className="th-cover-stat"><strong>22.000<small>m²</small></strong><span>Campus<br />Trong lòng Đại học</span></div>
                  <div className="th-cover-stat"><strong>500<span>+</span></strong><span>Doanh nghiệp<br />đối tác</span></div>
                  <div className="th-cover-stat"><strong>5</strong><span>Giỏi Toàn Diện<br />Văn - Thể - Kỹ</span></div>
                </div>
                <div className="fb3d-cover-hint">Kéo góc trang, vuốt hoặc bấm mũi tên để lật sách →</div>
              </div>
              <div className="fb3d-page-foot light" style={{ position: 'relative', zIndex: 2 }}>
                <span>{info.shortName.toUpperCase()}</span>
                <span>TRANG {pageNo('cover')} / {TOTAL_PAGES}</span>
              </div>
            </div>

            {/* ===== GIỚI THIỆU — NGUỒN WEBSITE CHÍNH THỨC ===== */}
            <div className="fb-leaf-node fb3d-page th-page th-feature th-intro-page th-day">
              <header className="th-intro-opening">
                <div className="th-feature-line"><span>TRƯỜNG THPT HÀ NỘI · TỪ NĂM 1997</span><b>{pageNo('overview')}</b></div>
                <div className="th-intro-spread">
                  <h2>{THPT_INTRODUCTION.headline} <em>{THPT_INTRODUCTION.headlineAccent}</em></h2>
                  <div className="th-intro-arch">
                    <SafeImage src={THPT_PHOTOS.introPractice.src} alt={THPT_PHOTOS.introPractice.alt} />
                  </div>
                </div>
              </header>
              <p className="th-intro-lead">{THPT_INTRODUCTION.lead}</p>
              <div className="th-intro-facts">
                {THPT_INTRODUCTION.pillars.map((item, i) => (
                  <div key={item.value}>
                    <b aria-hidden="true">0{i + 1}</b>
                    <strong>{item.value}</strong>
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>
              <section className="th-intro-campus">
                <figure>
                  <SafeImage src={THPT_PHOTOS.introCampus.src} alt={THPT_PHOTOS.introCampus.alt} />
                  <figcaption>Không gian đại học<br /><strong>ngay từ bậc THPT</strong></figcaption>
                </figure>
                <div>
                  <h3>{THPT_INTRODUCTION.campusTitle}</h3>
                  <p>{THPT_INTRODUCTION.campusBody}</p>
                </div>
              </section>
              <PageFoot id="overview" label="TRUYỀN THỐNG & TƯƠNG LAI" />
            </div>

            {/* Giữ ID foreword để các liên kết cũ tiếp tục trỏ đúng trang 03.
                Phần giới thiệu có nguồn thay lời ngỏ A8 đang chờ duyệt; không gán lời cho BGH. */}
            <div className="fb-leaf-node fb3d-page th-page th-feature th-story-page th-day">
              <FeaturePicker eyebrow="CÂU CHUYỆN NHÀ TRƯỜNG" id="foreword"
                title={THPT_INTRODUCTION.storyTitle} accent={THPT_INTRODUCTION.storyAccent}
                lead={THPT_INTRODUCTION.storyLead} entries={THPT_INTRODUCTION.stories}
                photos={[THPT_PHOTOS.story, THPT_PHOTOS.technology, THPT_PHOTOS.posterCulture]} />
              <PageFoot id="foreword" label="HỌC TẬP · TRẢI NGHIỆM · TRƯỞNG THÀNH" />
            </div>

            {/* ===== MỤC LỤC ===== */}
            <div className="fb-leaf-node fb3d-page tc2-page th-toc-page">
              <SafeImage className="th-toc-photo" src={THPT_PHOTOS.cover.src} alt="" />
              <div className="tc2-head">
                <span className="tc2-kicker">CẨM NANG {info.shortName.toUpperCase()}</span>
                <h2 className="tc2-title">Mục lục</h2>
                <span className="tc2-rule" aria-hidden="true" />
              </div>

              <div className="fb3d-toc-inner tc2-list" {...stopFlipProps}>
                {TOC_ITEMS.slice(0, 9).map((it) => (
                  <button key={it.id} type="button" className="tc2-row" onClick={() => jumpTo(it.pageIdx)}>
                    <span className="tc2-num">{it.pageNum}</span>
                    <span className="tc2-label">{it.label}</span>
                    <ChevronRight className="tc2-arrow" size={15} />
                  </button>
                ))}
                <div className="tc2-extra">
                  {TOC_ITEMS.slice(9).map((it) => (
                    <button key={it.id} type="button" className="tc2-chip" onClick={() => jumpTo(it.pageIdx)}>
                      <span className="tc2-chip-num">{it.pageNum}</span>
                      <span>{it.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <PageFoot id="toc" label="BẤM VÀO MỤC ĐỂ LẬT TRANG" />
            </div>

            {/* ===== LỊCH SỬ & HỆ SINH THÁI GIÁO DỤC ===== */}
            <div className="fb-leaf-node fb3d-page th-page th-feature th-history-page th-day">
              <FeatureHeader eyebrow="LỊCH SỬ & HỆ SINH THÁI GIÁO DỤC" id="ecosystem" title="Từ nền tảng 1997" accent="đến hành trình mới" photo={THPT_PHOTOS.history} />
              <div className="th-history-intro">
                <strong>{THPT_HISTORY.heroTitle}</strong>
                <span>{THPT_HISTORY.heroBody}</span>
              </div>
              <ol className="th-history-timeline">
                {THPT_HISTORY.milestones.map((item) => (
                  <li key={item.year}>
                    <span>{item.year}</span>
                    <div><h3>{item.title}</h3><p>{item.body}</p></div>
                  </li>
                ))}
              </ol>
              <section className="th-history-ecosystem" aria-label="Các hướng học tiếp trong hệ sinh thái giáo dục">
                <div className="th-history-school">

                  <div><strong>THPT HÀ NỘI</strong><p>{THPT_HISTORY.pathwayIntro}</p></div>
                </div>
                <div className="th-history-pathways">
                  {THPT_HISTORY.pathways.map((path) => (
                    <article key={path.name}>

                      <div><span>{path.level}</span><h3>{path.name}</h3></div>
                      <p>{path.body}</p>
                    </article>
                  ))}
                </div>
              </section>
              <PageFoot id="ecosystem" label="TRUYỀN THỐNG & KẾT NỐI GIÁO DỤC" />
            </div>

            <div className="fb-leaf-node fb3d-page th-page th-feature th-mission-page">
              <FeatureHeader id="mission" eyebrow="ĐỊNH HƯỚNG PHÁT TRIỂN" title="Sứ mệnh" accent="& Tầm nhìn" photo={THPT_PHOTOS.mission} />
              <div className="th-mission-panels">
                <article><h3>Sứ mệnh</h3><p>{THPT_PROGRAM.mission}</p></article>
                <article><h3>Tầm nhìn</h3><p>{THPT_PROGRAM.vision}</p></article>
              </div>
              <section className="th-development-goals" aria-labelledby="th-development-title">
                <div className="th-development-head">
                  <span className="th-development-count" aria-hidden="true">05</span>
                  <h3 id="th-development-title">Mục tiêu phát triển <span>toàn diện</span></h3>
                </div>
                <ul className="th-development-grid">
                  {THPT_PROGRAM.coreValues.map((value, i) => (
                    <li key={value}><span aria-hidden="true">0{i + 1}</span>{value}</li>
                  ))}
                </ul>
              </section>
              <PageFoot id="mission" label="SỨ MỆNH · TẦM NHÌN" />
            </div>

            <div className="fb-leaf-node fb3d-page th-page th-feature th-why-page th-day">
              <FeaturePicker id="why" eyebrow="LÝ DO LỰA CHỌN" title="Vì sao chọn" accent={info.shortName}
                entries={THPT_PROGRAM.whyReasons}
                photos={[THPT_PHOTOS.why, THPT_PHOTOS.stem, THPT_PHOTOS.international, THPT_PHOTOS.guidance, THPT_PHOTOS.sport]} />
              <PageFoot id="why" label="VÌ SAO CHỌN" />
            </div>

            <div className="fb-leaf-node fb3d-page th-page th-editorial-page th-model-page th-day">
              <PageHead id="model" eyebrow="MÔ HÌNH GIÁO DỤC" title="Văn hóa + Kỹ năng" accent="+ Hướng nghiệp" />
              <CampusModel />
              <PageFoot id="model" label="MÔ HÌNH GIÁO DỤC" />
            </div>

            <PrivilegesPage id="privileges-campus" start={0} end={5} photo={THPT_PHOTOS.privilegeCampus} />
            <PrivilegesPage id="privileges-future" start={5} end={THPT_PRIVILEGES.items.length} photo={THPT_PHOTOS.privilegeFuture} />

            {/* ===== LỘ TRÌNH LỚP 10 → 12 ===== */}
            <div className="fb-leaf-node fb3d-page th-page th-journey-page th-day">
              <PageHead eyebrow="LỘ TRÌNH 3 NĂM" id="journey" title="Hành trình" accent="Lớp 10 → 12" />
              <ThptJourney />
              <PageFoot id="journey" label="LỘ TRÌNH LỚP 10 → 12" />
            </div>

            <StudentPortrait />

            <CampusGallery study />
            <CampusGallery />

            {/* ===== BẢN ĐỒ CAMPUS (dùng chung CTECH) ===== */}
            <div className="fb-leaf-node fb3d-page th-page th-editorial-page">
              <PageHead id="campus-map" eyebrow={`CAMPUS · ${THPT_SHARED_CAMPUS.area}`} title="Khám phá" accent={THPT_SHARED_CAMPUS.buildings} />
              <p className="fb3d-subnote">Chạm từng tòa nhà trên bản đồ để xem ảnh thực tế và tiện ích bên trong.</p>
              <CampusMapInteractive onGoVr={() => jumpTo(VR_IDX)} />
              <PageFoot id="campus-map" label="SƠ ĐỒ CAMPUS" />
            </div>

            {/* ===== VR TOUR 360 ===== */}
            <div className="fb-leaf-node fb3d-page fb3d-vr-page th-vr">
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

            {/* ===== ĐỐI TÁC TRONG NƯỚC (dùng chung CTECH) ===== */}
            <div className="fb-leaf-node fb3d-page th-page th-editorial-page">
              <PageHead id="partners-domestic" eyebrow={`MẠNG LƯỚI ${THPT_SHARED_CAMPUS.partners} ĐỐI TÁC · HỆ SINH THÁI CTECH`} title="Doanh nghiệp" accent="trong nước & FDI" />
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
                  <p>Khi tham quan doanh nghiệp đối tác của CTECH, học sinh được trực tiếp quan sát quy trình sản xuất và cách các bộ phận phối hợp để tạo ra sản phẩm.</p>
                </div>
              </div>
              <PageFoot id="partners-domestic" label="ĐỐI TÁC DOANH NGHIỆP" />
            </div>

            {/* ===== ĐỐI TÁC QUỐC TẾ (dùng chung CTECH) ===== */}
            <div className="fb-leaf-node fb3d-page th-page th-editorial-page">
              <PageHead id="partners-intl" eyebrow="HỢP TÁC TOÀN CẦU · HỆ SINH THÁI CTECH" title="Đối tác quốc tế" accent="& học viện liên kết" />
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

            <div className="fb-leaf-node fb3d-page th-page th-program-hub">
              <PageHead id="program-opener" eyebrow="KHÁM PHÁ CHƯƠNG TRÌNH THPT" title="4 nhóm" accent="chương trình học" />
              <ThptProgramHub onOpen={(index) => jumpTo(pageIdx(`combo-${index}`))} />
              <button type="button" className="th-book-link th-book-link-light" onClick={() => jumpTo(pageIdx('core-subjects'))} {...stopFlipProps}>
                <BookOpen size={16} aria-hidden="true" /> Môn học và 2 hướng tăng cường <ArrowRight size={15} aria-hidden="true" />
              </button>
              <PageFoot id="program-opener" label="CHƯƠNG TRÌNH HỌC" light />
            </div>

            <CurriculumPage />

            {/* ===== TỔ HỢP MÔN LỰA CHỌN ===== */}
            {THPT_COMBOS.map((_, i) => (
              <ComboPage key={`combo-${i}`} index={i} onOverview={() => jumpTo(pageIdx('program-opener'))} />
            ))}

            <PracticePage id="languages" />
            <PracticePage id="stem" />

            {/* ===== HƯỚNG NGHIỆP ===== */}
            <SectionPage
              id="career"
              photos={[{ src: "/brochure/pdf_library/p36_01.jpg", sourceUrl: "/brochure/pdf_library/p36_01.jpg", alt: "Buổi trao đổi với học sinh", position: "50% 45%" }]}
              eyebrow="HƯỚNG NGHIỆP THỰC TẾ"
              title="Khám phá nghề"
              accent="từ lớp 10"
              lead="Hệ sinh thái UTECH – CTECH với 7 khoa chuyên ngành mở ra cơ hội tìm hiểu nhiều lĩnh vực. Học sinh có thể thử sức trước khi quyết định chọn ngành."
              blocks={[
                {
                  code: 'B7',
                  label: 'Ba năm tìm hiểu nghề phù hợp',
                  items: THPT_PROGRAM.careerGuidance,
                },
              ]}
              footLabel="HƯỚNG NGHIỆP"
            />

            {/* ===== SAU LỚP 12 ===== */}
            <SectionPage
              id="after12"
              photos={[
                { src: '/brochure/pdf_library/p37_02.jpg', sourceUrl: '/brochure/pdf_library/p37_02.jpg', alt: 'Giao lưu với giáo viên nước ngoài', position: '50% 40%' },
                { src: '/brochure/ctech_graduation_commit.jpg', sourceUrl: '/brochure/ctech_graduation_commit.jpg', alt: 'Sinh viên tung mũ trong ngày tốt nghiệp', position: '70% 95%' },
              ]}
              eyebrow="LỘ TRÌNH SAU LỚP 12"
              title="Ba hướng đi"
              accent="sau tốt nghiệp"
              lead={<><strong>100%</strong><span>học sinh THPT Hà Nội có cơ hội chuyển tiếp vững chắc lên đại học, cao đẳng hoặc đi du học theo điều kiện tuyển sinh của từng chương trình.</span></>}
              blocks={[
                { code: 'B7', label: 'Đặc quyền hướng nghiệp từ lớp 10', items: THPT_PROGRAM.afterGrade12 },
              ]}
              footLabel="LỘ TRÌNH SAU LỚP 12"
            />

            <LifePage id="care" />
            <LifePage id="clubs" />

            {/* Giữ trọn bộ poster cũ; ảnh mới được ghép thành các trang kế tiếp. */}
            {THPT_POSTERS.map((poster, i) => (
              <div key={poster.src} className={`fb-leaf-node fb3d-page th-page th-legacy-poster th-legacy-${poster.tone}`}>
                <SafeImage className="th-legacy-art" src={poster.src} alt={poster.alt} />
                <h2 className="th-legacy-title">
                  {poster.lines.map((line) => (
                    <span key={line.text} className={`th-legacy-line th-legacy-line-${line.kind}`}>{line.text}</span>
                  ))}
                </h2>
                <PageFoot id={`poster-${i}`} label={poster.footLabel} />
              </div>
            ))}

            {THPT_PHOTO_COLLAGES.map((page) => (
              <div key={page.id} className={`fb-leaf-node fb3d-page th-page th-legacy-poster th-legacy-${page.tone} th-photo-collage`}>
                <h2 className="th-legacy-title">
                  {page.lines.map((line, i) => (
                    <span key={line} className={`th-legacy-line th-legacy-line-${i === 0 ? 'strong' : 'span'}`}>{line}</span>
                  ))}
                </h2>
                <div className="th-collage-photos" role="group" aria-label={page.title}>
                  {page.photos.map((photo) => (
                    <figure key={photo.sourceUrl}>
                      <SafeImage src={photo.src} alt={photo.alt} style={{ objectPosition: photo.position }} />
                    </figure>
                  ))}
                </div>
                <PageFoot id={page.id} label={page.title.toLocaleUpperCase('vi-VN')} />
              </div>
            ))}

            <div className="fb-leaf-node fb3d-page th-page th-editorial-page th-admission-page th-day th-feature">
              <FeatureHeader eyebrow="TUYỂN SINH LỚP 10 · 2027–2028" id="admission" title="Chỉ tiêu &" accent="phương thức" photo={THPT_PHOTOS.posterFriends} />
              <div className="th-stat-ribbon">
                {THPT_ADMISSION.quota.map(({ value, label }) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}
              </div>
              <AdmissionList heading="Đối tượng và điều kiện dự tuyển" items={THPT_ADMISSION.eligibility}
                icons={[GraduationCap, CalendarCheck, MapPinned]} />
              <AdmissionList heading="Phương thức xét tuyển" items={THPT_ADMISSION.methods}
                icons={[NotebookText, FileCheck2]} />
              <div className="th-page-actions" {...stopFlipProps}>
                <button type="button" className="th-book-link" onClick={() => jumpTo(pageIdx('documents'))}><ClipboardList size={16} /> Xem hồ sơ cần nộp</button>
                <button type="button" className="th-book-link" onClick={() => jumpTo(pageIdx('registration'))}>Các bước đăng ký <ArrowRight size={16} /></button>
              </div>
              <PageFoot id="admission" label="TUYỂN SINH LỚP 10" />
            </div>

            <div className="fb-leaf-node fb3d-page th-page th-editorial-page th-documents-page">
              <PageHead eyebrow="TUYỂN SINH LỚP 10" id="documents" title="Hồ sơ &" accent="mốc thời gian" />
              {THPT_ADMISSION.timeline.map(({ label, date }) => (
                <div className="th-date-banner" key={label}>
                  <CalendarDays size={26} aria-hidden="true" /><div><span>{label}</span><strong>{date}</strong></div>
                </div>
              ))}
              <AdmissionList heading={THPT_ADMISSION.documents.length + ' mục cần chuẩn bị'} items={THPT_ADMISSION.documents}
                icons={[FilePenLine, ScrollText, GraduationCap, BookOpen, IdCard, Camera, House, KeyRound]} />
              <AdmissionList heading="Bổ sung theo từng trường hợp" items={THPT_ADMISSION.additionalDocuments}
                icons={[FileBadge, Award, Landmark]} />
              <button type="button" className="th-book-link" onClick={() => jumpTo(pageIdx('registration'))} {...stopFlipProps}>
                Xem quy trình đăng ký <ArrowRight size={15} />
              </button>
              <PageFoot id="documents" label="HỒ SƠ & THỜI GIAN" />
            </div>

            <div className="fb-leaf-node fb3d-page th-page th-editorial-page th-registration-page">
              <PageHead eyebrow="TUYỂN SINH LỚP 10 · 2027–2028" id="registration" title="5 bước" accent="đăng ký xét tuyển" />
              <ol className="th-apply-path">
                {THPT_ADMISSION.registrationSteps.map(({ title, body }, i) => {
                  const Icon = stepIcons[i] ?? ClipboardList;
                  return (
                    <li key={title}>
                      <span aria-hidden="true"><Icon size={24} /></span>
                      <div>
                        <h3><b>Bước {i + 1}</b>{title}</h3>
                        <p>{body}</p>
                      </div>
                    </li>
                  );
                })}
              </ol>
              <PublishedList code="C6" items={THPT_ADMISSION.applicationDetails} label="Giờ nhận hồ sơ, cổng nộp và lịch tuyển sinh chi tiết" />
              <div className="th-consult-row" {...stopFlipProps}>
                <div><strong>Hỗ trợ chuẩn bị hồ sơ</strong><span>Đăng ký tư vấn hoặc gọi {contact.hotline}.</span></div>
                <a href={contact.registerUrl} target="_blank" rel="noreferrer" className="th-book-link">Tư vấn tuyển sinh <ExternalLink size={13} /></a>
              </div>
              <PageFoot id="registration" label="QUY TRÌNH XÉT TUYỂN" />
            </div>

            <div className="fb-leaf-node fb3d-page th-page th-editorial-page th-commitments-page th-day th-feature">
              <FeatureHeader eyebrow="DÀNH CHO PHỤ HUYNH" id="commitments" title="Cùng con" accent="chọn trường" photo={THPT_PHOTOS.privilegeFuture} />
              <div className="cm-grid">
                {[
                  ['Sở thích', 'Môn học nào khiến con muốn tìm hiểu thêm sau giờ học?'],
                  ['Ngoại ngữ', 'Con muốn dùng ngoại ngữ để trò chuyện, đọc sách hay chuẩn bị đi du học?'],
                  ['Công nghệ', 'Nếu được tự làm một sản phẩm trong giờ STEM, con muốn thử làm gì?'],
                  ['Kỹ năng', 'Khi làm việc nhóm, con thích lên ý tưởng, tổ chức hay trình bày?'],
                  ['Thể chất', 'Môn thể thao nào con muốn tập đều đặn cùng bạn bè?'],
                  ['Hướng nghiệp', 'Nếu có một ngày theo chân người làm nghề, con muốn gặp ai và hỏi điều gì?'],
                ].map(([title, question], i) => (
                  <article key={title} className="cm-card">
                    <div className="cm-card-top"><strong>{title}</strong><span className="cm-card-num">0{i + 1}</span></div>
                    <p>{question}</p>
                  </article>
                ))}
              </div>
              <div className="cm-cta-row" {...stopFlipProps}>
                <a href={contact.registerUrl} target="_blank" rel="noreferrer" className="cm-cta-btn">
                  <span>ĐĂNG KÝ TƯ VẤN NGAY</span>
                  <ArrowRight size={15} />
                </a>
              </div>
              <PageFoot id="commitments" label="ĐỒNG HÀNH CÙNG CON" />
            </div>

            {/* ===== BÌA SAU ===== */}
            <div className="fb-leaf-node fb3d-page fb3d-cover back bk-cover-v2 th-back-cover">
              <div className="bk-top-head">
                <SafeImage className="th-closing-photo" src="/brochure/ctech_official/p28_01.jpg" alt="Nhóm học sinh cùng hướng về phía trước" />
                <div className="bk-emblem th-bk-emblem">
                  <SafeImage src={THPT_COVER_LOGO} alt={`Logo ${info.shortName}`} />
                </div>
                <h2>Sẵn sàng đồng hành <em>cùng tương lai của con.</em></h2>
              </div>

              <div className="th-contact-card" {...stopFlipProps}>
                <div><MapPin size={20} aria-hidden="true" /><span><strong>Địa chỉ trường</strong>{contact.address}</span></div>
                <a href={`tel:${contact.hotline.replace(/\s/g, '')}`}><Phone size={20} aria-hidden="true" /><span><strong>Hotline</strong>{contact.hotline}</span></a>
                <a href={`mailto:${contact.email}`}><Mail size={20} aria-hidden="true" /><span><strong>Email</strong>{contact.email}</span></a>
                <a href={contact.website} target="_blank" rel="noreferrer"><Globe size={20} aria-hidden="true" /><span><strong>Website</strong>{new URL(contact.website).hostname}</span></a>
                <a href={contact.fanpage} target="_blank" rel="noreferrer"><Users size={20} aria-hidden="true" /><span><strong>Fanpage</strong>Trường THPT Hà Nội</span></a>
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

          <button type="button" className="fb3d-hud-btn" aria-label="Mục lục" onClick={() => setShowTocDrawer((v) => !v)} title="Mục lục">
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

          <button type="button" onClick={flipNext} disabled={atEnd} title="Trang tiếp">
            <ChevronRight size={16} />
          </button>
          <button type="button" onClick={() => jumpTo(TOTAL_PAGES - 1)} disabled={atEnd} title="Trang cuối">
            <ChevronsRight size={16} />
          </button>
        </div>
      </footer>
    </div>
  );
};
