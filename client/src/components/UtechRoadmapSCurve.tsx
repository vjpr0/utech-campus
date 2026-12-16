import React, { useState } from 'react';
import {
  BookOpen,
  Building2,
  CheckCircle2,
  Clock,
  Compass,
  FlaskConical,
  GraduationCap,
  Sparkles,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import { UTECH_ROADMAP_4STEPS } from '../data/utechFlipbookData';

interface UtechStage {
  id: string;
  num: string;
  badge: string;
  stepShort: string;
  short: string;
  title: string;
  metaStage: string;
  metaMethod: string;
  metaGoal: string;
  icon: LucideIcon;
  x: number;
  y: number;
  cardX: number;
  cardY: number;
  cardW: number;
  progressPct: number;
  detailBullets: string[];
}

const UTECH_ROADMAP_STAGES: UtechStage[] = [
  {
    id: 'ut-step-1',
    num: '01',
    badge: UTECH_ROADMAP_4STEPS[0].step,
    stepShort: 'BƯỚC 01 · HỌC',
    short: 'Nguyên lý & Nền tảng',
    title: UTECH_ROADMAP_4STEPS[0].title,
    metaStage: 'Đại học chính quy',
    metaMethod: 'Tư duy bài toán thật',
    metaGoal: 'Nền tảng KH Kỹ thuật – Kinh tế',
    icon: Compass,
    x: 82,
    y: 252,
    cardX: 18,
    cardY: 144,
    cardW: 184,
    progressPct: 12,
    detailBullets: [
      UTECH_ROADMAP_4STEPS[0].desc,
      'Định hướng lộ trình theo 3 Khoa · 6 Ngành Đại học ứng dụng thực hành của UTECH.',
    ],
  },
  {
    id: 'ut-step-2',
    num: '02',
    badge: UTECH_ROADMAP_4STEPS[1].step,
    stepShort: 'BƯỚC 02 · THỰC HÀNH',
    short: 'Lab & Xưởng trường',
    title: UTECH_ROADMAP_4STEPS[1].title,
    metaStage: 'Song song lý thuyết',
    metaMethod: 'Lab & Mô phỏng',
    metaGoal: 'Thành thạo công cụ chuyên ngành',
    icon: Wrench,
    x: 224,
    y: 190,
    cardX: 138,
    cardY: 242,
    cardW: 188,
    progressPct: 44,
    detailBullets: [
      UTECH_ROADMAP_4STEPS[1].desc,
      'Rèn tay nghề trực tiếp trên thiết bị đo lường, mạch nhúng, điều khiển và phần mềm quản trị.',
    ],
  },
  {
    id: 'ut-step-3',
    num: '03',
    badge: UTECH_ROADMAP_4STEPS[2].step,
    stepShort: 'BƯỚC 03 · THỰC TẬP',
    short: 'Thực chiến 500+ DN',
    title: UTECH_ROADMAP_4STEPS[2].title,
    metaStage: 'Môi trường DN thật',
    metaMethod: '500+ Đối tác đồng hành',
    metaGoal: 'Tác phong & quy trình thực tế',
    icon: Building2,
    x: 366,
    y: 126,
    cardX: 214,
    cardY: 36,
    cardW: 188,
    progressPct: 74,
    detailBullets: [
      UTECH_ROADMAP_4STEPS[2].desc,
      'Cọ xát quy trình sản xuất – dịch vụ tại tập đoàn công nghệ, nhà máy tự động và hệ thống lưu trú.',
    ],
  },
  {
    id: 'ut-step-4',
    num: '04',
    badge: UTECH_ROADMAP_4STEPS[3].step,
    stepShort: 'BƯỚC 04 · LÀM VIỆC',
    short: 'Hội nhập & Lập nghiệp',
    title: UTECH_ROADMAP_4STEPS[3].title,
    metaStage: 'Đầu ra Kỹ sư / Cử nhân',
    metaMethod: 'Anh · Trung · Nhật',
    metaGoal: 'Làm việc độc lập & hội nhập',
    icon: GraduationCap,
    x: 502,
    y: 60,
    cardX: 374,
    cardY: 148,
    cardW: 188,
    progressPct: 100,
    detailBullets: [
      UTECH_ROADMAP_4STEPS[3].desc,
      'Tạo giá trị thực tiễn ngay khi tốt nghiệp cùng mạng lưới tuyển dụng trong nước & FDI.',
    ],
  },
];

// Smooth ascending diagonal S-Curve passing through all 4 milestone coordinates
const UTECH_JOURNEY_PATH =
  'M 44 268 C 60 261, 68 258, 82 252 C 132 230, 174 212, 224 190 C 274 168, 316 148, 366 126 C 416 104, 456 82, 502 60';

export const UtechRoadmapSCurve: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const activeStage = UTECH_ROADMAP_STAGES[activeIdx] || UTECH_ROADMAP_STAGES[0];
  const dashOffset = 100 - activeStage.progressPct;

  return (
    <div
      className="rm-v2-wrap ut-rm-wrap"
      onMouseDown={(e) => e.stopPropagation()}
      onPointerDown={(e) => e.stopPropagation()}
    >
      {/* Top Stage: Emerald Elevated Ascending Journey Map (4 Milestones) */}
      <div className="rm-v2-stage">
        <div className="rm-v2-stage-top">
          <span className="rm-v2-stage-chip">
            <Sparkles size={11} />
            <span>HÀNH TRÌNH ĐẠI HỌC ỨNG DỤNG · 4 BƯỚC</span>
          </span>
          <span className="rm-v2-stage-step">
            BƯỚC <strong>{activeStage.num}</strong> / 04
          </span>
        </div>

        <svg
          viewBox="0 0 580 318"
          className="rm-v2-svg"
          role="img"
          aria-label="Lộ trình 4 bước thực hành tại UTECH"
        >
          <defs>
            <linearGradient id="utRmTrackGlow" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#34d399" />
              <stop offset="55%" stopColor="#f7ca44" />
              <stop offset="100%" stopColor="#fde68a" />
            </linearGradient>
            <linearGradient id="utRmAreaFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f7ca44" stopOpacity="0.16" />
              <stop offset="55%" stopColor="#10b981" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#053525" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="utRmPeakHalo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#f7ca44" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#f7ca44" stopOpacity="0" />
            </radialGradient>
            <filter id="utRmGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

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

          <path
            d={`${UTECH_JOURNEY_PATH} L 502 308 L 44 308 Z`}
            fill="url(#utRmAreaFill)"
          />

          <circle cx="502" cy="60" r="58" fill="url(#utRmPeakHalo)" />

          <path
            d={UTECH_JOURNEY_PATH}
            fill="none"
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="13"
            strokeLinecap="round"
          />
          <path
            d={UTECH_JOURNEY_PATH}
            fill="none"
            stroke="rgba(255,255,255,0.34)"
            strokeWidth="2"
            strokeDasharray="5 7"
            strokeLinecap="round"
          />

          <path
            d={UTECH_JOURNEY_PATH}
            fill="none"
            stroke="url(#utRmTrackGlow)"
            strokeWidth="6.5"
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray="100"
            strokeDashoffset={dashOffset}
            filter="url(#utRmGlow)"
            style={{ transition: 'stroke-dashoffset 0.45s cubic-bezier(0.22, 0.8, 0.3, 1)' }}
          />

          {UTECH_ROADMAP_STAGES.map((st, idx) => {
            const Icon = st.icon;
            const isActive = idx === activeIdx;
            const isReached = idx <= activeIdx;
            const isSummit = idx === UTECH_ROADMAP_STAGES.length - 1;
            const cardCenterX = st.cardX + st.cardW / 2;
            const attachY = st.cardY < st.y ? st.cardY + 52 : st.cardY;

            return (
              <g
                key={st.id}
                style={{ cursor: 'pointer' }}
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIdx(idx);
                }}
              >
                <line
                  x1={st.x}
                  y1={st.y}
                  x2={Math.min(st.cardX + st.cardW - 22, Math.max(st.cardX + 22, cardCenterX))}
                  y2={attachY}
                  stroke={isActive ? '#f7ca44' : 'rgba(255,255,255,0.3)'}
                  strokeWidth={isActive ? 2 : 1.3}
                  strokeDasharray={isActive ? 'none' : '3 3'}
                />

                <g>
                  <rect
                    x={st.cardX}
                    y={st.cardY}
                    width={st.cardW}
                    height="52"
                    rx="12"
                    fill={
                      isActive
                        ? '#ffffff'
                        : isSummit
                          ? 'rgba(247, 202, 68, 0.16)'
                          : 'rgba(255, 255, 255, 0.12)'
                    }
                    stroke={
                      isActive
                        ? '#f7ca44'
                        : isSummit
                          ? 'rgba(247, 202, 68, 0.55)'
                          : 'rgba(255, 255, 255, 0.26)'
                    }
                    strokeWidth={isActive ? 2.2 : 1.1}
                  />
                  <text
                    x={st.cardX + 12}
                    y={st.cardY + 19}
                    fill={isActive ? '#0a784a' : '#fde07a'}
                    fontSize="10"
                    fontWeight="800"
                    letterSpacing="0.06em"
                  >
                    {st.stepShort}
                  </text>
                  <text
                    x={st.cardX + 12}
                    y={st.cardY + 39}
                    fill={isActive ? '#063d2b' : '#ffffff'}
                    fontSize="12.5"
                    fontWeight="900"
                  >
                    {st.short}
                  </text>
                </g>

                {isActive && (
                  <circle cx={st.x} cy={st.y} r="28" fill="#f7ca44" opacity="0.22" />
                )}

                <circle
                  cx={st.x}
                  cy={st.y}
                  r={isActive ? 21 : isSummit ? 20 : 18}
                  fill={isActive ? '#f7ca44' : isReached ? '#0d8a58' : '#06402c'}
                  stroke={isActive ? '#ffffff' : isReached ? '#f7ca44' : 'rgba(255,255,255,0.52)'}
                  strokeWidth={isActive ? 2.8 : 2}
                />

                <foreignObject x={st.x - 12} y={st.y - 12} width="24" height="24" style={{ pointerEvents: 'none' }}>
                  <div
                    style={{
                      display: 'grid',
                      placeItems: 'center',
                      width: '100%',
                      height: '100%',
                      color: isActive ? '#063d2b' : '#ffffff',
                    }}
                  >
                    <Icon size={isActive ? 18 : 15} strokeWidth={2.2} />
                  </div>
                </foreignObject>
              </g>
            );
          })}
        </svg>

        <div className="rm-v2-stage-foot">
          <span>Bắt đầu · Tân sinh viên UTECH</span>
          <span>Đích đến · Kỹ sư, Cử nhân thực hành</span>
        </div>
      </div>

      {/* Bottom Stage: Elevated Stage Detail Inspector */}
      <div className="rm-v2-inspector">
        <div className="rm-v2-stepper">
          {UTECH_ROADMAP_STAGES.map((st, idx) => {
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
                {idx < UTECH_ROADMAP_STAGES.length - 1 && (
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
            <span>{activeStage.metaStage}</span>
          </div>
          <div className="rm-v2-meta-item">
            <FlaskConical size={13} />
            <span>{activeStage.metaMethod}</span>
          </div>
          <div className="rm-v2-meta-item">
            <BookOpen size={13} />
            <span>{activeStage.metaGoal}</span>
          </div>
        </div>

        <ul className="rm-v2-bullets">
          {activeStage.detailBullets.map((b) => (
            <li key={b}>
              <CheckCircle2 size={14} className="rm-v2-chk" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
