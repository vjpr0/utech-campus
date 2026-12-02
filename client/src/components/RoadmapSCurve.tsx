import React, { useState } from 'react';
import {
  GraduationCap,
  Compass,
  Wrench,
  Globe,
  Building2,
  BookOpen,
  Clock,
  Award,
  CheckCircle2,
  Sparkles,
  type LucideIcon,
} from 'lucide-react';

interface RichStage {
  id: string;
  num: string;
  badge: string;
  termShort: string;
  short: string;
  title: string;
  duration: string;
  cert: string;
  outcome: string;
  icon: LucideIcon;
  x: number;
  y: number;
  cardX: number;
  cardY: number;
  cardW: number;
  progressPct: number;
  detailBullets: string[];
}

const RICH_STAGES: RichStage[] = [
  {
    id: 'stage-1',
    num: '01',
    badge: 'CHẶNG 01 · KHỞI ĐẦU',
    termShort: 'HK 1',
    short: 'Định hướng & Nhập học',
    title: 'Định hướng Nghề nghiệp & Nhập học',
    duration: 'Học kỳ 1 · Khởi động',
    cert: 'Hồ sơ năng lực cá nhân',
    outcome: 'Chọn đúng 1–2 ngành mũi nhọn',
    icon: Compass,
    x: 70,
    y: 256,
    cardX: 16,
    cardY: 164,
    cardW: 162,
    progressPct: 6,
    detailBullets: [
      'Tư vấn 1:1 chọn đúng chuyên ngành trong 7 Khoa · 34 ngành CTECH.',
      'Xây dựng lộ trình học tập cá nhân hóa ngay từ tuần sinh hoạt công dân.',
      'Kết nối cố vấn học tập & làm quen môi trường Campus 22.000 m².',
    ],
  },
  {
    id: 'stage-2',
    num: '02',
    badge: 'CHẶNG 02 · NỀN TẢNG',
    termShort: 'HK 2–3',
    short: 'Thực hành Lab 70%',
    title: 'Thực hành Chuyên sâu tại Xưởng & Lab (70%)',
    duration: 'Học kỳ 2 – 3 · Thực chiến',
    cert: 'Chứng nhận tay nghề cơ sở',
    outcome: '70% thời lượng cầm tay chỉ việc',
    icon: Wrench,
    x: 184,
    y: 208,
    cardX: 126,
    cardY: 244,
    cardW: 158,
    progressPct: 30,
    detailBullets: [
      'Trực tiếp thao tác trên máy CNC, xe điện, mạch bán dẫn, phòng Lab chuẩn doanh nghiệp.',
      'Học theo dự án thực tế cùng giảng viên doanh nghiệp giàu kinh nghiệm.',
      'Đánh giá năng lực định kỳ bằng sản phẩm và bài thực hành thực tế.',
    ],
  },
  {
    id: 'stage-3',
    num: '03',
    badge: 'CHẶNG 03 · HỘI NHẬP',
    termShort: 'HK 3–4',
    short: 'Ngoại ngữ & 5S',
    title: 'Ngoại ngữ Quốc tế & Tác phong Doanh nghiệp 5S',
    duration: 'Học kỳ 3 – 4 · Tăng tốc',
    cert: 'Chuẩn Ngoại ngữ & Kỷ luật 5S',
    outcome: 'Sẵn sàng phỏng vấn DN Nhật · Đức · Hàn',
    icon: Globe,
    x: 294,
    y: 158,
    cardX: 196,
    cardY: 66,
    cardW: 150,
    progressPct: 54,
    detailBullets: [
      'Tăng cường ngoại ngữ giao tiếp & chuyên ngành (Nhật N4/N3, Hàn, Đức, Anh).',
      'Rèn tác phong công nghiệp 5S, kỹ năng làm việc nhóm và thuyết trình.',
      'Tham gia ngày hội sáng tạo, cuộc thi tay nghề và hội thảo chuyên đề.',
    ],
  },
  {
    id: 'stage-4',
    num: '04',
    badge: 'CHẶNG 04 · THỰC TẬP',
    termShort: 'HK 5',
    short: 'Thực tập 500+ DN',
    title: 'Thực tập Có lương tại 500+ Doanh nghiệp Đối tác',
    duration: 'Học kỳ 5 · Trải nghiệm thật',
    cert: 'Chứng nhận Thực tập Doanh nghiệp',
    outcome: 'Tối thiểu 6 tháng thực hành có thu nhập',
    icon: Building2,
    x: 404,
    y: 112,
    cardX: 356,
    cardY: 152,
    cardW: 162,
    progressPct: 78,
    detailBullets: [
      'Làm việc trực tiếp tại dây chuyền, phòng kỹ thuật của 500+ đối tác lớn.',
      'Hưởng trợ cấp thực tập và đánh giá trực tiếp từ quản lý doanh nghiệp.',
      'Cơ hội nhận học bổng Hokusei Nissan, Terumo, TSUNAGU ngay khi còn học.',
    ],
  },
  {
    id: 'stage-5',
    num: '05',
    badge: 'CHẶNG 05 · VỀ ĐÍCH',
    termShort: 'HK 6',
    short: 'Việc làm 100% & Quốc tế',
    title: 'Tốt nghiệp, Việc làm 100% & Liên thông Quốc tế',
    duration: 'Học kỳ 6 · Tốt nghiệp',
    cert: 'Bằng Cử nhân / Kỹ sư thực hành',
    outcome: '100% sinh viên ra trường có việc làm',
    icon: GraduationCap,
    x: 508,
    y: 58,
    cardX: 392,
    cardY: 16,
    cardW: 174,
    progressPct: 100,
    detailBullets: [
      '100% sinh viên tốt nghiệp được giới thiệu việc làm đúng chuyên ngành.',
      'Phái cử kỹ thuật viên sang Nhật Bản, CHLB Đức, Hàn Quốc, Canada.',
      'Liên thông thẳng lên Đại học trong nước & các trường đối tác quốc tế.',
    ],
  },
];

// Smooth ascending path passing directly through all 5 milestone coordinates
const JOURNEY_PATH =
  'M 42 268 C 98 244, 134 228, 184 208 C 234 188, 246 180, 294 158 C 342 136, 356 132, 404 112 C 452 92, 474 74, 508 58';

export const RoadmapSCurve: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const activeStage = RICH_STAGES[activeIdx] || RICH_STAGES[0];
  const dashOffset = 100 - activeStage.progressPct;

  return (
    <div
      className="rm-v2-wrap"
      onMouseDown={(e) => e.stopPropagation()}
      onPointerDown={(e) => e.stopPropagation()}
    >
      {/* Top Stage: Emerald Elevated Ascending Journey Map */}
      <div className="rm-v2-stage">
        <div className="rm-v2-stage-top">
          <span className="rm-v2-stage-chip">
            <Sparkles size={11} />
            <span>HÀNH TRÌNH 3 NĂM · 6 HỌC KỲ</span>
          </span>
          <span className="rm-v2-stage-step">
            CHẶNG <strong>{activeStage.num}</strong> / 05
          </span>
        </div>

        <svg
          viewBox="0 0 580 318"
          className="rm-v2-svg"
          role="img"
          aria-label="Lộ trình đào tạo toàn diện CTECH 5 chặng"
        >
          <defs>
            <linearGradient id="rmV2TrackGlow" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#34d399" />
              <stop offset="55%" stopColor="#f7ca44" />
              <stop offset="100%" stopColor="#fde68a" />
            </linearGradient>
            <linearGradient id="rmV2AreaFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f7ca44" stopOpacity="0.16" />
              <stop offset="55%" stopColor="#10b981" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#053525" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="rmV2PeakHalo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#f7ca44" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#f7ca44" stopOpacity="0" />
            </radialGradient>
            <filter id="rmV2Glow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Subtle horizontal elevation grid lines */}
          {[76, 136, 196, 256].map((gy) => (
            <line
              key={gy}
              x1="22"
              y1={gy}
              x2="558"
              y2={gy}
              stroke="rgba(255,255,255,0.08)"
              strokeDasharray="3 6"
              strokeWidth="1"
            />
          ))}

          {/* Soft gradient curtain beneath ascending curve */}
          <path
            d={`${JOURNEY_PATH} L 508 308 L 42 308 Z`}
            fill="url(#rmV2AreaFill)"
          />

          {/* Soft golden halo at destination summit */}
          <circle cx="508" cy="58" r="56" fill="url(#rmV2PeakHalo)" />

          {/* Base journey ribbon */}
          <path
            d={JOURNEY_PATH}
            fill="none"
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d={JOURNEY_PATH}
            fill="none"
            stroke="rgba(255,255,255,0.34)"
            strokeWidth="2"
            strokeDasharray="5 7"
            strokeLinecap="round"
          />

          {/* Illuminated golden progress ribbon up to active stage */}
          <path
            d={JOURNEY_PATH}
            fill="none"
            stroke="url(#rmV2TrackGlow)"
            strokeWidth="6"
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray="100"
            strokeDashoffset={dashOffset}
            filter="url(#rmV2Glow)"
            style={{ transition: 'stroke-dashoffset 0.45s cubic-bezier(0.22, 0.8, 0.3, 1)' }}
          />

          {/* 5 Interactive Milestone Nodes & Floating Cards */}
          {RICH_STAGES.map((st, idx) => {
            const Icon = st.icon;
            const isActive = idx === activeIdx;
            const isReached = idx <= activeIdx;
            const isSummit = idx === RICH_STAGES.length - 1;
            // Connector line from node center to card edge
            const cardCenterX = st.cardX + st.cardW / 2;
            const cardMidY = st.cardY + 23;
            const attachY = st.cardY < st.y ? st.cardY + 46 : st.cardY;

            // Place stage 5 card cleanly to the left of summit node
            const isStage5 = idx === 4;
            const cX = isStage5 ? 298 : st.cardX;
            const cY = isStage5 ? 16 : st.cardY;
            const cW = isStage5 ? 174 : st.cardW;

            return (
              <g
                key={st.id}
                style={{ cursor: 'pointer' }}
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIdx(idx);
                }}
              >
                {/* Thin stem connecting node to label card */}
                <line
                  x1={st.x}
                  y1={st.y}
                  x2={isStage5 ? cX + cW : Math.min(cX + cW - 18, Math.max(cX + 18, cardCenterX))}
                  y2={isStage5 ? cY + 23 : attachY}
                  stroke={isActive ? '#f7ca44' : 'rgba(255,255,255,0.28)'}
                  strokeWidth={isActive ? 1.8 : 1.2}
                  strokeDasharray={isActive ? 'none' : '3 3'}
                />

                {/* Interactive Floating Stage Card */}
                <g>
                  <rect
                    x={cX}
                    y={cY}
                    width={cW}
                    height="46"
                    rx="11"
                    fill={
                      isActive
                        ? '#ffffff'
                        : isSummit
                          ? 'rgba(247, 202, 68, 0.16)'
                          : 'rgba(255, 255, 255, 0.11)'
                    }
                    stroke={
                      isActive
                        ? '#f7ca44'
                        : isSummit
                          ? 'rgba(247, 202, 68, 0.55)'
                          : 'rgba(255, 255, 255, 0.24)'
                    }
                    strokeWidth={isActive ? 2 : 1.1}
                  />
                  {/* Term + Stage number row */}
                  <text
                    x={cX + 11}
                    y={cY + 17}
                    fill={isActive ? '#0a784a' : '#fde07a'}
                    fontSize="9.5"
                    fontWeight="800"
                    letterSpacing="0.06em"
                  >
                    {`CHẶNG ${st.num} · ${st.termShort}`}
                  </text>
                  {/* Stage short title */}
                  <text
                    x={cX + 11}
                    y={cY + 34}
                    fill={isActive ? '#063d2b' : '#ffffff'}
                    fontSize="11.5"
                    fontWeight="900"
                  >
                    {st.short}
                  </text>
                </g>

                {/* Active pulse halo ring */}
                {isActive && (
                  <circle
                    cx={st.x}
                    cy={st.y}
                    r="26"
                    fill="#f7ca44"
                    opacity="0.22"
                  />
                )}

                {/* Node outer circle */}
                <circle
                  cx={st.x}
                  cy={st.y}
                  r={isActive ? 19 : isSummit ? 18 : 16}
                  fill={
                    isActive
                      ? '#f7ca44'
                      : isReached
                        ? '#0d8a58'
                        : '#06402c'
                  }
                  stroke={isActive ? '#ffffff' : isReached ? '#f7ca44' : 'rgba(255,255,255,0.5)'}
                  strokeWidth={isActive ? 2.6 : 2}
                />

                {/* Icon inside node */}
                <foreignObject x={st.x - 11} y={st.y - 11} width="22" height="22" style={{ pointerEvents: 'none' }}>
                  <div
                    style={{
                      display: 'grid',
                      placeItems: 'center',
                      width: '100%',
                      height: '100%',
                      color: isActive ? '#063d2b' : '#ffffff',
                    }}
                  >
                    <Icon size={isActive ? 16 : 14} strokeWidth={2.2} />
                  </div>
                </foreignObject>
              </g>
            );
          })}
        </svg>

        {/* Bottom inline legend inside stage */}
        <div className="rm-v2-stage-foot">
          <span>Bắt đầu · Tân sinh viên</span>
          <span>Đích đến · 100% Việc làm &amp; Quốc tế</span>
        </div>
      </div>

      {/* Bottom Stage: Elevated Stage Detail Inspector */}
      <div className="rm-v2-inspector">
        <div className="rm-v2-stepper">
          {RICH_STAGES.map((st, idx) => {
            const isActive = idx === activeIdx;
            const isDone = idx < activeIdx;
            return (
              <React.Fragment key={st.id}>
                <button
                  type="button"
                  className={`rm-v2-step-btn ${isActive ? 'is-active' : ''} ${isDone ? 'is-done' : ''}`}
                  onClick={() => setActiveIdx(idx)}
                >
                  <span>{st.num}</span>
                </button>
                {idx < RICH_STAGES.length - 1 && (
                  <span className={`rm-v2-step-conn ${isDone ? 'is-done' : ''}`} aria-hidden="true" />
                )}
              </React.Fragment>
            );
          })}
          <span className="rm-v2-badge">
            <Sparkles size={11} />
            <span>{activeStage.badge}</span>
          </span>
        </div>

        <h4 className="rm-v2-title">{activeStage.title}</h4>

        <div className="rm-v2-meta">
          <div className="rm-v2-meta-item">
            <Clock size={13} />
            <span>{activeStage.duration}</span>
          </div>
          <div className="rm-v2-meta-item">
            <Award size={13} />
            <span>{activeStage.cert}</span>
          </div>
          <div className="rm-v2-meta-item">
            <BookOpen size={13} />
            <span>{activeStage.outcome}</span>
          </div>
        </div>

        <ul className="rm-v2-bullets">
          {activeStage.detailBullets.map((b) => (
            <li key={b}>
              <CheckCircle2 size={13} className="rm-v2-chk" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
