import React, { useState, useEffect } from 'react';
import { Check, ChevronLeft, ChevronRight, MapPin, Sparkles, Compass, Pause, Play } from 'lucide-react';
import {
  CAMPUS_BUILDINGS,
  EDUCATION_TRACKS,
  EVENT_PHOTO_STACK,
  FIVE_C_PETALS,
} from '../data/flipbookData';
import { SafeImage } from './SafeImage';

const stopProps = {
  onMouseDown: (e: React.SyntheticEvent) => e.stopPropagation(),
  onPointerDown: (e: React.SyntheticEvent) => e.stopPropagation(),
  onTouchStart: (e: React.SyntheticEvent) => e.stopPropagation(),
};

/* 1. Expandable Accordion Pillars for 6 Education Tracks (Page 04) */
export const EducationAccordionPillars: React.FC = () => {
  const [activeId, setActiveId] = useState<string>(EDUCATION_TRACKS[1].id);

  return (
    <div className="ux-pillars" {...stopProps}>
      {EDUCATION_TRACKS.map((tr) => {
        const isOpen = tr.id === activeId;
        return (
          <button
            key={tr.id}
            type="button"
            className={`ux-pillar ${isOpen ? 'is-open' : ''}`}
            onClick={() => setActiveId(tr.id)}
          >
            <span className="ux-pillar-aud">{tr.audience}</span>
            {isOpen ? (
              <div className="ux-pillar-body">
                <span className="ux-pillar-badge">{tr.badge}</span>
                <h4>{tr.program}</h4>
                <div className="ux-pillar-meta">
                  <span>Thời gian: <strong>{tr.duration}</strong></span>
                </div>
                <p className="ux-pillar-outcome">{tr.outcome}</p>
                <ul>
                  {tr.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
            ) : (
              <span className="ux-pillar-collapsed-hint">Chạm để mở →</span>
            )}
          </button>
        );
      })}
    </div>
  );
};

/* 2. 5C Radial Lotus Hub (Page 05) */
export const FiveCRadialHub: React.FC = () => {
  const [idx, setIdx] = useState<number>(0);
  const current = FIVE_C_PETALS[idx];

  return (
    <div className="ux-5c-hub" {...stopProps}>
      <div className="ux-5c-petals">
        {FIVE_C_PETALS.map((p, i) => (
          <button
            key={p.key}
            type="button"
            className={`ux-5c-petal ${i === idx ? 'active' : ''}`}
            onClick={() => setIdx(i)}
          >
            <span className="c-key">{p.key}</span>
            <span className="c-title">{p.title}</span>
          </button>
        ))}
      </div>

      <div className="ux-5c-center">
        <span className="ux-5c-metric">{current.metric}</span>
        <h3>{current.key} · {current.title}</h3>
        <p>{current.shortDesc}</p>
      </div>
    </div>
  );
};

/* 3. Interactive Campus Map N01-N05 + Wide Photo Preview (Page 11) */
export const CampusMapInteractive: React.FC<{ onGoVr?: () => void }> = ({ onGoVr }) => {
  const [selectedId, setSelectedId] = useState<string>('N01');
  const active = CAMPUS_BUILDINGS.find((b) => b.id === selectedId) || CAMPUS_BUILDINGS[0];

  const shortTitles: Record<string, string> = {
    N01: 'Hội trường · CNTT',
    N02: 'Xưởng Ô tô · KTX',
    N03: 'Y tế · Sắc đẹp',
    N04: 'Ngoại ngữ · Bếp',
    N05: 'Hiệu bộ · Thư viện',
  };

  return (
    <div className="ux-map-wrap unified" {...stopProps}>
      <div className="ux-map-board" role="region" aria-label="Sơ đồ 5 tòa nhà N01 đến N05">
        <div className="ux-map-grid unified">
          {CAMPUS_BUILDINGS.map((b) => (
            <button
              key={b.id}
              type="button"
              className={`map-block has-thumb ${selectedId === b.id ? 'active' : ''}`}
              onClick={() => setSelectedId(b.id)}
            >
              <div className="map-block-thumb">
                <SafeImage src={b.image} alt={b.name} />
              </div>
              <div className="map-block-meta">
                <strong>{b.code}</strong>
                <span>{shortTitles[b.id] || b.name}</span>
              </div>
            </button>
          ))}
          <div className="map-yard unified">
            <MapPin size={15} />
            <div>
              <strong>Quảng trường &amp; Sân bóng</strong>
              <span>Khuôn viên 22.000m²</span>
            </div>
          </div>
        </div>
      </div>

      {/* Wide Photo Preview Card */}
      <div className="ux-map-float-card wide-preview">
        <div className="ux-map-wide-img">
          <SafeImage src={active.image} alt={active.name} />
        </div>
        <div className="ux-map-float-info">
          <div className="ux-map-info-head">
            <strong>{active.name}</strong>
            {onGoVr && (
              <button type="button" className="ux-map-vr-btn" onClick={onGoVr}>
                <Compass size={13} /> Xem VR Tour 360° →
              </button>
            )}
          </div>
          <div className="ux-map-tags">
            {active.facilities.map((f) => (
              <span key={f}>{f}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

/* 4. Interactive Polaroid Photo Evidence Stack (Page 14 / Scholarships) */
export const PhotoEvidenceStack: React.FC = () => {
  const [idx, setIdx] = useState<number>(0);
  const [autoPlay, setAutoPlay] = useState<boolean>(true);
  const item = EVENT_PHOTO_STACK[idx];

  useEffect(() => {
    if (!autoPlay) return;
    const timer = window.setInterval(() => {
      setIdx((i) => (i + 1) % EVENT_PHOTO_STACK.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [autoPlay]);

  const prev = () => setIdx((i) => (i - 1 + EVENT_PHOTO_STACK.length) % EVENT_PHOTO_STACK.length);
  const next = () => setIdx((i) => (i + 1) % EVENT_PHOTO_STACK.length);

  return (
    <div
      className="ux-stack-wrap"
      {...stopProps}
      onMouseEnter={() => setAutoPlay(false)}
      onMouseLeave={() => setAutoPlay(true)}
    >
      <div className="ux-stack-card">
        <div className="ux-stack-img-wrap">
          <SafeImage src={item.image} alt={item.title} />
          <span className="ux-stack-tag">{item.tag}</span>
        </div>
        <div className="ux-stack-caption">
          <strong>{item.title}</strong>
          <p>{item.caption}</p>
        </div>
      </div>

      <div className="ux-stack-controls">
        <button type="button" onClick={prev} aria-label="Ảnh trước">
          <ChevronLeft size={16} />
        </button>
        <div className="ux-stack-dots">
          {EVENT_PHOTO_STACK.map((ev, i) => (
            <button
              key={ev.id}
              type="button"
              className={i === idx ? 'active' : ''}
              onClick={() => setIdx(i)}
              aria-label={ev.title}
            />
          ))}
        </div>
        <div className="ux-stack-right-btns">
          <button
            type="button"
            className="ux-stack-play-btn"
            onClick={() => setAutoPlay((p) => !p)}
            aria-label={autoPlay ? 'Tạm dừng tự động trượt' : 'Tiếp tục tự động trượt'}
            title={autoPlay ? 'Đang tự động trượt' : 'Đã tạm dừng'}
          >
            {autoPlay ? <Pause size={12} /> : <Play size={12} />}
          </button>
          <button type="button" onClick={next} aria-label="Ảnh tiếp theo">
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

/* 5. Major Fit Simulator 0% -> 100% (Right Page of Each Major) */
export const MajorFitSimulator: React.FC<{
  majorId: string;
  questions: string[];
  companies: string[];
}> = ({ majorId, questions, companies }) => {
  const [checked, setChecked] = useState<Record<number, boolean>>({});
  const count = Object.values(checked).filter(Boolean).length;
  const pct = Math.round((count / Math.max(1, questions.length)) * 100);

  const toggle = (i: number) => {
    setChecked((prev) => ({ ...prev, [i]: !prev[i] }));
  };

  return (
    <div className="ux-fit-wrap" {...stopProps} key={majorId}>
      <div className="ux-fit-head">
        <span><Sparkles size={13} /> Thử độ hợp với ngành</span>
        <strong>{pct}%</strong>
      </div>
      <div className="ux-fit-bar">
        <div className="ux-fit-fill" style={{ width: `${pct}%` }} />
      </div>
      <div className="ux-fit-list">
        {questions.map((q, i) => {
          const active = !!checked[i];
          return (
            <button
              key={q}
              type="button"
              className={`ux-fit-item ${active ? 'active' : ''}`}
              onClick={() => toggle(i)}
            >
              <span className="box">{active && <Check size={12} />}</span>
              <span>{q}</span>
            </button>
          );
        })}
      </div>

      <div className="ux-company-row">
        <span className="lbl">Doanh nghiệp đón nhận:</span>
        <div className="chips">
          {companies.map((c) => (
            <span key={c}>{c}</span>
          ))}
        </div>
      </div>
    </div>
  );
};
