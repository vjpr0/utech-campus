import React, { useState } from 'react';
import {
  GraduationCap,
  Lightbulb,
  BookOpen,
  Clock,
  Award,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';

interface RichStage {
  id: string;
  num: string;
  badge: string;
  short: string;
  title: string;
  duration: string;
  cert: string;
  outcome: string;
  side: 'left' | 'right';
  x: number;
  y: number;
  color: string;
  summaryBullets: string[];
  detailBullets: string[];
}

const CTECH_GREEN = '#08734d';
const CTECH_DARK = '#073f30';

const RICH_STAGES: RichStage[] = [
  {
    id: 'stage-1',
    num: '1',
    badge: 'CHẶNG 01 · KHỞI ĐẦU',
    short: 'Định hướng & Nhập học',
    title: 'Định hướng Nghề nghiệp & Nhập học',
    duration: 'Học kỳ 1 · Khởi động',
    cert: 'Hồ sơ năng lực cá nhân',
    outcome: 'Chọn đúng 1–2 ngành mũi nhọn',
    side: 'right',
    x: 158,
    y: 304,
    color: CTECH_GREEN,
    summaryBullets: [],
    detailBullets: [
      'Tư vấn 1:1 chọn đúng chuyên ngành trong 7 Khoa · 34 ngành CTECH.',
      'Xây dựng lộ trình học tập cá nhân hóa ngay từ tuần sinh hoạt công dân.',
      'Kết nối cố vấn học tập & làm quen môi trường Campus 22.000 m².',
    ],
  },
  {
    id: 'stage-2',
    num: '2',
    badge: 'CHẶNG 02 · NỀN TẢNG',
    short: 'Thực hành Lab 70%',
    title: 'Thực hành Chuyên sâu tại Xưởng & Lab (70%)',
    duration: 'Học kỳ 2 – 3 · Thực chiến',
    cert: 'Chứng nhận tay nghề cơ sở',
    outcome: '70% thời lượng cầm tay chỉ việc',
    side: 'left',
    x: 382,
    y: 248,
    color: CTECH_GREEN,
    summaryBullets: [],
    detailBullets: [
      'Trực tiếp thao tác trên máy CNC, xe điện, mạch bán dẫn, phòng Lab chuẩn doanh nghiệp.',
      'Học theo dự án thực tế cùng giảng viên doanh nghiệp giàu kinh nghiệm.',
      'Đánh giá năng lực định kỳ bằng sản phẩm và bài thực hành thực tế.',
    ],
  },
  {
    id: 'stage-3',
    num: '3',
    badge: 'CHẶNG 03 · HỘI NHẬP',
    short: 'Ngoại ngữ & 5S',
    title: 'Ngoại ngữ Quốc tế & Tác phong Doanh nghiệp 5S',
    duration: 'Học kỳ 3 – 4 · Tăng tốc',
    cert: 'Chuẩn Ngoại ngữ & Kỷ luật 5S',
    outcome: 'Sẵn sàng phỏng vấn doanh nghiệp Nhật · Đức · Hàn',
    side: 'right',
    x: 154,
    y: 184,
    color: CTECH_GREEN,
    summaryBullets: [],
    detailBullets: [
      'Tăng cường ngoại ngữ giao tiếp & chuyên ngành (Nhật N4/N3, Hàn, Đức, Anh).',
      'Rèn tác phong công nghiệp 5S, kỹ năng làm việc nhóm và thuyết trình.',
      'Tham gia ngày hội sáng tạo, cuộc thi tay nghề và hội thảo chuyên đề.',
    ],
  },
  {
    id: 'stage-4',
    num: '4',
    badge: 'CHẶNG 04 · THỰC TẬP',
    short: 'Thực tập 500+ DN',
    title: 'Thực tập Có lương tại 500+ Doanh nghiệp Đối tác',
    duration: 'Học kỳ 5 · Trải nghiệm thật',
    cert: 'Chứng nhận Thực tập Doanh nghiệp',
    outcome: 'Tối thiểu 6 tháng thực hành có thu nhập',
    side: 'left',
    x: 388,
    y: 120,
    color: CTECH_GREEN,
    summaryBullets: [],
    detailBullets: [
      'Làm việc trực tiếp tại dây chuyền, phòng kỹ thuật của 500+ đối tác lớn.',
      'Hưởng trợ cấp thực tập và đánh giá trực tiếp từ quản lý doanh nghiệp.',
      'Cơ hội nhận học bổng Hokusei Nissan, Terumo, TSUNAGU ngay khi còn học.',
    ],
  },
  {
    id: 'stage-5',
    num: '5',
    badge: 'CHẶNG 05 · VỀ ĐÍCH',
    short: 'Việc làm & Quốc tế',
    title: 'Tốt nghiệp, Việc làm 97–100% & Liên thông Quốc tế',
    duration: 'Học kỳ 6 · Tốt nghiệp',
    cert: 'Bằng Cử nhân / Kỹ sư thực hành',
    outcome: '97–100% có việc làm hoặc phái cử QT',
    side: 'right',
    x: 274,
    y: 66,
    color: CTECH_GREEN,
    summaryBullets: [],
    detailBullets: [
      '100% sinh viên tốt nghiệp được giới thiệu việc làm đúng chuyên ngành.',
      'Phái cử kỹ thuật viên sang Nhật Bản, CHLB Đức, Hàn Quốc, Canada.',
      'Liên thông thẳng lên Đại học trong nước & các trường đối tác quốc tế.',
    ],
  },
];

export const RoadmapSCurve: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const activeStage = RICH_STAGES[activeIdx] || RICH_STAGES[0];

  const labelOffsets: Record<string, { dx: number; anchor: 'start' | 'end'; boxX: number; boxW: number }> = {
    'stage-1': { dx: 26, anchor: 'start', boxX: 26, boxW: 166 },
    'stage-2': { dx: -26, anchor: 'end', boxX: -182, boxW: 156 },
    'stage-3': { dx: -26, anchor: 'end', boxX: -144, boxW: 118 },
    'stage-4': { dx: -26, anchor: 'end', boxX: -168, boxW: 142 },
    'stage-5': { dx: 26, anchor: 'start', boxX: 26, boxW: 152 },
  };

  return (
    <div
      className="rm-rich-wrap"
      onMouseDown={(e) => e.stopPropagation()}
      onPointerDown={(e) => e.stopPropagation()}
    >
      {/* Full-width Expanded S-Curve Roadmap */}
      <div className="rm-map-stage expanded">
        <div className="rm-center-svg expanded">
          <svg viewBox="0 0 540 370" className="rm-scurve-svg" role="img" aria-label="Lộ trình đào tạo toàn diện CTECH">
            <defs>
              <linearGradient id="rmRoadGrad" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="#063d2b" />
                <stop offset="50%" stopColor="#08734d" />
                <stop offset="100%" stopColor="#0a8a5c" />
              </linearGradient>
            </defs>

            {/* Large Winding S-curve road */}
            <path
              d="M 96 332 C 110 292, 412 296, 388 248 C 364 198, 136 226, 152 182 C 166 138, 412 162, 390 118 C 368 78, 274 96, 274 44"
              fill="none"
              stroke="url(#rmRoadGrad)"
              strokeWidth="32"
              strokeLinecap="round"
            />
            <path
              d="M 96 332 C 110 292, 412 296, 388 248 C 364 198, 136 226, 152 182 C 166 138, 412 162, 390 118 C 368 78, 274 96, 274 44"
              fill="none"
              stroke="#ffffff"
              strokeWidth="2.8"
              strokeDasharray="9 9"
              strokeLinecap="round"
              opacity="0.9"
            />

            {/* Top Graduation Badge */}
            <g transform="translate(274, 30)">
              <circle cx="0" cy="0" r="24" fill="#edf7f1" stroke={CTECH_GREEN} strokeWidth="2.5" />
              <foreignObject x="-14" y="-14" width="28" height="28">
                <div style={{ display: 'grid', placeItems: 'center', width: '100%', height: '100%', color: CTECH_DARK }}>
                  <GraduationCap size={21} />
                </div>
              </foreignObject>
            </g>

            {/* Bottom Start Badge */}
            <g transform="translate(82, 334)">
              <circle cx="0" cy="0" r="24" fill="#f9c640" stroke={CTECH_DARK} strokeWidth="2.5" />
              <foreignObject x="-14" y="-14" width="28" height="28">
                <div style={{ display: 'grid', placeItems: 'center', width: '100%', height: '100%', color: CTECH_DARK }}>
                  <Lightbulb size={20} />
                </div>
              </foreignObject>
            </g>

            {/* 5 Interactive Milestone Pins + Compact Stage Labels */}
            {RICH_STAGES.map((st, idx) => {
              const isActive = idx === activeIdx;
              const off = labelOffsets[st.id];
              return (
                <g
                  key={st.id}
                  transform={`translate(${st.x}, ${st.y})`}
                  style={{ cursor: 'pointer' }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveIdx(idx);
                  }}
                >
                  {isActive && (
                    <circle cx="0" cy="0" r="26" fill={CTECH_GREEN} opacity="0.2" />
                  )}
                  <circle
                    cx="0"
                    cy="0"
                    r={isActive ? 19 : 15}
                    fill={isActive ? CTECH_GREEN : '#ffffff'}
                    stroke={isActive ? '#f9c640' : CTECH_GREEN}
                    strokeWidth={isActive ? 3.2 : 2.8}
                  />
                  <text
                    x="0"
                    y="5"
                    textAnchor="middle"
                    fill={isActive ? '#ffffff' : CTECH_DARK}
                    fontSize={isActive ? 14 : 13}
                    fontWeight="900"
                  >
                    {st.num}
                  </text>

                  {/* Compact stage label pill directly attached to milestone */}
                  <rect
                    x={off.boxX}
                    y="-16"
                    width={off.boxW}
                    height="32"
                    rx="10"
                    fill={isActive ? CTECH_GREEN : '#ffffff'}
                    stroke={isActive ? CTECH_DARK : '#c4dfd0'}
                    strokeWidth="1.5"
                  />
                  <text
                    x={off.boxX + off.boxW / 2}
                    y="4"
                    textAnchor="middle"
                    fill={isActive ? '#ffffff' : CTECH_DARK}
                    fontSize="12"
                    fontWeight="800"
                  >
                    {st.short}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* Rich Interactive Stage Inspector */}
      <div className="rm-rich-inspector">
        <div className="rm-insp-top">
          <div className="rm-stage-pills">
            {RICH_STAGES.map((st, idx) => (
              <button
                key={st.id}
                type="button"
                className={`rm-stage-pill ${idx === activeIdx ? 'active' : ''}`}
                style={idx === activeIdx ? { background: st.color, borderColor: st.color } : undefined}
                onClick={() => setActiveIdx(idx)}
              >
                0{idx + 1}
              </button>
            ))}
          </div>
          <span className="rm-detail-badge" style={{ background: `${activeStage.color}18`, color: activeStage.color }}>
            <Sparkles size={11} /> {activeStage.badge}
          </span>
        </div>

        <h4>{activeStage.title}</h4>

        <div className="rm-insp-meta">
          <span><Clock size={12} /> {activeStage.duration}</span>
          <span><Award size={12} /> {activeStage.cert}</span>
          <span><BookOpen size={12} /> {activeStage.outcome}</span>
        </div>

        <ul className="rm-insp-bullets">
          {activeStage.detailBullets.map((b) => (
            <li key={b}><CheckCircle2 size={12} style={{ color: activeStage.color, flexShrink: 0 }} /> <span>{b}</span></li>
          ))}
        </ul>
      </div>
    </div>
  );
};
