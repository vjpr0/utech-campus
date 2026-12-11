import { Router, type Request, type Response } from 'express';
import { dbAdapter } from '../db.js';
import { SCHOOL_META, VALID_SCHOOLS } from '../schools.js';
import { apiCache } from '../utils/cache.js';
import { sendInternalError } from '../utils/safeError.js';
import { sendPreSerializedJson } from '../middleware/httpCache.js';

export const generalRouter = Router();

// GET supported schools metadata (CTECH · UTECH · THPT Hà Nội)
generalRouter.get('/schools', (_req: Request, res: Response) => {
  res.setHeader('Cache-Control', 'public, max-age=60, stale-while-revalidate=300');
  res.json({
    success: true,
    data: VALID_SCHOOLS.map((code) => SCHOOL_META[code]),
  });
});

// GET lecturers
generalRouter.get('/lecturers', async (req: Request, res: Response) => {
  const cacheKey = 'general:lecturers';

  try {
    const { payload, cacheTier } = await apiCache.getOrSetSerialized(
      cacheKey,
      async () => ({ success: true, data: await dbAdapter.getLecturers() }),
      { l1TtlSec: 30, l2TtlSec: 900 }
    );

    res.setHeader('X-Cache-Tier', cacheTier);
    sendPreSerializedJson(req, res, payload, { maxAge: 30, swr: 120 });
  } catch (error) {
    sendInternalError(res, error, 'general:lecturers');
  }
});

// GET reviews (with optional role_type filter: student / parent)
generalRouter.get('/reviews', async (req: Request, res: Response) => {
  const type = typeof req.query.type === 'string' ? req.query.type.trim().toLowerCase() : '';
  if (type.length > 0 && type !== 'student' && type !== 'parent') {
    res.setHeader('Cache-Control', 'private, no-cache');
    res.setHeader('X-Cache-Tier', 'BYPASS-INVALID');
    res.json({ success: true, data: [] });
    return;
  }
  const cacheKey = `general:reviews:${type || 'all'}`;

  try {
    const { payload, cacheTier } = await apiCache.getOrSetSerialized(
      cacheKey,
      async () => ({ success: true, data: await dbAdapter.getReviews(type) }),
      { l1TtlSec: 30, l2TtlSec: 900 }
    );

    res.setHeader('X-Cache-Tier', cacheTier);
    sendPreSerializedJson(req, res, payload, { maxAge: 30, swr: 120 });
  } catch (error) {
    sendInternalError(res, error, 'general:reviews');
  }
});

// GET overall stats and site settings
generalRouter.get('/settings', async (req: Request, res: Response) => {
  const cacheKey = 'general:settings';

  try {
    const { payload, cacheTier } = await apiCache.getOrSetSerialized(
      cacheKey,
      async () => ({ success: true, data: await dbAdapter.getSettings() }),
      { l1TtlSec: 30, l2TtlSec: 900 }
    );

    res.setHeader('X-Cache-Tier', cacheTier);
    sendPreSerializedJson(req, res, payload, { maxAge: 30, swr: 120 });
  } catch (error) {
    sendInternalError(res, error, 'general:settings');
  }
});
