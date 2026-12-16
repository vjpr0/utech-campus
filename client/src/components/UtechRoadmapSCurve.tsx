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
    metaGoal: '3 Khoa · 6 Ngành ĐH',
    icon: Compass,
    x: 78,
    y: 254,
    cardX: 16,
    cardY: 148,
    cardW: 166,
    progressPct: 10,
    detailBullets: [
      UTECH_ROADMAP_4STEPS[0].desc,
      'Định hướng lộ trình học tập theo 3 Khoa · 6 Ngành Đại học ứng dụng thực hành.',
      'Rèn tư duy độc lập và phương pháp tự nghiên cứu lấy người học làm trung tâm.',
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
    metaMethod: 'Lab & Mô phỏng chuyên sâu',
    metaGoal: 'Làm chủ công cụ ngành',
    icon: Wrench,
    x: 224,
    y: 198,
    cardX: 144,
    cardY: 244,
    cardW: 166,
    progressPct: 42,
    detailBullets: [
      UTECH_ROADMAP_4STEPS[1].desc,
      'Thao tác trực tiếp trên thiết bị đo lường, mạch điện tử, tự động hóa và phần mềm quản trị.',
      'Ứng dụng kiến thức giải quyết bài toán kỹ thuật – kinh tế ngay trong từng học phần.',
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
    metaGoal: 'Tác phong công nghiệp',
    icon: Building2,
    x: 368,
    y: 124,
    cardX: 354,
    cardY: 168,
    cardW: 170,
    progressPct: 74,
    detailBullets: [
      UTECH_ROADMAP_4STEPS[2].desc,
      'Cọ xát quy trình vận hành tại doanh nghiệp công nghệ, nhà máy sản xuất và khách sạn – lữ hành.',
      'Tiếp nhận phản hồi chuyên môn trực tiếp từ chuyên gia và nhà tuyển dụng đối tác.',
    ],
  },
  {
    id: 'ut-step-4',
    num: '04',
    badge: UTECH_ROADMAP_4STEPS[3].step,
    stepShort: 'BƯỚC 04 · LÀM VIỆC',
    short: 'Hội nhập & Lập nghiệp',
    title: UTECH_ROADMAP_4STEPS[3].title,
    metaStage: 'Kỹ sư · Cử nhân ĐH',
    metaMethod: 'Anh · Trung · Nhật',
    metaGoal: 'Tự chủ chuyên môn',
    icon: GraduationCap,
    x: 508,
    y: 58,
    cardX: 292,
    cardY: 16,
    cardW: 176,
    progressPct: 100,
    detailBullets: [
      UTECH_ROADMAP_4STEPS[3].desc,
      'Kết nối tuyển dụng trực tiếp cùng chuỗi doanh nghiệp trong nước và tập đoàn FDI.',
      'Sẵn sàng thích ứng công nghệ mới, phát triển sự nghiệp bền vững ngay khi tốt nghiệp.',
    ],
  },
];

// Smooth organic ascending S-curve passing directly through all 4 milestone coordinates
const UTECH_JOURNEY_PATH =
  'M 42 268 C 56 262, 66 258, 78 254 C 134 238, 170 222, 224 198 C 278 174, 314 148, 368 124 C 422 100, 466 76, 508 58';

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
            d={`${UTECH_JOURNEY_PATH} L 508 308 L 42 308 Z`}
            fill="url(#utRmAreaFill)"
          />

          <circle cx="508" cy="58" r="56" fill="url(#utRmPeakHalo)" />

          <path
            d={UTECH_JOURNEY_PATH}
            fill="none"
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="12"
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
            strokeWidth="6"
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
            const attachY = st.cardY < st.y ? st.cardY + 46 : st.cardY;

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
                  x2={isSummit ? st.cardX + st.cardW : Math.min(st.cardX + st.cardW - 18, Math.max(st.cardX + 18, cardCenterX))}
                  y2={isSummit ? st.cardY + 23 : attachY}
                  stroke={isActive ? '#f7ca44' : 'rgba(255,255,255,0.28)'}
                  strokeWidth={isActive ? 1.8 : 1.2}
                  strokeDasharray={isActive ? 'none' : '3 3'}
                />

                <g>
                  <rect
                    x={st.cardX}
                    y={st.cardY}
                    width={st.cardW}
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
                  <text
                    x={st.cardX + 11}
                    y={st.cardY + 17}
                    fill={isActive ? '#0a784a' : '#fde07a'}
                    fontSize="9.5"
                    fontWeight="800"
                    letterSpacing="0.06em"
                  >
                    {st.stepShort}
                  </text>
                  <text
                    x={st.cardX + 11}
                    y={st.cardY + 34}
                    fill={isActive ? '#063d2b' : '#ffffff'}
                    fontSize="11.5"
                    fontWeight="900"
                  >
                    {st.short}
                  </text>
                </g>

                {isActive && (
                  <circle cx={st.x} cy={st.y} r="26" fill="#f7ca44" opacity="0.22" />
                )}

                <circle
                  cx={st.x}
                  cy={st.y}
                  r={isActive ? 19 : isSummit ? 18 : 16}
                  fill={isActive ? '#f7ca44' : isReached ? '#0d8a58' : '#06402c'}
                  stroke={isActive ? '#ffffff' : isReached ? '#f7ca44' : 'rgba(255,255,255,0.5)'}
                  strokeWidth={isActive ? 2.6 : 2}
                />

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
              <CheckCircle2 size={13} className="rm-v2-chk" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
