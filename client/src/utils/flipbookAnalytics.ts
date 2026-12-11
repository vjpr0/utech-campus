import { useEffect, useRef } from 'react';
import type { SchoolCode } from '../types';

export type FlipbookEventType = 'book_open' | 'page_view' | 'cta_click' | 'slide_mode';

const SESSION_KEY = 'fb_analytics_sid';
const REF_KEY = 'fb_analytics_ref';

function getSessionId(): string {
  if (typeof window === 'undefined') return 'ssr';
  try {
    let sid = window.sessionStorage.getItem(SESSION_KEY);
    if (!sid) {
      sid = `sid_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
      window.sessionStorage.setItem(SESSION_KEY, sid);
    }
    return sid;
  } catch {
    return `sid_${Date.now().toString(36)}`;
  }
}

export function getFlipbookRefCode(): string {
  return getRefCode();
}

function getRefCode(): string {
  if (typeof window === 'undefined') return '';
  try {
    const params = new URLSearchParams(window.location.search);
    const fromQuery = (params.get('ref') || params.get('utm_source') || '')
      .trim()
      .replace(/[^a-zA-Z0-9._-]/g, '')
      .slice(0, 40);
    if (fromQuery) {
      window.sessionStorage.setItem(REF_KEY, fromQuery);
      return fromQuery;
    }
    return window.sessionStorage.getItem(REF_KEY) || '';
  } catch {
    return '';
  }
}

function detectDeviceType(): 'mobile' | 'desktop' {
  if (typeof window === 'undefined') return 'desktop';
  if (
    window.matchMedia?.('(max-width: 900px)').matches ||
    /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)
  ) {
    return 'mobile';
  }
  return 'desktop';
}

export function trackFlipbookEvent(opts: {
  school: SchoolCode;
  eventType: FlipbookEventType;
  pageNum: number;
  targetLabel?: string;
  durationMs?: number;
}): void {
  if (typeof window === 'undefined') return;

  const payload = JSON.stringify({
    school: opts.school,
    session_id: getSessionId(),
    event_type: opts.eventType,
    page_num: Math.max(1, Math.round(opts.pageNum)),
    target_label: (opts.targetLabel || '').slice(0, 120),
    duration_ms: Math.max(0, Math.round(opts.durationMs || 0)),
    device_type: detectDeviceType(),
    ref_code: getRefCode(),
  });

  try {
    if (typeof navigator.sendBeacon === 'function') {
      const blob = new Blob([payload], { type: 'text/plain;charset=UTF-8' });
      const queued = navigator.sendBeacon('/api/analytics/flipbook', blob);
      if (queued) return;
    }
    void fetch('/api/analytics/flipbook', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: payload,
      keepalive: true,
    }).catch(() => undefined);
  } catch {
    // Telemetry failures must never impact flipbook UX
  }
}

/**
 * Tracks book open + time spent on each flipbook page non-blockingly via sendBeacon.
 */
export function useFlipbookAnalytics(
  school: SchoolCode,
  currentPageIdx: number,
  resolvePageLabel: (pageIdx: number) => string
): void {
  const resolveRef = useRef(resolvePageLabel);

  useEffect(() => {
    resolveRef.current = resolvePageLabel;
  }, [resolvePageLabel]);

  useEffect(() => {
    trackFlipbookEvent({
      school,
      eventType: 'book_open',
      pageNum: 1,
      targetLabel: `Mở cẩm nang ${school.toUpperCase()}`,
    });
  }, [school]);

  useEffect(() => {
    const pageNum = currentPageIdx + 1;
    const label = resolveRef.current(currentPageIdx);
    const enteredAt = Date.now();
    let flushed = false;

    const flush = () => {
      if (flushed) return;
      const elapsed = Date.now() - enteredAt;
      if (elapsed < 800) return;
      flushed = true;
      trackFlipbookEvent({
        school,
        eventType: 'page_view',
        pageNum,
        targetLabel: label,
        durationMs: Math.min(600_000, elapsed),
      });
    };

    const onVisibilityChange = () => {
      if (document.visibilityState === 'hidden') flush();
    };
    window.addEventListener('pagehide', flush);
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      window.removeEventListener('pagehide', flush);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      flush();
    };
  }, [school, currentPageIdx]);
}
