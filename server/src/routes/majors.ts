import { Router, Request, Response } from 'express';
import { db } from '../db.js';
import { apiCache } from '../utils/cache.js';

export const majorsRouter = Router();

// Prepared statement for single slug lookup
const getMajorBySlugStmt = db.prepare('SELECT * FROM majors WHERE slug = ?');

// GET all majors (with optional search and group filtering)
majorsRouter.get('/', (req: Request, res: Response) => {
  const { search, group } = req.query;
  const cacheKey = `majors:list:${search || ''}:${group || ''}`;

  const cached = apiCache.get(cacheKey);
  if (cached) {
    return res.json({ success: true, data: cached, fromCache: true });
  }

  let query = 'SELECT * FROM majors WHERE 1=1';
  const params: any[] = [];

  if (search && typeof search === 'string') {
    query += ' AND (name LIKE ? OR description LIKE ? OR group_name LIKE ?)';
    const term = `%${search.trim()}%`;
    params.push(term, term, term);
  }

  if (group && typeof group === 'string' && group !== 'all') {
    query += ' AND group_name = ?';
    params.push(group.trim());
  }

  query += ' ORDER BY id ASC';

  try {
    const rows = db.prepare(query).all(...params) as any[];
    const majors = rows.map(r => ({
      ...r,
      curriculum: r.curriculum_json ? JSON.parse(r.curriculum_json) : [],
      career_paths: r.career_paths_json ? JSON.parse(r.career_paths_json) : []
    }));

    apiCache.set(cacheKey, majors, 60); // 60s cache
    res.json({ success: true, data: majors });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET major detail by slug
majorsRouter.get('/:slug', (req: Request, res: Response) => {
  const { slug } = req.params;
  const cacheKey = `majors:slug:${slug}`;

  const cached = apiCache.get(cacheKey);
  if (cached) {
    return res.json({ success: true, data: cached, fromCache: true });
  }

  try {
    const row = getMajorBySlugStmt.get(String(slug)) as any;
    if (!row) {
      return res.status(404).json({ success: false, message: 'Ngành học không tồn tại' });
    }
    const major = {
      ...row,
      curriculum: row.curriculum_json ? JSON.parse(row.curriculum_json) : [],
      career_paths: row.career_paths_json ? JSON.parse(row.career_paths_json) : []
    };

    apiCache.set(cacheKey, major, 120); // 120s cache
    res.json({ success: true, data: major });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});
