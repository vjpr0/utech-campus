import express, { Router, type Request, type Response } from 'express';
import { dbAdapter } from '../db.js';
import type { FlipbookEventType } from '../db/adapter.js';
import { parseCatalogSchoolParam, parseSchoolParam } from '../schools.js';
import { apiCache } from '../utils/cache.js';
import { sendInternalError } from '../utils/safeError.js';
import { requireAdminAuth } from '../middleware/auth.js';
import { createRateLimiter } from '../middleware/rateLimit.js';

export const analyticsRouter = Router();

const ALLOWED_EVENT_TYPES = new Set<FlipbookEventType>([
  'book_open',
  'page_view',
  'cta_click',
  'slide_mode',
]);

const trackRateLimit = createRateLimiter({
  keyPrefix: 'analytics-track',
  windowSeconds: 60,
  maxRequests: 600,
  message: 'Quá nhiều sự kiện thống kê trong 1 phút.',
});

// POST lightweight flipbook telemetry (supports sendBeacon text/plain and application/json)
analyticsRouter.post(
  '/flipbook',
  trackRateLimit,
  express.text({ type: 'text/plain', limit: '4kb' }),
  async (req: Request, res: Response) => {
    let rawBody: Record<string, unknown> = {};
    if (typeof req.body === 'string') {
      try {
        rawBody = JSON.parse(req.body) as Record<string, unknown>;
      } catch {
        res.status(400).json({ success: false, message: 'Dữ liệu JSON không hợp lệ.' });
        return;
      }
    } else if (req.body && typeof req.body === 'object') {
      rawBody = req.body as Record<string, unknown>;
    }

    const eventType = typeof rawBody.event_type === 'string' ? rawBody.event_type.trim() : '';
    if (!ALLOWED_EVENT_TYPES.has(eventType as FlipbookEventType)) {
      res.status(400).json({ success: false, message: 'Loại sự kiện không hợp lệ.' });
      return;
    }

    const school = parseSchoolParam(rawBody.school, 'ctech');
    const rawSession = typeof rawBody.session_id === 'string' ? rawBody.session_id.trim() : '';
    const sessionId = rawSession.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64) || 'anon';
    const rawPage = Number(rawBody.page_num);
    const pageNum = Number.isFinite(rawPage) ? Math.min(200, Math.max(1, Math.round(rawPage))) : 1;
    const rawDur = Number(rawBody.duration_ms);
    const durationMs = Number.isFinite(rawDur)
      ? Math.min(600_000, Math.max(0, Math.round(rawDur)))
      : 0;
    const targetLabel =
      typeof rawBody.target_label === 'string' ? rawBody.target_label.trim().slice(0, 120) : '';
    const deviceType = rawBody.device_type === 'mobile' ? 'mobile' : 'desktop';
    const rawRef = typeof rawBody.ref_code === 'string' ? rawBody.ref_code.trim() : '';
    const refCode = rawRef.replace(/[^a-zA-Z0-9._-]/g, '').slice(0, 40);

    try {
      await dbAdapter.recordFlipbookEvent({
        school,
        session_id: sessionId,
        event_type: eventType as FlipbookEventType,
        page_num: pageNum,
        target_label: targetLabel,
        duration_ms: durationMs,
        device_type: deviceType,
        ref_code: refCode,
      });
      res.status(204).end();
    } catch (error) {
      sendInternalError(res, error, 'analytics:track');
    }
  }
);

// GET flipbook analytics summary (Admin JWT protected, 20s Redis cache)
analyticsRouter.get('/summary', requireAdminAuth, async (req: Request, res: Response) => {
  const school = parseCatalogSchoolParam(req.query.school, 'all');
  const rawDays = Number(req.query.days);
  const days = rawDays === 30 ? 30 : rawDays === 14 ? 14 : 7;

  res.setHeader('Cache-Control', 'private, no-store');

  try {
    const cacheKey = `analytics:summary:${school}:${days}`;
    const { data } = await apiCache.getOrSet(
      cacheKey,
      () => dbAdapter.getFlipbookAnalyticsSummary({ school, days }),
      { l1TtlSec: 0, l2TtlSec: 20 }
    );
    res.json({ success: true, data });
  } catch (error) {
    sendInternalError(res, error, 'analytics:summary');
  }
});
