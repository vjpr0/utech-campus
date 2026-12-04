import { Router, type Request, type Response } from 'express';
import { dbAdapter } from '../db.js';
import { SEED_MAJORS } from '../db/seedCtech.js';
import { SEED_UTECH_MAJORS } from '../db/seedUtech.js';
import { SEED_THPT_MAJORS } from '../db/seedThpt.js';
import { parseCatalogSchoolParam } from '../schools.js';
import { apiCache } from '../utils/cache.js';
import { sendPreSerializedJson } from '../middleware/httpCache.js';
import { createRateLimiter } from '../middleware/rateLimit.js';

export const majorsRouter = Router();

const VALID_MAJOR_GROUPS = new Set([
  ...SEED_MAJORS.map((m) => m.group_name),
  ...SEED_UTECH_MAJORS.map((m) => m.group_name),
  ...SEED_THPT_MAJORS.map((m) => m.group_name),
]);
const SLUG_PATTERN = /^[a-z0-9-]{1,120}$/;

class NotFoundSentinel extends Error {}

const semanticRateLimit = createRateLimiter({
  keyPrefix: 'majors-semantic',
  windowSeconds: 60,
  maxRequests: 30,
  message: 'Quá nhiều yêu cầu tìm kiếm ngữ nghĩa. Vui lòng thử lại sau 1 phút.',
});

// GET all majors (supports ?school=ctech|utech|thpt|all, defaults to 'ctech')
majorsRouter.get('/', async (req: Request, res: Response) => {
  const school = parseCatalogSchoolParam(req.query.school, 'ctech');
  const rawSearch = typeof req.query.search === 'string' ? req.query.search : '';
  const search = rawSearch.trim().toLowerCase().slice(0, 40);
  const group = typeof req.query.group === 'string' ? req.query.group.trim().slice(0, 80) : '';

  if (group.length > 0 && !VALID_MAJOR_GROUPS.has(group)) {
    res.setHeader('Cache-Control', 'private, no-cache');
    res.setHeader('X-Cache-Tier', 'BYPASS-INVALID');
    res.json({ success: true, data: [], fromCache: false });
    return;
  }

  const isSearchQuery = search.length > 0;
  const cacheKey = `majors:list:${school}:${search}:${group}`;

  try {
    // Bypass L1 LRU & Nginx edge cache for free-text search queries to prevent cache pollution
    const { payload, cacheTier } = await apiCache.getOrSetSerialized(
      cacheKey,
      async () => ({
        success: true,
        data: await dbAdapter.getMajors({ search, group, school }),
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
  const { query, embedding, limit, school } = req.body as {
    query?: string;
    embedding?: unknown;
    limit?: number;
    school?: string;
  };
  const parsedSchool = parseCatalogSchoolParam(school, 'ctech');

  let validatedEmbedding: number[] | undefined;
  if (embedding !== undefined) {
    if (
      !Array.isArray(embedding) ||
      embedding.length !== 768 ||
      !embedding.every((n) => typeof n === 'number' && Number.isFinite(n) && Math.abs(n) <= 10)
    ) {
      res.status(400).json({
        success: false,
        message: 'Vector embedding không hợp lệ (cần mảng 768 số thực nằm trong [-10, 10]).',
      });
      return;
    }

    const normSq = embedding.reduce((acc, n) => acc + n * n, 0);
    if (!Number.isFinite(normSq) || normSq <= 1e-6) {
      res.status(400).json({
        success: false,
        message: 'Vector embedding không hợp lệ (không chấp nhận zero-vector).',
      });
      return;
    }
    validatedEmbedding = embedding;
  }

  const safeQuery = typeof query === 'string' ? query.trim().slice(0, 120) : undefined;
  const safeLimit = Math.min(Math.max(1, Math.floor(Number(limit) || 6)), 20);

  try {
    const data = await dbAdapter.semanticSearchMajors({
      query: safeQuery,
      embedding: validatedEmbedding,
      limit: safeLimit,
      school: parsedSchool,
    });
    res.json({ success: true, data, mode: dbAdapter.mode });
  } catch (error) {
    res.status(500).json({ success: false, message: (error as Error).message });
  }
});

// GET major detail by slug
majorsRouter.get('/:slug', async (req: Request, res: Response) => {
  const slug = String(req.params.slug);
  if (!SLUG_PATTERN.test(slug)) {
    res.setHeader('Cache-Control', 'private, no-store');
    res.status(404).json({ success: false, message: 'Ngành học không tồn tại' });
    return;
  }

  const cacheKey = `majors:slug:${slug}`;

  try {
    const { payload, cacheTier } = await apiCache.getOrSetSerialized(
      cacheKey,
      async () => {
        const major = await dbAdapter.getMajorBySlug(slug);
        if (!major) {
          throw new NotFoundSentinel('Ngành học không tồn tại');
        }
        return { success: true, data: major };
      },
      { l1TtlSec: 20, l2TtlSec: 300 }
    );

    res.setHeader('X-Cache-Tier', cacheTier);
    sendPreSerializedJson(req, res, payload, { maxAge: 20, swr: 120 });
  } catch (error) {
    if (error instanceof NotFoundSentinel) {
      res.setHeader('Cache-Control', 'private, no-store');
      res.setHeader('X-Cache-Tier', 'BYPASS-404');
      res.status(404).json({ success: false, message: 'Ngành học không tồn tại' });
      return;
    }
    res.status(500).json({ success: false, message: (error as Error).message });
  }
});
