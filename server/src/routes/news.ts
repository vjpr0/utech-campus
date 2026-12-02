import { Router, type Request, type Response } from 'express';
import { dbAdapter } from '../db.js';
import { apiCache } from '../utils/cache.js';
import { sendPreSerializedJson } from '../middleware/httpCache.js';

export const newsRouter = Router();

// GET all news
newsRouter.get('/', async (req: Request, res: Response) => {
  const rawSearch = typeof req.query.search === 'string' ? req.query.search : '';
  const search = rawSearch.trim().toLowerCase().slice(0, 40);
  const category = typeof req.query.category === 'string' ? req.query.category.trim().slice(0, 80) : '';
  const isSearchQuery = search.length > 0;
  const cacheKey = `news:list:${search}:${category}`;

  try {
    // Bypass L1 LRU & Nginx cache for free-text search queries to prevent cache pollution
    const { payload, cacheTier } = await apiCache.getOrSetSerialized(
      cacheKey,
      async () => ({
        success: true,
        data: await dbAdapter.getNews({ search, category }),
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
  const cacheKey = `news:slug:${slug}`;

  try {
    const { payload, cacheTier } = await apiCache.getOrSetSerialized(
      cacheKey,
      async () => {
        const item = await dbAdapter.getNewsBySlug(slug);
        return item ? { success: true, ...item } : null;
      },
      { l1TtlSec: 20, l2TtlSec: 300 }
    );

    if (payload.bodyStr === 'null') {
      res.status(404).json({ success: false, message: 'Bài viết không tồn tại' });
      return;
    }

    res.setHeader('X-Cache-Tier', cacheTier);
    sendPreSerializedJson(req, res, payload, { maxAge: 20, swr: 120 });
  } catch (error) {
    res.status(500).json({ success: false, message: (error as Error).message });
  }
});
