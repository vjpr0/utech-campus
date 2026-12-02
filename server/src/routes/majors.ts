import { Router, type Request, type Response } from 'express';
import { dbAdapter } from '../db.js';
import { apiCache } from '../utils/cache.js';
import { sendPreSerializedJson } from '../middleware/httpCache.js';
import { createRateLimiter } from '../middleware/rateLimit.js';

export const majorsRouter = Router();

const semanticRateLimit = createRateLimiter({
  keyPrefix: 'majors-semantic',
  windowSeconds: 60,
  maxRequests: 30,
  message: 'Quá nhiều yêu cầu tìm kiếm ngữ nghĩa. Vui lòng thử lại sau 1 phút.',
});

// GET all majors (with optional search and group filtering)
majorsRouter.get('/', async (req: Request, res: Response) => {
  const rawSearch = typeof req.query.search === 'string' ? req.query.search : '';
  const search = rawSearch.trim().toLowerCase().slice(0, 40);
  const group = typeof req.query.group === 'string' ? req.query.group.trim().slice(0, 80) : '';
  const isSearchQuery = search.length > 0;
  const cacheKey = `majors:list:${search}:${group}`;

  try {
    // Bypass L1 LRU & Nginx edge cache for free-text search queries to prevent cache pollution
    const { payload, cacheTier } = await apiCache.getOrSetSerialized(
      cacheKey,
      async () => ({
        success: true,
        data: await dbAdapter.getMajors({ search, group }),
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

// POST semantic / pg_trgm hybrid search (ready for pgvector RAG)
majorsRouter.post('/semantic-search', semanticRateLimit, async (req: Request, res: Response) => {
  const { query, embedding, limit } = req.body as {
    query?: string;
    embedding?: unknown;
    limit?: number;
  };

  let validatedEmbedding: number[] | undefined;
  if (embedding !== undefined) {
    if (
      !Array.isArray(embedding) ||
      embedding.length !== 768 ||
      !embedding.every((n) => typeof n === 'number' && Number.isFinite(n))
    ) {
      res.status(400).json({
        success: false,
        message: 'Vector embedding không hợp lệ (cần mảng số hữu hạn đúng 768 chiều).',
      });
      return;
    }
    validatedEmbedding = embedding;
  }

  const safeQuery = typeof query === 'string' ? query.trim().slice(0, 120) : undefined;

  try {
    const data = await dbAdapter.semanticSearchMajors({
      query: safeQuery,
      embedding: validatedEmbedding,
      limit,
    });
    res.json({ success: true, data, mode: dbAdapter.mode });
  } catch (error) {
    res.status(500).json({ success: false, message: (error as Error).message });
  }
});

// GET major detail by slug
majorsRouter.get('/:slug', async (req: Request, res: Response) => {
  const slug = String(req.params.slug);
  const cacheKey = `majors:slug:${slug}`;

  try {
    const { payload, cacheTier } = await apiCache.getOrSetSerialized(
      cacheKey,
      async () => {
        const major = await dbAdapter.getMajorBySlug(slug);
        return major ? { success: true, data: major } : null;
      },
      { l1TtlSec: 20, l2TtlSec: 300 }
    );

    if (payload.bodyStr === 'null') {
      res.status(404).json({ success: false, message: 'Ngành học không tồn tại' });
      return;
    }

    res.setHeader('X-Cache-Tier', cacheTier);
    sendPreSerializedJson(req, res, payload, { maxAge: 20, swr: 120 });
  } catch (error) {
    res.status(500).json({ success: false, message: (error as Error).message });
  }
});
