import React from 'react';
import {
  Laptop,
  Code2,
  Palette,
  Car,
  Cpu,
  Bot,
  Gauge,
  Zap,
  Cog,
  Wrench,
  Briefcase,
  TrendingUp,
  Truck,
  Megaphone,
  Clapperboard,
  Plane,
  UtensilsCrossed,
  HeartPulse,
  Stethoscope,
  Sparkles,
  FlaskConical,
  Globe2,
  MessageSquare,
  BookOpenCheck,
  Languages,
  Compass,
  Sprout,
  PenTool,
  Building2,
  HardHat,
  GraduationCap,
  PlugZap,
  HandHeart,
  Sliders,
  Award,
  Layers,
  ShieldCheck,
  Building,
  Users,
  Calendar,
  Flag,
  PartyPopper,
  Wallet,
  FileCheck2,
  ArrowRight,
  ClipboardCheck,
  PieChart,
  BarChart3,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  ExternalLink,
  type LucideIcon,
} from 'lucide-react';
import { SafeImage } from './SafeImage';
import { REAL_IMAGES } from '../data/ecosystemData';
import type { BookMajorSpread } from '../data/flipbookData';

export interface MajorVisualMeta {
  icon: LucideIcon;
  color: string;
  bg: string;
}

const MAJOR_ICON_MAP: Record<string, MajorVisualMeta> = {
  'ctech-01-cong-ngh-thong-tin-ng-dung-ph-n-m-m': { icon: Laptop, color: '#0b6e4f', bg: '#e6f5ef' },
  'ctech-02-l-p-trinh-may-tinh': { icon: Code2, color: '#0d6efd', bg: '#e8f1ff' },
  'ctech-03-thi-t-k-d-hoa': { icon: Palette, color: '#c026d3', bg: '#fae8ff' },
  'ctech-04-cong-ngh-o-to': { icon: Car, color: '#0f766e', bg: '#e6f7f5' },
  'ctech-05-vi-mach-ban-d-n': { icon: Cpu, color: '#1d4ed8', bg: '#e8eeff' },
  'ctech-06-cong-ngh-ky-thu-t-co-di-n-t': { icon: Bot, color: '#0369a1', bg: '#e6f4fb' },
  'ctech-07-cong-ngh-ky-thu-t-di-u-khi-n-t-d-ng-hoa': { icon: Gauge, color: '#08734d', bg: '#e7f6ef' },
  'ctech-08-cong-ngh-ky-thu-t-di-n-di-n-t': { icon: Zap, color: '#d97706', bg: '#fef3c7' },
  'ctech-09-c-t-got-kim-loai-co-khi-cnc': { icon: Cog, color: '#475569', bg: '#f1f5f9' },
  'ctech-10-ch-tao-thi-t-bi-co-khi': { icon: Wrench, color: '#334155', bg: '#eef2f6' },
  'ctech-11-quan-tri-kinh-doanh': { icon: Briefcase, color: '#047857', bg: '#e6f6ef' },
  'ctech-12-marketing': { icon: TrendingUp, color: '#ea580c', bg: '#ffedd5' },
  'ctech-13-logistics': { icon: Truck, color: '#0284c7', bg: '#e0f2fe' },
  'ctech-14-quan-h-cong-chung-pr': { icon: Megaphone, color: '#db2777', bg: '#fce7f3' },
  'ctech-15-truy-n-thong-da-phuong-ti-n': { icon: Clapperboard, color: '#7c3aed', bg: '#f3e8ff' },
  'ctech-16-hu-ng-d-n-du-lich': { icon: Plane, color: '#059669', bg: '#d1fae5' },
  'ctech-17-ky-thu-t-ch-bi-n-mon-an': { icon: UtensilsCrossed, color: '#dc2626', bg: '#fee2e2' },
  'ctech-18-di-u-du-ng': { icon: HeartPulse, color: '#e11d48', bg: '#ffe4e6' },
  'ctech-19-y-si-da-khoa': { icon: Stethoscope, color: '#be123c', bg: '#ffe4e9' },
  'ctech-20-cham-soc-s-c-dep': { icon: Sparkles, color: '#d946ef', bg: '#fae8ff' },
  'ctech-21-cnkt-hoa-hoc-dinh-hu-ng-hoa-sinh-y-hoc': { icon: FlaskConical, color: '#0d9488', bg: '#ccfbf1' },
  'ctech-22-ti-ng-anh': { icon: Globe2, color: '#2563eb', bg: '#dbeafe' },
  'ctech-23-ti-ng-trung-qu-c': { icon: MessageSquare, color: '#dc2626', bg: '#fee2e2' },
  'ctech-24-ti-ng-han-qu-c': { icon: BookOpenCheck, color: '#4f46e5', bg: '#e0e7ff' },
  'ctech-25-phien-dich-ti-ng-d-c-kinh-t-thuong-mai': { icon: Languages, color: '#b45309', bg: '#fef3c7' },
  'ctech-26-ti-ng-nh-t': { icon: Compass, color: '#e11d48', bg: '#ffe4e6' },
  'ctech-27-nong-nghi-p-cong-ngh-cao': { icon: Sprout, color: '#16a34a', bg: '#dcfce7' },
  'ctech-28-cnkt-ki-n-truc': { icon: PenTool, color: '#0f766e', bg: '#ccfbf1' },
  'ctech-29-cnkt-xay-d-ng': { icon: Building2, color: '#b45309', bg: '#fef3c7' },
  'ctech-30-cnkt-cong-trinh-xay-d-ng': { icon: HardHat, color: '#ca8a04', bg: '#fef9c3' },
  'ctech-31-ti-ng-d-c-h-trung-c-p': { icon: GraduationCap, color: '#0369a1', bg: '#e0f2fe' },
  'ctech-32-di-n-dan-dung-h-so-c-p': { icon: PlugZap, color: '#ea580c', bg: '#ffedd5' },
  'ctech-33-nhan-vien-cham-soc-ngu-i-cao-tu-i': { icon: HandHeart, color: '#be185d', bg: '#fce7f3' },
  'ctech-34-cong-ngh-ky-thu-t-di-u-khi-n-t-d-ng-h-trung-c-p': { icon: Sliders, color: '#08734d', bg: '#dcfce7' },
};

export function getMajorVisualMeta(majorId: string): MajorVisualMeta {
  return MAJOR_ICON_MAP[majorId] || { icon: BookOpenCheck, color: '#08734d', bg: '#e8f5ee' };
}

export function stripFacultyPrefix(faculty: string): string {
  const cleaned = faculty.replace(/^Khoa\s*\d+\s*:\s*/i, '').trim();
  return cleaned.startsWith('Khoa ') ? cleaned : `Khoa ${cleaned}`;
}

export interface FacultyPuzzleGroup {
  key: string;
  name: string;
  shortName: string;
  spanClass: string;
  icon: LucideIcon;
  majors: { id: string; label: string; pageIdx: number }[];
}

export function buildFacultyPuzzleGroups(ctechMajors: BookMajorSpread[]): FacultyPuzzleGroup[] {
  const defs: Omit<FacultyPuzzleGroup, 'majors'>[] = [
    { key: 'Khoa 3', name: 'Khoa Điện – Điện tử & Vi mạch Bán dẫn', shortName: 'Điện – Điện tử & Vi mạch Bán dẫn', spanClass: 'span-8', icon: Cpu },
    { key: 'Khoa 2', name: 'Khoa Công nghệ Ô tô', shortName: 'Công nghệ Ô tô', spanClass: 'span-4', icon: Car },
    { key: 'Khoa 1', name: 'Khoa Công nghệ Thông tin', shortName: 'Công nghệ Thông tin', spanClass: 'span-6', icon: Laptop },
    { key: 'Khoa 6', name: 'Khoa Ngoại ngữ', shortName: 'Ngoại ngữ Quốc tế', spanClass: 'span-6', icon: Languages },
    { key: 'Khoa 4', name: 'Khoa Kinh tế, Du lịch & Truyền thông', shortName: 'Kinh tế, Du lịch & Truyền thông', spanClass: 'span-7', icon: Briefcase },
    { key: 'Khoa 5', name: 'Khoa Chăm sóc Sức khỏe', shortName: 'Chăm sóc Sức khỏe', spanClass: 'span-5', icon: HeartPulse },
    { key: 'Khoa 7', name: 'Khoa Ngôn ngữ Nhật & Phát triển Quốc tế', shortName: 'Ngôn ngữ Nhật & Phát triển Quốc tế', spanClass: 'span-12', icon: Compass },
  ];

  const cleanLabel = (name: string) =>
    name
      .replace('Công nghệ thông tin (Ứng dụng phần mềm)', 'Công nghệ thông tin (Phần mềm)')
      .replace('Công nghệ kỹ thuật Điều khiển & Tự động hóa', 'Điều khiển & Tự động hóa')
      .replace('Công nghệ kỹ thuật Cơ điện tử', 'Cơ điện tử')
      .replace('Công nghệ kỹ thuật Điện, điện tử', 'Điện – Điện tử')
      .replace('Cắt gọt kim loại (Cơ khí CNC)', 'Cắt gọt kim loại (CNC)')
      .replace('CNKT Hóa học (Định hướng Hóa sinh y học)', 'Công nghệ Hóa sinh y học')
      .replace('Phiên dịch Tiếng Đức Kinh tế & Thương mại', 'Phiên dịch Tiếng Đức')
      .replace('CNKT Kiến trúc', 'Công nghệ kỹ thuật Kiến trúc')
      .replace('CNKT Xây dựng', 'Công nghệ kỹ thuật Xây dựng')
      .replace('CNKT Công trình xây dựng', 'Công trình xây dựng')
      .replace('Công nghệ kỹ thuật Điều khiển tự động (Hệ Trung cấp)', 'Điều khiển tự động (Trung cấp)');

  return defs.map((def) => {
    const matched = ctechMajors
      .map((m, idx) => ({ m, pageIdx: 16 + idx }))
      .filter(({ m }) => m.faculty.startsWith(def.key));
    return {
      ...def,
      majors: matched.map(({ m, pageIdx }) => ({
        id: m.id,
        label: cleanLabel(m.name),
        pageIdx,
      })),
    };
  });
}

interface FacultyPuzzleMapProps {
  ctechMajors: BookMajorSpread[];
  onFlipTo: (pageIdx: number) => void;
  stopFlipProps: Record<string, (e: React.SyntheticEvent) => void>;
}

export const FacultyPuzzleMap: React.FC<FacultyPuzzleMapProps> = ({
  ctechMajors,
  onFlipTo,
  stopFlipProps,
}) => {
  const groups = buildFacultyPuzzleGroups(ctechMajors);
  const [activeIdx, setActiveIdx] = React.useState<number>(0);
  const activeGroup = groups[activeIdx] || groups[0];

  // SVG coordinates (viewBox 0 0 100 100) for clean Mind Map Bezier curves
  const rootPos = { x: 8, y: 50 };
  const facYs = groups.map((_, i) => 10 + i * (80 / Math.max(1, groups.length - 1)));
  const facLeftX = 24;
  const facRightX = 56;
  const branchLeftX = 72;
  const activeFacY = facYs[activeIdx] ?? 50;
  const subCount = activeGroup?.majors.length || 1;
  const subYs =
    subCount === 1
      ? [50]
      : activeGroup.majors.map((_, i) => {
          const pad = subCount >= 7 ? 8 : subCount >= 4 ? 14 : 24;
          return pad + i * ((100 - pad * 2) / (subCount - 1));
        });

  return (
    <div className="mm-board" {...stopFlipProps}>
      {/* SVG Mind Map Curves Layer */}
      <svg className="mm-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {groups.map((g, i) => {
          const y = facYs[i];
          const isAct = i === activeIdx;
          const midX = (rootPos.x + facLeftX) / 2;
          return (
            <path
              key={g.key}
              d={`M ${rootPos.x} ${rootPos.y} C ${midX} ${rootPos.y}, ${midX} ${y}, ${facLeftX} ${y}`}
              className={`mm-line-root ${isAct ? 'active' : ''}`}
            />
          );
        })}
        {subYs.map((sy, si) => {
          const midX = (facRightX + branchLeftX) / 2;
          return (
            <path
              key={`${activeGroup.key}-sub-${si}`}
              d={`M ${facRightX} ${activeFacY} C ${midX} ${activeFacY}, ${midX} ${sy}, ${branchLeftX} ${sy}`}
              className="mm-line-branch"
            />
          );
        })}
      </svg>

      {/* Column 1: Root CTECH Node */}
      <div className="mm-col-root">
        <div className="mm-root-node">
          <img src="/brochure/ctech_logo_white.png" alt="CTECH" />
          <strong>CTECH</strong>
          <span>7 Khoa · {ctechMajors.length} Ngành</span>
        </div>
      </div>

      {/* Column 2: 7 Faculty Nodes */}
      <div className="mm-col-faculties">
        {groups.map((g, idx) => {
          const FacIcon = g.icon;
          const isAct = idx === activeIdx;
          return (
            <button
              key={g.key}
              type="button"
              className={`mm-fac-node ${isAct ? 'active' : ''}`}
              onMouseEnter={() => setActiveIdx(idx)}
              onFocus={() => setActiveIdx(idx)}
              onClick={() => setActiveIdx(idx)}
            >
              <span className="mm-fac-ico"><FacIcon size={15} /></span>
              <span className="mm-fac-text">
                <strong>{g.shortName}</strong>
                <small>{g.majors.length} chuyên ngành</small>
              </span>
              <ChevronRight size={15} className="mm-fac-arrow" />
            </button>
          );
        })}
      </div>

      {/* Column 3: Dynamic Expanded Major Branches */}
      <div className="mm-col-branches">
        <div className="mm-branch-head">
          <span>Chuyên ngành thuộc khoa</span>
          <strong>{activeGroup.shortName}</strong>
        </div>
        <div className={`mm-branch-list ${subCount >= 7 ? 'dense' : ''}`}>
          {activeGroup.majors.map((maj) => {
            const meta = getMajorVisualMeta(maj.id);
            const MajIcon = meta.icon;
            return (
              <button
                key={maj.id}
                type="button"
                className="mm-branch-node"
                onClick={() => onFlipTo(maj.pageIdx)}
                title={`Mở trang chi tiết ngành ${maj.label}`}
              >
                <span className="mm-branch-dot" style={{ background: meta.color }} />
                <MajIcon size={14} style={{ color: '#08734d', flexShrink: 0 }} />
                <span>{maj.label}</span>
              </button>
            );
          })}
        </div>
        <div className="mm-hint">Rê chuột hoặc chạm vào từng Khoa để xem nhánh chuyên ngành</div>
      </div>
    </div>
  );
};

export const TrainingTopicsPage: React.FC = () => {
  const topics = [
    {
      num: '01',
      tag: 'THƯƠNG HIỆU & 5C',
      title: 'Nhận diện Thương hiệu Nhà trường',
      desc: 'Lịch sử hình thành từ 2008, mã trường CCG, mô hình 5C chuẩn hóa và triết lý Thực học – Thực hành – Thực nghiệp.',
      highlights: ['15+ năm uy tín', 'Campus 22.000 m²', 'Chuẩn 5C quốc tế'],
      icon: Award,
      featured: true,
    },
    {
      num: '02',
      tag: 'SẢN PHẨM GIÁO DỤC',
      title: 'Hệ sinh thái 3 Nhánh Đào tạo',
      desc: 'Phân biệt chính xác đối tượng, lộ trình & bằng cấp giữa THPT Hà Nội – Cao đẳng CTECH – Đại học UTECH.',
      highlights: ['7 Khoa · 34 Ngành', '70% Thực hành xưởng'],
      icon: Layers,
    },
    {
      num: '03',
      tag: 'CHÍNH SÁCH NHÀ NƯỚC',
      title: 'Hỗ trợ 70% Học phí (NĐ 238)',
      desc: 'Áp dụng cho 11 ngành nghề đặc thù, nặng nhọc, độc hại theo quy định Nhà nước; hồ sơ minh bạch 5 bước.',
      highlights: ['11 ngành đặc thù', 'Giảm 70% học phí'],
      icon: ShieldCheck,
    },
    {
      num: '04',
      tag: 'HỌC BỔNG DOANH NGHIỆP',
      title: 'Quỹ Học bổng 10 Tỷ & Phái cử Nhật',
      desc: '150 suất Hokusei Nissan (N4, Ishikawa), 50 suất Terumo (70 tiết chuyên gia, N3) & 200 suất TSUNAGU.',
      highlights: ['10 Tỷ đồng', '500+ Đối tác Doanh nghiệp'],
      icon: Building,
    },
    {
      num: '05',
      tag: 'NGHIỆP VỤ TƯ VẤN',
      title: 'Kiến thức Cốt lõi & Tư vấn 6 Bước',
      desc: 'Kết nối → Khám phá năng lực → Định hướng 1–2 ngành → Chứng minh thực tế → Giải đáp → Chốt lộ trình.',
      highlights: ['100% Việc làm', 'Đồng hành 1:1'],
      icon: Users,
    },
  ];

  const featured = topics[0];
  const rest = topics.slice(1);
  const FeaturedIcon = featured.icon;

  return (
    <div className="ct-topics-showcase">
      <div className="ct-topics-hero">
        <div className="ct-topics-hero-left">
          <span className="ct-topics-kicker">CHƯƠNG TRÌNH CHUYÊN ĐỀ ĐÀO TẠO · CTECH</span>
          <h2>5 Chuyên đề Đào tạo Cốt lõi</h2>
          <p>Hệ thống tri thức chuẩn hóa từ Học viện CTECH giúp học sinh, phụ huynh và cán bộ nắm trọn giá trị cốt lõi.</p>
        </div>
        <div className="ct-topics-hero-stat">
          <strong>05</strong>
          <span>Chuyên đề chuẩn</span>
        </div>
      </div>

      <div className="ct-topic-featured">
        <div className="ct-topic-num-lg">{featured.num}</div>
        <div className="ct-topic-body">
          <div className="ct-topic-meta">
            <span className="ct-topic-badge"><FeaturedIcon size={13} /> {featured.tag}</span>
          </div>
          <h3>{featured.title}</h3>
          <p>{featured.desc}</p>
          <div className="ct-topic-pills">
            {featured.highlights.map((h) => (
              <span key={h}>{h}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="ct-topics-grid">
        {rest.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.num} className="ct-topic-card">
              <div className="ct-topic-card-top">
                <span className="ct-topic-num">{item.num}</span>
                <span className="ct-topic-ico"><Icon size={16} /></span>
              </div>
              <span className="ct-topic-tag">{item.tag}</span>
              <h4>{item.title}</h4>
              <p>{item.desc}</p>
              <div className="ct-topic-pills compact">
                {item.highlights.map((h) => (
                  <span key={h}>{h}</span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

interface CtechEventSlide {
  id: string;
  category: string;
  date: string;
  title: string;
  summary: string;
  image: string;
  gallery: string[];
  url: string;
}

const CTECH_EVENT_SLIDES: CtechEventSlide[] = [
  {
    id: 'ev-9',
    category: 'LỄ HỘI & VĂN HÓA',
    date: '08/03/2026',
    title: 'Cosplay CTECH Festival 2026 Trở Lại: Bùng Nổ Lễ Hội Văn Hóa Nhật Bản!',
    summary: 'Ngày hội giao lưu văn hóa Nhật Bản sôi động với các màn hóa trang ấn tượng, sân khấu nghệ thuật, gian hàng trải nghiệm văn hóa, kết nối doanh nghiệp và học bổng dành cho sinh viên CTECH.',
    image: '/brochure/events/ev_09.jpg',
    gallery: [
      '/brochure/events/ev_09.jpg',
      '/brochure/ctech_official/p14_06.jpg',
      '/brochure/ctech_official/p23_01.jpg',
      '/brochure/ctech_official/p36_04.jpg',
    ],
    url: 'https://ctech.edu.vn/cosplay-ctech-festival-2026-tro-lai-bung-no-le-hoi-van-hoa-nhat-ban',
  },
  {
    id: 'ev-8',
    category: 'LỄ HỘI & VĂN HÓA',
    date: '05/03/2026',
    title: 'Sinh viên CTECH Trải nghiệm Nghệ thuật Cắm hoa Ikebana – Hoa đạo (Kadō)',
    summary: 'Không chỉ dừng lại ở những trang sách ngữ pháp hay từ vựng, sinh viên Ngành Tiếng Nhật – Khoa Ngoại ngữ CTECH đã có buổi học thực chiến đầy chất thơ với nghệ thuật cắm hoa Ikebana truyền thống Nhật Bản.',
    image: '/brochure/events/ev_08.jpg',
    gallery: [
      '/brochure/events/ev_08.jpg',
      '/brochure/ctech_official/p20_01.jpg',
      '/brochure/ctech_official/p13_02.jpg',
      '/brochure/ctech_official/p35_03.jpg',
    ],
    url: 'https://ctech.edu.vn/sinh-vien-ctech-trai-nghiem-nghe-thuat-cam-hoa-ikebana-hoa-dao-kado',
  },
  {
    id: 'ev-2',
    category: 'GIAO LƯU QUỐC TẾ',
    date: '07/10/2026',
    title: 'Hải Phong Group và CTECH vinh dự làm việc cùng Nguyên Thủ tướng Nhật Bản Kishida Fumio',
    summary: 'Tại Tòa nhà Văn phòng Nghị sĩ số 1 thuộc Hạ viện Nhật Bản (Tokyo), đại diện Hải Phong Group và CTECH cùng Hiệp hội Giáo dục Kế toán Quốc gia Nhật Bản (ZENKEI) đã làm việc với Nguyên Thủ tướng Kishida Fumio và Bộ Ngoại giao Nhật Bản.',
    image: '/brochure/events/ev_02.png',
    gallery: [
      '/brochure/events/ev_02.png',
      '/brochure/events/ev_01.png',
      '/brochure/ctech_official/p33_01.jpg',
      '/brochure/ctech_official/p33_02.jpg',
    ],
    url: 'https://ctech.edu.vn/hai-phong-group-va-ctech-vinh-du-lam-viec-cung-nguyen-thu-tuong-nhat-ban-kishida-fumio-khang-dinh-vi-the-nang-tam-hop-tac-quoc-te',
  },
  {
    id: 'ev-1',
    category: 'GIAO LƯU QUỐC TẾ',
    date: '09/10/2026',
    title: 'CTECH mở rộng cánh cửa hội nhập qua buổi làm việc chiến lược cùng Đại học Toyo (Nhật Bản)',
    summary: 'Thông qua kết nối từ Đại sứ quán Nhật Bản tại Việt Nam, CTECH đón tiếp và làm việc chiến lược cùng Đại học Toyo nhằm mở rộng cơ hội chuyển tiếp du học và thực tập quốc tế cho sinh viên.',
    image: '/brochure/events/ev_01.png',
    gallery: [
      '/brochure/events/ev_01.png',
      '/brochure/ctech_official/p33_08.jpg',
      '/brochure/ctech_official/p34_01.jpg',
      '/brochure/ctech_official/p34_02.jpg',
    ],
    url: 'https://ctech.edu.vn/ctech-mo-rong-canh-cua-hoi-nhap-qua-buoi-lam-viec-chien-luoc-cung-dai-hoc-toyo-nhat-ban',
  },
  {
    id: 'ev-3',
    category: 'SỰ KIỆN NỔI BẬT',
    date: '05/09/2026',
    title: 'Rộn ràng Lễ khai giảng năm học 2026 – 2027 tại Trường Cao đẳng Kỹ thuật – Công nghệ Bách Khoa (CTECH)',
    summary: 'Hàng nghìn tân sinh viên cùng giảng viên và đại diện doanh nghiệp đối tác tham dự Lễ khai giảng trang trọng, mở ra hành trình thực học – thực hành – thực nghiệp tại khuôn viên 22.000 m².',
    image: '/brochure/events/ev_03.png',
    gallery: [
      '/brochure/events/ev_03.png',
      '/brochure/ctech_official/p11_01.jpg',
      '/brochure/ctech_official/p14_01.jpg',
      '/brochure/ctech_official/p25_01.jpg',
    ],
    url: 'https://ctech.edu.vn/ron-rang-le-khai-giang-nam-hoc-2026-2027-tai-truong-cao-dang-ky-thuat-cong-nghe-bach-khoa-ctech',
  },
  {
    id: 'ev-4',
    category: 'GIAO LƯU QUỐC TẾ',
    date: '25/05/2026',
    title: 'Sinh Viên CTECH Xuất Ngoại Trải Nghiệm Thực Tế Tại Đông Hưng, Trung Quốc',
    summary: 'CTECH phối hợp cùng các đối tác doanh nghiệp tổ chức chuyến đi thực tế xuyên biên giới tại Đông Hưng (Trung Quốc) cho sinh viên khối ngành Công nghệ thông tin, Tiếng Trung Quốc và Du lịch.',
    image: '/brochure/events/ev_04.jpg',
    gallery: [
      '/brochure/events/ev_04.jpg',
      '/brochure/ctech_official/p19_01.jpg',
      '/brochure/ctech_official/p13_08.jpg',
      '/brochure/ctech_official/p33_06.jpg',
    ],
    url: 'https://ctech.edu.vn/sinh-vien-ctech-xuat-ngoai-trai-nghiem-thuc-te-tai-dong-hung-trung-quoc',
  },
  {
    id: 'ev-5',
    category: 'SỰ KIỆN NỔI BẬT',
    date: '12/05/2026',
    title: 'Khoa Chăm Sóc Sức Khỏe CTECH Kỷ Niệm 60 Năm Ngày Quốc Tế Điều Dưỡng',
    summary: 'Sự kiện tri ân và tôn vinh những “thiên thần áo trắng”, tiếp thêm ngọn lửa đam mê nghề nghiệp cho thế hệ sinh viên khối ngành Điều dưỡng, Y sĩ đa khoa và Chăm sóc sắc đẹp CTECH.',
    image: '/brochure/events/ev_05.jpg',
    gallery: [
      '/brochure/events/ev_05.jpg',
      '/brochure/ctech_official/p16_03.jpg',
      '/brochure/ctech_official/p35_07.jpg',
      '/brochure/ctech_official/p33_03.jpg',
    ],
    url: 'https://ctech.edu.vn/cham-soc-suc-khoe-ctech-ky-niem-60-nam-ngay-quoc-te-dieu-duong',
  },
  {
    id: 'ev-10',
    category: 'SỰ KIỆN NỔI BẬT',
    date: '11/02/2026',
    title: 'Sinh Viên Ô Tô K14 CTECH Sẵn Sàng Thực Chiến Tại VinFast, Toyodenso',
    summary: 'Sinh viên Khóa K14 ngành Công nghệ Ô tô hào hứng bước vào kỳ thực tập tốt nghiệp có lương trực tiếp tại dây chuyền sản xuất và bảo dưỡng của các tập đoàn hàng đầu.',
    image: '/brochure/events/ev_10.jpg',
    gallery: [
      '/brochure/events/ev_10.jpg',
      '/brochure/ctech_official/p16_01.jpg',
      '/brochure/ctech_official/p15_01.jpg',
      '/brochure/ctech_official/p36_02.jpg',
    ],
    url: 'https://ctech.edu.vn/sinh-vien-o-to-k14-ctech-len-day-cot-san-sang-thuc-chien-tai-vinfast-toyodenso',
  },
  {
    id: 'ev-11',
    category: 'GIAO LƯU QUỐC TẾ',
    date: '28/01/2026',
    title: 'Hội thảo Cơ hội Việc làm Ngành Bảo trì – Bảo dưỡng Ô tô Tỉnh Ishikawa (Nhật Bản)',
    summary: 'Chương trình kết nối trực tiếp sinh viên khối Kỹ thuật Ô tô CTECH với Hiệp hội Ô tô tỉnh Ishikawa (Nhật Bản), mở rộng lộ trình làm việc kỹ thuật viên tại Nhật Bản ngay khi tốt nghiệp.',
    image: '/brochure/events/ev_11.jpg',
    gallery: [
      '/brochure/events/ev_11.jpg',
      '/brochure/ctech_official/p13_07.jpg',
      '/brochure/ctech_official/p21_01.jpg',
      '/brochure/ctech_official/p36_02.jpg',
    ],
    url: 'https://ctech.edu.vn/hoi-thao-chia-se-co-hoi-viec-lam-nganh-bao-tri-bao-duong-o-to-tinh-ishikawa-nhat-ban',
  },
  {
    id: 'ev-12',
    category: 'SỰ KIỆN NỔI BẬT',
    date: '04/08/2025',
    title: 'Ngày hội Nhập học – Chào Tân Sinh viên (CTECH Open Day)',
    summary: 'Hoạt động trải nghiệm khuôn viên, tham quan xưởng thực hành, giao lưu cùng các Câu lạc bộ sinh viên và nhận tư vấn định hướng nghề nghiệp trực tiếp tại CTECH.',
    image: '/brochure/events/ev_12.webp',
    gallery: [
      '/brochure/events/ev_12.webp',
      '/brochure/ctech_official/p13_01.jpg',
      '/brochure/ctech_official/p14_03.jpg',
      '/brochure/ctech_official/p33_05.jpg',
    ],
    url: 'https://ctech.edu.vn/dieu-gi-dang-cho-ban-o-ngay-hoi-nhap-hoc-chao-tan-sinh-vien-ctech-open-day-2025',
  },
  {
    id: 'ev-13',
    category: 'HỘI THAO & PHONG TRÀO',
    date: '18/11/2025',
    title: 'Giải Thể thao Sinh viên & Lễ Hội Văn Nghệ Chào Mừng Ngày Nhà Giáo 20/11',
    summary: 'Sân chơi rèn luyện thể chất, tinh thần đồng đội và tỏa sáng tài năng nghệ thuật qua giải bóng chuyền, bóng đá sinh viên mở rộng và đêm nhạc Thanh Xuân Rực Rỡ.',
    image: '/brochure/ctech_official/p13_10.jpg',
    gallery: [
      '/brochure/ctech_official/p13_10.jpg',
      '/brochure/ctech_official/p14_04.jpg',
      '/brochure/ctech_official/p14_02.jpg',
      '/brochure/ctech_official/p13_01.jpg',
    ],
    url: 'https://ctech.edu.vn/tin-tuc-su-kien',
  },
  {
    id: 'ev-14',
    category: 'HỌC BỔNG DOANH NGHIỆP',
    date: '14/11/2025',
    title: 'Lễ Trao Học Bổng Doanh Nghiệp Quốc Tế Tsunagu, Nisso Kosan & Hải Phong Group',
    summary: 'Hàng trăm suất học bổng giá trị được trao tận tay sinh viên CTECH, khẳng định cam kết đồng hành đào tạo và tuyển dụng trực tiếp từ các tập đoàn Nhật Bản, Hàn Quốc.',
    image: '/brochure/ctech_official/p33_06.jpg',
    gallery: [
      '/brochure/ctech_official/p33_06.jpg',
      '/brochure/ctech_official/p35_05.jpg',
      '/brochure/ctech_official/p33_04.jpg',
      '/brochure/ctech_official/p36_03.jpg',
    ],
    url: 'https://ctech.edu.vn/tin-tuc-su-kien',
  },
];

export const EventsFestivalsPage: React.FC = () => {
  const [activeIdx, setActiveIdx] = React.useState<number>(0);
  const [activePhotoIdx, setActivePhotoIdx] = React.useState<number>(0);
  const [autoPlay, setAutoPlay] = React.useState<boolean>(true);

  React.useEffect(() => {
    setActivePhotoIdx(0);
  }, [activeIdx]);

  React.useEffect(() => {
    if (!autoPlay) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % CTECH_EVENT_SLIDES.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [autoPlay]);

  const current = CTECH_EVENT_SLIDES[activeIdx] || CTECH_EVENT_SLIDES[0];
  const gallery = current.gallery && current.gallery.length > 0 ? current.gallery : [current.image];
  const mainPhoto = gallery[activePhotoIdx] || current.image;

  const handlePrev = () => {
    setActiveIdx((prev) => (prev - 1 + CTECH_EVENT_SLIDES.length) % CTECH_EVENT_SLIDES.length);
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % CTECH_EVENT_SLIDES.length);
  };

  return (
    <div
      className="ev-auto-wrap"
      onMouseDown={(e) => e.stopPropagation()}
      onPointerDown={(e) => e.stopPropagation()}
      onMouseEnter={() => setAutoPlay(false)}
      onMouseLeave={() => setAutoPlay(true)}
    >
      {/* Full-Height Featured Auto-Slide Event Showcase with Photo Gallery */}
      <div className="ev-auto-stage">
        <div className="ev-auto-photo">
          <SafeImage src={mainPhoto} alt={current.title} />
          <div className="ev-auto-top-badges">
            <span className="ev-auto-cat">{current.category}</span>
            <span className="ev-auto-date">
              <Calendar size={11} /> {current.date}
            </span>
          </div>
          <div className="ev-auto-controls">
            <button
              type="button"
              className="ev-ctrl-btn"
              onClick={() => setAutoPlay((p) => !p)}
              title={autoPlay ? 'Tạm dừng tự động lướt' : 'Tiếp tục tự động lướt'}
            >
              {autoPlay ? <Pause size={12} /> : <Play size={12} />}
            </button>
            <button type="button" className="ev-ctrl-btn" onClick={handlePrev} title="Sự kiện trước">
              <ChevronLeft size={14} />
            </button>
            <span className="ev-ctrl-counter">
              {String(activeIdx + 1).padStart(2, '0')} / {CTECH_EVENT_SLIDES.length}
            </span>
            <button type="button" className="ev-ctrl-btn" onClick={handleNext} title="Sự kiện tiếp theo">
              <ChevronRight size={14} />
            </button>
          </div>
        </div>

        <div className="ev-gallery-row">
          {gallery.map((photoSrc, pIdx) => (
            <button
              key={`${current.id}-${pIdx}`}
              type="button"
              className={`ev-gallery-thumb ${pIdx === activePhotoIdx ? 'active' : ''}`}
              onClick={() => setActivePhotoIdx(pIdx)}
              title={`Xem ảnh ${pIdx + 1} của sự kiện`}
            >
              <SafeImage src={photoSrc} alt={`${current.title} - ảnh ${pIdx + 1}`} />
            </button>
          ))}
        </div>

        <div className="ev-auto-body">
          <h3>{current.title}</h3>
          <p>{current.summary}</p>
          <div className="ev-auto-foot">
            <div className="ev-dot-pager">
              {CTECH_EVENT_SLIDES.map((ev, idx) => (
                <button
                  key={ev.id}
                  type="button"
                  className={idx === activeIdx ? 'active' : ''}
                  onClick={() => setActiveIdx(idx)}
                  aria-label={ev.title}
                  title={ev.title}
                />
              ))}
            </div>
            <a href={current.url} target="_blank" rel="noreferrer" className="ev-read-more">
              Xem bài viết trên ctech.edu.vn <ExternalLink size={11} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export const QualityProcessPage: React.FC = () => {
  const [activeStep, setActiveStep] = React.useState<number>(0);
  const steps = [
    {
      num: '1',
      title: 'Kiểm tra & Định hướng',
      color: '#f97316',
      desc: 'Đánh giá năng lực, sở thích nghề nghiệp và tư vấn chọn đúng chuyên ngành trong 7 Khoa · 34 ngành.',
      detail: 'Cán bộ chuyên môn & giảng viên đầu ngành trực tiếp tư vấn giúp học sinh chọn đúng ngành hợp năng lực.',
    },
    {
      num: '2',
      title: 'Hoàn thiện hồ sơ',
      color: '#2563eb',
      desc: 'Hoàn tất hồ sơ nhập học, bản cam kết chất lượng và nội quy phối hợp giữa Nhà trường – Sinh viên – Gia đình.',
      detail: 'Minh bạch chính sách học phí, hỗ trợ 70% học phí NĐ 238 (11 ngành) và cơ hội học bổng 10 Tỷ đồng.',
    },
    {
      num: '3',
      title: 'Tham gia học & Lab 70%',
      color: '#16a34a',
      desc: 'Đội ngũ giảng viên CTECH & chuyên gia doanh nghiệp trực tiếp giảng dạy; thực hành 70% tại xưởng 22.000m².',
      detail: 'Thực hành ngay trên dây chuyền thật: Ô tô, CNC, Vi mạch bán dẫn, Điều dưỡng, Du lịch, Ngôn ngữ.',
    },
    {
      num: '4',
      title: 'Kiểm tra định kỳ',
      color: '#dc2626',
      desc: 'Đánh giá tay nghề qua 3–4 đợt kiểm tra thực hành & đồ án; kết quả cập nhật liên tục để gia đình theo dõi.',
      detail: 'Không thi nặng lý thuyết suông — lấy tay nghề thực chiến và sản phẩm đồ án làm thước đo chuẩn đầu ra.',
    },
    {
      num: '5',
      title: 'Sát sao từng sinh viên',
      color: '#08734d',
      desc: 'Cố vấn học tập & doanh nghiệp đồng hành 1:1; tối thiểu 6 tháng thực tập có lương và giới thiệu việc làm.',
      detail: 'Cam kết 100% sinh viên tốt nghiệp được kết nối việc làm tại 500+ doanh nghiệp trong nước & quốc tế.',
    },
  ];

  const current = steps[activeStep] || steps[0];

  return (
    <div
      className="qp-wrap"
      onMouseDown={(e) => e.stopPropagation()}
      onPointerDown={(e) => e.stopPropagation()}
    >
      {/* Row 1: Đăng ký -> Step 1 -> Step 2 */}
      <div className="qp-row top">
        <div className="qp-start-badge">
          <FileCheck2 size={16} />
          <span>Đăng ký</span>
        </div>

        <button
          type="button"
          className={`qp-step-card ${activeStep === 0 ? 'active' : ''}`}
          style={{ '--step-color': steps[0].color } as React.CSSProperties}
          onClick={() => setActiveStep(0)}
        >
          <div className="qp-step-bar">
            <strong>{steps[0].title}</strong>
            <span className="qp-num">{steps[0].num}</span>
          </div>
          <p>{steps[0].desc}</p>
        </button>

        <button
          type="button"
          className={`qp-step-card ${activeStep === 1 ? 'active' : ''}`}
          style={{ '--step-color': steps[1].color } as React.CSSProperties}
          onClick={() => setActiveStep(1)}
        >
          <div className="qp-step-bar">
            <strong>{steps[1].title}</strong>
            <span className="qp-num">{steps[1].num}</span>
          </div>
          <p>{steps[1].desc}</p>
        </button>

        <div className="qp-hub-circle green">
          <PieChart size={18} />
          <span>XẾP LỚP</span>
        </div>
      </div>

      {/* Connector Strip 1 */}
      <div className="qp-flow-connector right" aria-hidden="true">
        <span />
      </div>

      {/* Row 2: Cập nhật KQ <- Step 4 <- Step 3 */}
      <div className="qp-row mid">
        <div className="qp-hub-circle blue">
          <BarChart3 size={18} />
          <span>CẬP NHẬT KẾT QUẢ</span>
        </div>

        <button
          type="button"
          className={`qp-step-card ${activeStep === 3 ? 'active' : ''}`}
          style={{ '--step-color': steps[3].color } as React.CSSProperties}
          onClick={() => setActiveStep(3)}
        >
          <div className="qp-step-bar">
            <strong>{steps[3].title}</strong>
            <span className="qp-num">{steps[3].num}</span>
          </div>
          <p>{steps[3].desc}</p>
        </button>

        <button
          type="button"
          className={`qp-step-card ${activeStep === 2 ? 'active' : ''}`}
          style={{ '--step-color': steps[2].color } as React.CSSProperties}
          onClick={() => setActiveStep(2)}
        >
          <div className="qp-step-bar">
            <strong>{steps[2].title}</strong>
            <span className="qp-num">{steps[2].num}</span>
          </div>
          <p>{steps[2].desc}</p>
        </button>
      </div>

      {/* Connector Strip 2 */}
      <div className="qp-flow-connector left" aria-hidden="true">
        <span />
      </div>

      {/* Row 3: Step 5 -> Chuẩn đầu ra */}
      <div className="qp-row bot">
        <button
          type="button"
          className={`qp-step-card wide ${activeStep === 4 ? 'active' : ''}`}
          style={{ '--step-color': steps[4].color } as React.CSSProperties}
          onClick={() => setActiveStep(4)}
        >
          <div className="qp-step-bar">
            <strong>{steps[4].title}</strong>
            <span className="qp-num">{steps[4].num}</span>
          </div>
          <p>{steps[4].desc}</p>
        </button>

        <div className="qp-outcome-badge">
          <ClipboardCheck size={18} />
          <strong>100%</strong>
          <span>VIỆC LÀM ĐẦU RA</span>
        </div>
      </div>

      {/* Interactive Inspector */}
      <div className="qp-inspector">
        <CheckCircle2 size={14} style={{ color: current.color, flexShrink: 0 }} />
        <div>
          <strong>Bước {current.num} · {current.title}:</strong> {current.detail}
        </div>
      </div>
    </div>
  );
};

export const AdmissionRoadmap: React.FC = () => {
  const steps = [
    {
      num: '01',
      icon: Wallet,
      title: 'Nộp lệ phí xét tuyển',
      sub: 'Xác nhận nguyện vọng & giữ suất ưu tiên',
      tone: 's1',
    },
    {
      num: '02',
      icon: FileCheck2,
      title: 'Gửi hồ sơ đăng ký',
      sub: 'Học bạ THPT / Điểm thi tốt nghiệp trực tuyến',
      tone: 's2',
    },
    {
      num: '03',
      icon: GraduationCap,
      title: 'Làm thủ tục nhập học',
      sub: 'Nhận giấy báo trúng tuyển & nhập học CTECH',
      tone: 's3',
    },
  ];

  return (
    <div className="rm-admit-box">
      <div className="rm-admit-head">
        <span className="rm-admit-pill">ROADMAP NHẬP HỌC</span>
        <div className="rm-admit-title">
          CÁC BƯỚC ĐỂ TRỞ THÀNH SINH VIÊN <span>CTECH</span>
        </div>
      </div>
      <div className="rm-admit-track">
        {steps.map((st, idx) => {
          const Icon = st.icon;
          return (
            <React.Fragment key={st.num}>
              <div className={`rm-admit-node ${st.tone}`}>
                <div className="rm-node-top">
                  <span className="rm-node-num">{st.num}</span>
                  <span className="rm-node-ico"><Icon size={15} /></span>
                </div>
                <strong>{st.title}</strong>
                <span>{st.sub}</span>
              </div>
              {idx < steps.length - 1 && (
                <div className="rm-admit-arrow" aria-hidden="true">
                  <ArrowRight size={16} />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};
