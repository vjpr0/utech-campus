/**
 * Flipbook Entry Orchestrator (/salekit/flipbook)
 * --------------------------------------------------------------------------
 * CONVENTION FOR CO-AUTHORS:
 *   - Routes ?school=ctech -> untouched CTECH `SalekitFlipbook.tsx`
 *   - Routes ?school=utech -> isolated 24-page `UtechFlipbook.tsx`
 *   - Slot reserved for THPT: add `const ThptFlipbook = lazy(...)` and handle
 *     `school === 'thpt'` cleanly without altering CTECH or UTECH source files.
 */
import React, { Suspense, lazy, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowLeftRight } from 'lucide-react';
import { FlipbookSchoolSelector } from '../components/FlipbookSchoolSelector';
import { FlipbookRiffleIntro } from '../components/FlipbookRiffleIntro';

const loadCtechFlipbook = () => import('./SalekitFlipbook').then((m) => ({ default: m.SalekitFlipbook }));
const loadUtechFlipbook = () => import('./UtechFlipbook').then((m) => ({ default: m.UtechFlipbook }));

const SalekitFlipbook = lazy(loadCtechFlipbook);
const UtechFlipbook = lazy(loadUtechFlipbook);

export const FlipbookEntry: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [showRiffle, setShowRiffle] = useState(false);
  const school = searchParams.get('school');

  const handlePreloadSchool = (id: 'ctech' | 'utech'): Promise<unknown> => {
    if (id === 'ctech') return loadCtechFlipbook();
    return loadUtechFlipbook();
  };

  const handleSwitchBack = () => {
    setShowRiffle(false);
    setSearchParams({});
  };

  if (school === 'ctech' || school === 'utech') {
    return (
      <>
        <Suspense fallback={<div style={{ minHeight: '100vh', background: '#f4f9f6' }} />}>
          {school === 'ctech' ? <SalekitFlipbook /> : <UtechFlipbook />}
        </Suspense>
        {showRiffle && (
          <FlipbookRiffleIntro
            schoolName={school === 'utech' ? 'UTECH' : 'CTECH'}
            logo={school === 'utech' ? '/brochure/utech/logo-color.png' : '/brochure/ctech_logo_web.png'}
            onDone={() => setShowRiffle(false)}
          />
        )}
        <button
          type="button"
          className="fb-switch-pill"
          onClick={handleSwitchBack}
          title="Quay lại màn chọn trường (THPT · CTECH · UTECH)"
        >
          <ArrowLeftRight size={14} /> Đổi trường
        </button>
      </>
    );
  }

  return (
    <FlipbookSchoolSelector
      onPreloadSchool={handlePreloadSchool}
      onSelectSchool={(id) => {
        if (id === 'ctech' && typeof window !== 'undefined') {
          window.sessionStorage.setItem('flipbook_skip_intro', '1');
        }
        setShowRiffle(true);
        setSearchParams({ school: id });
      }}
    />
  );
};
