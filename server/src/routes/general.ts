import { Router, Request, Response } from 'express';
import { db } from '../db.js';
import { apiCache } from '../utils/cache.js';

export const generalRouter = Router();

// Prepared statements for fast reuse
const getLecturersStmt = db.prepare('SELECT * FROM lecturers ORDER BY id ASC');
const getAllSettingsStmt = db.prepare('SELECT * FROM settings');
const getAllReviewsStmt = db.prepare('SELECT * FROM reviews ORDER BY id ASC');
const getReviewsByTypeStmt = db.prepare('SELECT * FROM reviews WHERE role_type = ? ORDER BY id ASC');

// GET lecturers
generalRouter.get('/lecturers', (_req: Request, res: Response) => {
  const cacheKey = 'general:lecturers';
  const cached = apiCache.get(cacheKey);
  if (cached) {
    return res.json({ success: true, data: cached, fromCache: true });
  }

  try {
    const rows = getLecturersStmt.all();
    apiCache.set(cacheKey, rows, 180); // 3 mins cache
    res.json({ success: true, data: rows });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET reviews (with optional role_type filter: student / parent)
generalRouter.get('/reviews', (req: Request, res: Response) => {
  const { type } = req.query;
  const cacheKey = `general:reviews:${type || 'all'}`;
  const cached = apiCache.get(cacheKey);
  if (cached) {
    return res.json({ success: true, data: cached, fromCache: true });
  }

  try {
    let rows: any[];
    if (type && (type === 'student' || type === 'parent')) {
      rows = getReviewsByTypeStmt.all(String(type));
    } else {
      rows = getAllReviewsStmt.all();
    }

    apiCache.set(cacheKey, rows, 180);
    res.json({ success: true, data: rows });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET overall stats and site settings
generalRouter.get('/settings', (_req: Request, res: Response) => {
  const cacheKey = 'general:settings';
  const cached = apiCache.get(cacheKey);
  if (cached) {
    return res.json({ success: true, data: cached, fromCache: true });
  }

  try {
    const rows = getAllSettingsStmt.all() as { key: string; value: string }[];
    const settings: Record<string, string> = {};
    for (const r of rows) {
      settings[r.key] = r.value;
    }
    apiCache.set(cacheKey, settings, 300); // 5 mins cache
    res.json({ success: true, data: settings });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});
