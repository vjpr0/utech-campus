import { Router, Request, Response } from 'express';
import { db } from '../db.js';
import { apiCache } from '../utils/cache.js';

export const newsRouter = Router();

// Prepared statement for single slug lookup & related
const getNewsBySlugStmt = db.prepare('SELECT * FROM news WHERE slug = ?');
const getRelatedNewsStmt = db.prepare('SELECT id, slug, title, category, published_at, image_url FROM news WHERE slug != ? ORDER BY published_at DESC LIMIT 3');

// GET all news
newsRouter.get('/', (req: Request, res: Response) => {
  const { search, category } = req.query;
  const cacheKey = `news:list:${search || ''}:${category || ''}`;

  const cached = apiCache.get(cacheKey);
  if (cached) {
    return res.json({ success: true, data: cached, fromCache: true });
  }

  let query = 'SELECT * FROM news WHERE 1=1';
  const params: any[] = [];

  if (search && typeof search === 'string') {
    query += ' AND (title LIKE ? OR summary LIKE ?)';
    const term = `%${search.trim()}%`;
    params.push(term, term);
  }

  if (category && typeof category === 'string' && category !== 'all') {
    query += ' AND category = ?';
    params.push(category.trim());
  }

  query += ' ORDER BY published_at DESC, id DESC';

  try {
    const rows = db.prepare(query).all(...params);
    apiCache.set(cacheKey, rows, 60); // 60s cache
    res.json({ success: true, data: rows });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET news detail by slug
newsRouter.get('/:slug', (req: Request, res: Response) => {
  const { slug } = req.params;
  const cacheKey = `news:slug:${slug}`;

  const cached = apiCache.get(cacheKey);
  if (cached) {
    return res.json({ success: true, ...cached, fromCache: true });
  }

  try {
    const row = getNewsBySlugStmt.get(String(slug));
    if (!row) {
      return res.status(404).json({ success: false, message: 'Bài viết không tồn tại' });
    }
    // Also get related news
    const related = getRelatedNewsStmt.all(String(slug));

    const responsePayload = { data: row, related };
    apiCache.set(cacheKey, responsePayload, 120);

    res.json({ success: true, ...responsePayload });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});
