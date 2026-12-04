import { Router, type Request, type Response } from 'express';
import { dbAdapter } from '../db.js';
import { SEED_NEWS } from '../db/seedCtech.js';
import { SEED_UTECH_NEWS } from '../db/seedUtech.js';
import { SEED_THPT_NEWS } from '../db/seedThpt.js';
import { parseCatalogSchoolParam } from '../schools.js';
import { apiCache } from '../utils/cache.js';
import { sendPreSerializedJson } from '../middleware/httpCache.js';

export const newsRouter = Router();

const VALID_NEWS_CATEGORIES = new Set([
  ...SEED_NEWS.map((n) => n.category),
  ...SEED_UTECH_NEWS.map((n) => n.category),
  ...SEED_THPT_NEWS.map((n) => n.category),
]);
const SLUG_PATTERN = /^[a-z0-9-]{1,160}$/;

class NotFoundSentinel extends Error {}

// GET all news (supports ?school=ctech|utech|thpt|all, defaults to 'ctech')
newsRouter.get('/', async (req: Request, res: Response) => {
  const school = parseCatalogSchoolParam(req.query.school, 'ctech');
  const rawSearch = typeof req.query.search === 'string' ? req.query.search : '';
  const search = rawSearch.trim().toLowerCase().slice(0, 40);
  const category = typeof req.query.category === 'string' ? req.query.category.trim().slice(0, 80) : '';

  if (category.length > 0 && !VALID_NEWS_CATEGORIES.has(category)) {
    res.setHeader('Cache-Control', 'private, no-cache');
    res.setHeader('X-Cache-Tier', 'BYPASS-INVALID');
    res.json({ success: true, data: [], fromCache: false });
    return;
  }

  const isSearchQuery = search.length > 0;
  const cacheKey = `news:list:${school}:${search}:${category}`;

  try {
    // Bypass L1 LRU & Nginx cache for free-text search queries to prevent cache pollution
    const { payload, cacheTier } = await apiCache.getOrSetSerialized(
      cacheKey,
      async () => ({
        success: true,
        data: await dbAdapter.getNews({ search, category, school }),
        fromCache: false,
      }),
      isSearchQuery ? { l1TtlSec: 0, l2TtlSec: 30 } : { l1TtlSec: 15, l2TtlSec: 300 }
    );

    res.setHeader('X-Cache-Tier', cacheTier);
    sendPreSerializedJson(
      req,
      res,
      payload,
      isSearchQuery ? { isPrivateNoCache: true } : { maxAge: 15, swr: 60 }
    );
  } catch (error) {
    res.status(500).json({ success: false, message: (error as Error).message });
  }
});

// GET news detail by slug
newsRouter.get('/:slug', async (req: Request, res: Response) => {
  const slug = String(req.params.slug);
  if (!SLUG_PATTERN.test(slug)) {
    res.setHeader('Cache-Control', 'private, no-store');
    res.status(404).json({ success: false, message: 'Bài viết không tồn tại' });
    return;
  }

  const cacheKey = `news:slug:${slug}`;

  try {
    const { payload, cacheTier } = await apiCache.getOrSetSerialized(
      cacheKey,
      async () => {
        const item = await dbAdapter.getNewsBySlug(slug);
        if (!item) {
          throw new NotFoundSentinel('Bài viết không tồn tại');
        }
        return { success: true, ...item };
      },
      { l1TtlSec: 20, l2TtlSec: 300 }
    );

    res.setHeader('X-Cache-Tier', cacheTier);
    sendPreSerializedJson(req, res, payload, { maxAge: 20, swr: 120 });
  } catch (error) {
    if (error instanceof NotFoundSentinel) {
      res.setHeader('Cache-Control', 'private, no-store');
      res.setHeader('X-Cache-Tier', 'BYPASS-404');
      res.status(404).json({ success: false, message: 'Bài viết không tồn tại' });
      return;
    }
    res.status(500).json({ success: false, message: (error as Error).message });
  }
});
