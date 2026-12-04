import React, { useEffect, useRef, useState } from 'react';
import '../styles/utech-flipbook.css';

interface FlipbookRiffleIntroProps {
  schoolName: string;
  logo: string;
  onDone: () => void;
}

const RIFFLE_LEAVES = [
  { delayMs: 90, durationMs: 410, isCover: false, zIndex: 1 },
  { delayMs: 170, durationMs: 420, isCover: false, zIndex: 2 },
  { delayMs: 260, durationMs: 430, isCover: false, zIndex: 3 },
  { delayMs: 365, durationMs: 450, isCover: false, zIndex: 4 },
  { delayMs: 485, durationMs: 470, isCover: false, zIndex: 5 },
  { delayMs: 620, durationMs: 500, isCover: true, zIndex: 6 },
];

/**
 * 3D book-riffle intro overlay: rapidly flips 6 pages back from the end
 * to Cover 01 (~0.96s) at 60fps before revealing the interactive flipbook.
 */
export const FlipbookRiffleIntro: React.FC<FlipbookRiffleIntroProps> = ({
  schoolName,
  logo,
  onDone,
}) => {
  const [exiting, setExiting] = useState(false);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  const finishedRef = useRef(false);
  const finishTimerRef = useRef<number | null>(null);

  const triggerExit = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setExiting(true);
    finishTimerRef.current = window.setTimeout(() => {
      onDoneRef.current();
    }, 260);
  };

  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      onDoneRef.current();
      return;
    }

    const riffleTimer = window.setTimeout(() => {
      triggerExit();
    }, 960);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
        triggerExit();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(riffleTimer);
      window.removeEventListener('keydown', onKeyDown);
      if (finishTimerRef.current !== null) {
        window.clearTimeout(finishTimerRef.current);
      }
    };
  }, []);

  return (
    <div
      className={`fb-riffle-overlay ${exiting ? 'is-exiting' : ''}`}
      onClick={triggerExit}
      role="presentation"
      title="Nhấn bất kỳ đâu để bỏ qua hiệu ứng"
    >
      <div className="fb-riffle-stage">
        <div className="fb-riffle-book">
          <div className="fb-riffle-spine" />
          <div className="fb-riffle-base-page">
            <div className="fb-riffle-cover-inner">
              <span className="fb-riffle-kicker">CẨM NANG TUYỂN SINH</span>
              <div className="fb-riffle-logo-wrap">
                <img src={logo} alt={schoolName} />
              </div>
              <strong className="fb-riffle-title">{schoolName}</strong>
            </div>
          </div>

          {RIFFLE_LEAVES.map((leaf, idx) => (
            <div
              key={idx}
              className={`fb-riffle-leaf ${leaf.isCover ? 'is-cover' : ''}`}
              style={
                {
                  zIndex: leaf.zIndex,
                  '--leaf-delay': `${leaf.delayMs}ms`,
                  '--leaf-dur': `${leaf.durationMs}ms`,
                } as React.CSSProperties
              }
            >
              {leaf.isCover ? (
                <div className="fb-riffle-cover-inner">
                  <span className="fb-riffle-kicker">CẨM NANG TUYỂN SINH</span>
                  <div className="fb-riffle-logo-wrap">
                    <img src={logo} alt={schoolName} />
                  </div>
                  <strong className="fb-riffle-title">{schoolName}</strong>
                </div>
              ) : (
                <div className="fb-riffle-mock-page">
                  <div className="fb-riffle-mock-bar" />
                  <div className="fb-riffle-mock-cols">
                    <span className="fb-riffle-mock-block" />
                    <span className="fb-riffle-mock-lines" />
                  </div>
                  <div className="fb-riffle-mock-lines short" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
