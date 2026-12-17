/**
 * Flipbook Entry Orchestrator (/salekit/flipbook)
 * --------------------------------------------------------------------------
 * CONVENTION FOR CO-AUTHORS:
 *   - Routes ?school=ctech -> untouched CTECH `SalekitFlipbook.tsx`
 *   - Routes ?school=utech -> isolated 24-page `UtechFlipbook.tsx`
 *   - Routes ?school=thpt -> THPT Hà Nội
 */
import React, { Suspense, lazy } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowLeftRight } from 'lucide-react';
import { FlipbookSchoolSelector, type SchoolFlipbookId } from '../components/FlipbookSchoolSelector';

const loadThptFlipbook = () => import('./SalekitThptFlipbook').then((m) => ({ default: m.SalekitThptFlipbook }));
const ThptFlipbook = lazy(loadThptFlipbook);
const loadCtechFlipbook = () => import('./SalekitFlipbook').then((m) => ({ default: m.SalekitFlipbook }));
const loadUtechFlipbook = () => import('./UtechFlipbook').then((m) => ({ default: m.UtechFlipbook }));

const SalekitFlipbook = lazy(loadCtechFlipbook);
const UtechFlipbook = lazy(loadUtechFlipbook);

export const FlipbookEntry: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const school = searchParams.get('school');

  const handlePreloadSchool = (id: SchoolFlipbookId): Promise<unknown> => {
    if (id === 'thpt') return loadThptFlipbook();
    if (id === 'ctech') return loadCtechFlipbook();
    return loadUtechFlipbook();
  };

  const handleSwitchBack = () => {
    setSearchParams({});
  };

  if (school === 'ctech' || school === 'utech' || school === 'thpt') {
    return (
      <>
        <Suspense fallback={<div style={{ minHeight: '100vh', background: '#f4f9f6' }} />}>
          {school === 'ctech' ? <SalekitFlipbook /> : school === 'thpt' ? <ThptFlipbook /> : <UtechFlipbook />}
        </Suspense>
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
          try {
            window.sessionStorage.setItem('flipbook_skip_intro', '1');
          } catch {
            // ignore storage errors
          }
        }
        setSearchParams({ school: id });
      }}
    />
  );
};
