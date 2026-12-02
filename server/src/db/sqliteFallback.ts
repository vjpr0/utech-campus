import { DatabaseSync } from 'node:sqlite';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import type {
  DbAdapter,
  LecturerRow,
  MajorRow,
  NewsRow,
  ReviewRow,
} from './adapter.js';
import {
  SEED_LECTURERS,
  SEED_MAJORS,
  SEED_NEWS,
  SEED_REVIEWS,
  SEED_SETTINGS,
} from './seedCtech.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface RawMajorSqliteRow {
  id: number;
  slug: string;
  name: string;
  group_name: string;
  faculty_name: string;
  degree: string;
  duration: string;
  tuition: string;
  description: string;
  image_url: string;
  curriculum_json: string | null;
  career_paths_json: string | null;
}

function mapMajorRow(r: RawMajorSqliteRow): MajorRow {
  return {
    id: r.id,
    slug: r.slug,
    name: r.name,
    group_name: r.group_name,
    faculty_name: r.faculty_name,
    degree: r.degree,
    duration: r.duration,
    tuition: r.tuition,
    description: r.description,
    image_url: r.image_url,
    curriculum: r.curriculum_json ? (JSON.parse(r.curriculum_json) as string[]) : [],
    career_paths: r.career_paths_json ? (JSON.parse(r.career_paths_json) as string[]) : [],
  };
}

export class SqliteFallbackAdapter implements DbAdapter {
  readonly mode = 'sqlite' as const;
  private readonly db: DatabaseSync;
  private readonly dbDir: string;
  private readonly dbPath: string;

  constructor() {
    this.dbDir = path.resolve(__dirname, '../../../data');
    if (!fs.existsSync(this.dbDir)) {
      fs.mkdirSync(this.dbDir, { recursive: true });
    }
    this.dbPath = path.join(this.dbDir, 'utech.db');
    this.db = new DatabaseSync(this.dbPath);

    this.db.exec(`
      PRAGMA journal_mode = WAL;
      PRAGMA synchronous = NORMAL;
      PRAGMA cache_size = -64000;
      PRAGMA temp_store = MEMORY;
      PRAGMA mmap_size = 268435456;
      PRAGMA foreign_keys = ON;
      PRAGMA busy_timeout = 5000;
    `);
  }

  async init(): Promise<void> {
    if (fs.existsSync(this.dbPath)) {
      try {
        const backupPath = path.join(this.dbDir, 'utech-backup.db');
        fs.copyFileSync(this.dbPath, backupPath);
      } catch (e) {
        console.warn('[SQLite] Backup warning:', e);
      }
    }

    this.db.exec(`
      CREATE TABLE IF NOT EXISTS majors (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        slug TEXT UNIQUE NOT NULL,
        name TEXT NOT NULL,
        group_name TEXT NOT NULL,
        faculty_name TEXT NOT NULL,
        degree TEXT NOT NULL,
        duration TEXT NOT NULL,
        tuition TEXT NOT NULL,
        description TEXT NOT NULL,
        image_url TEXT NOT NULL,
        curriculum_json TEXT,
        career_paths_json TEXT
      );

      CREATE TABLE IF NOT EXISTS news (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        slug TEXT UNIQUE NOT NULL,
        title TEXT NOT NULL,
        category TEXT NOT NULL,
        published_at TEXT NOT NULL,
        summary TEXT NOT NULL,
        content TEXT NOT NULL,
        image_url TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS lecturers (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        title TEXT NOT NULL,
        role TEXT NOT NULL,
        faculty TEXT NOT NULL,
        bio TEXT NOT NULL,
        avatar_symbol TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS reviews (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        author_name TEXT NOT NULL,
        role_type TEXT NOT NULL,
        quote TEXT NOT NULL,
        stars INTEGER NOT NULL DEFAULT 5,
        relation_detail TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS registrations (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        full_name TEXT NOT NULL,
        phone TEXT NOT NULL,
        email TEXT NOT NULL,
        major_interest TEXT NOT NULL,
        graduation_year TEXT NOT NULL,
        notes TEXT,
        status TEXT NOT NULL DEFAULT 'NEW',
        created_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS contacts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        full_name TEXT NOT NULL,
        email TEXT NOT NULL,
        phone TEXT,
        subject TEXT NOT NULL,
        message TEXT NOT NULL,
        created_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS settings (
        key TEXT PRIMARY KEY,
        value TEXT NOT NULL
      );

      CREATE INDEX IF NOT EXISTS idx_majors_group ON majors(group_name);
      CREATE INDEX IF NOT EXISTS idx_news_category_published ON news(category, published_at DESC);
      CREATE INDEX IF NOT EXISTS idx_news_published ON news(published_at DESC);
      CREATE INDEX IF NOT EXISTS idx_reviews_role ON reviews(role_type);
      CREATE INDEX IF NOT EXISTS idx_registrations_status_created ON registrations(status, created_at DESC);
      CREATE INDEX IF NOT EXISTS idx_registrations_created ON registrations(created_at DESC);
      CREATE INDEX IF NOT EXISTS idx_contacts_created ON contacts(created_at DESC);
    `);

    const countRow = this.db.prepare('SELECT COUNT(*) as count FROM majors').get() as {
      count: number;
    };
    if (countRow.count === 0) {
      this.seedInitialData();
    }
    console.log('💾 SQLite Fallback Adapter ready (data/utech.db WAL)');
  }

  private seedInitialData(): void {
    const insertMajor = this.db.prepare(`
      INSERT INTO majors (slug, name, group_name, faculty_name, degree, duration, tuition, description, image_url, curriculum_json, career_paths_json)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const m of SEED_MAJORS) {
      insertMajor.run(
        m.slug,
        m.name,
        m.group_name,
        m.faculty_name,
        m.degree,
        m.duration,
        m.tuition,
        m.description,
        m.image_url,
        JSON.stringify(m.curriculum),
        JSON.stringify(m.career_paths)
      );
    }

    const lecCount = this.db.prepare('SELECT COUNT(*) as c FROM lecturers').get() as { c: number };
    if (lecCount.c === 0) {
      const insertLec = this.db.prepare(
        'INSERT INTO lecturers (name, title, role, faculty, bio, avatar_symbol) VALUES (?, ?, ?, ?, ?, ?)'
      );
      for (const l of SEED_LECTURERS) {
        insertLec.run(l.name, l.title, l.role, l.faculty, l.bio, l.avatar_symbol);
      }
    }

    const revCount = this.db.prepare('SELECT COUNT(*) as c FROM reviews').get() as { c: number };
    if (revCount.c === 0) {
      const insertRev = this.db.prepare(
        'INSERT INTO reviews (author_name, role_type, quote, stars, relation_detail) VALUES (?, ?, ?, ?, ?)'
      );
      for (const r of SEED_REVIEWS) {
        insertRev.run(r.author_name, r.role_type, r.quote, r.stars, r.relation_detail);
      }
    }

    const newsCount = this.db.prepare('SELECT COUNT(*) as c FROM news').get() as { c: number };
    if (newsCount.c === 0) {
      const insertNews = this.db.prepare(
        'INSERT INTO news (slug, title, category, published_at, summary, content, image_url) VALUES (?, ?, ?, ?, ?, ?, ?)'
      );
      for (const n of SEED_NEWS) {
        insertNews.run(n.slug, n.title, n.category, n.published_at, n.summary, n.content, n.image_url);
      }
    }

    const insertSetting = this.db.prepare(
      'INSERT OR IGNORE INTO settings (key, value) VALUES (?, ?)'
    );
    for (const [k, v] of Object.entries(SEED_SETTINGS)) {
      insertSetting.run(k, v);
    }
  }

  async getMajors(opts: { search?: string; group?: string } = {}): Promise<MajorRow[]> {
    let query = 'SELECT * FROM majors WHERE 1=1';
    const params: string[] = [];

    if (opts.search && opts.search.trim()) {
      query += ' AND (name LIKE ? OR description LIKE ? OR group_name LIKE ?)';
      const term = `%${opts.search.trim()}%`;
      params.push(term, term, term);
    }

    if (opts.group && opts.group !== 'all' && opts.group.trim()) {
      query += ' AND group_name = ?';
      params.push(opts.group.trim());
    }

    query += ' ORDER BY id ASC';
    const rows = this.db.prepare(query).all(...params) as unknown as RawMajorSqliteRow[];
    return rows.map(mapMajorRow);
  }

  async getMajorBySlug(slug: string): Promise<MajorRow | null> {
    const row = this.db
      .prepare('SELECT * FROM majors WHERE slug = ?')
      .get(slug) as unknown as RawMajorSqliteRow | undefined;
    return row ? mapMajorRow(row) : null;
  }

  async semanticSearchMajors(opts: {
    query?: string;
    embedding?: number[];
    limit?: number;
  }): Promise<MajorRow[]> {
    const limit = Math.max(1, Math.min(20, opts.limit || 6));
    const list = await this.getMajors({ search: opts.query });
    return list.slice(0, limit);
  }

  async getNews(opts: { search?: string; category?: string } = {}): Promise<NewsRow[]> {
    let query = 'SELECT * FROM news WHERE 1=1';
    const params: string[] = [];

    if (opts.search && opts.search.trim()) {
      query += ' AND (title LIKE ? OR summary LIKE ?)';
      const term = `%${opts.search.trim()}%`;
      params.push(term, term);
    }

    if (opts.category && opts.category !== 'all' && opts.category.trim()) {
      query += ' AND category = ?';
      params.push(opts.category.trim());
    }

    query += ' ORDER BY published_at DESC, id DESC';
    return this.db.prepare(query).all(...params) as unknown as NewsRow[];
  }

  async getNewsBySlug(
    slug: string
  ): Promise<{ data: NewsRow; related: Partial<NewsRow>[] } | null> {
    const row = this.db
      .prepare('SELECT * FROM news WHERE slug = ?')
      .get(slug) as unknown as NewsRow | undefined;
    if (!row) return null;

    const related = this.db
      .prepare(
        'SELECT id, slug, title, category, published_at, image_url FROM news WHERE slug != ? ORDER BY published_at DESC LIMIT 3'
      )
      .all(slug) as unknown as Partial<NewsRow>[];
    return { data: row, related };
  }

  async getLecturers(): Promise<LecturerRow[]> {
    return this.db
      .prepare('SELECT * FROM lecturers ORDER BY id ASC')
      .all() as unknown as LecturerRow[];
  }

  async getReviews(type?: string): Promise<ReviewRow[]> {
    if (type === 'student' || type === 'parent') {
      return this.db
        .prepare('SELECT * FROM reviews WHERE role_type = ? ORDER BY id ASC')
        .all(type) as unknown as ReviewRow[];
    }
    return this.db
      .prepare('SELECT * FROM reviews ORDER BY id ASC')
      .all() as unknown as ReviewRow[];
  }

  async getSettings(): Promise<Record<string, string>> {
    const rows = this.db.prepare('SELECT key, value FROM settings').all() as unknown as {
      key: string;
      value: string;
    }[];
    const out: Record<string, string> = {};
    for (const r of rows) out[r.key] = r.value;
    return out;
  }

  async createRegistration(input: {
    full_name: string;
    phone: string;
    email: string;
    major_interest: string;
    graduation_year: string;
    notes: string;
  }): Promise<{ id: number }> {
    const createdAt = new Date().toISOString();
    const res = this.db
      .prepare(
        `INSERT INTO registrations (full_name, phone, email, major_interest, graduation_year, notes, status, created_at)
         VALUES (?, ?, ?, ?, ?, ?, 'NEW', ?)`
      )
      .run(
        input.full_name,
        input.phone,
        input.email,
        input.major_interest,
        input.graduation_year,
        input.notes,
        createdAt
      );
    return { id: Number(res.lastInsertRowid) };
  }

  async getRegistrations(opts?: {
    page?: number;
    limit?: number;
    maxRows?: number;
  }): Promise<{ rows: Record<string, unknown>[]; total?: number }> {
    if (opts?.page !== undefined || opts?.limit !== undefined) {
      const limitNum = opts.limit ?? 20;
      const pageNum = opts.page ?? 1;
      const offset = (pageNum - 1) * limitNum;
      const totalRow = this.db
        .prepare('SELECT COUNT(*) as total FROM registrations')
        .get() as { total: number };
      const rows = this.db
        .prepare('SELECT * FROM registrations ORDER BY id DESC LIMIT ? OFFSET ?')
        .all(limitNum, offset) as unknown as Record<string, unknown>[];
      return { rows, total: totalRow.total };
    }
    const cap = Math.max(1, Math.min(5000, opts?.maxRows ?? 500));
    const rows = this.db
      .prepare('SELECT * FROM registrations ORDER BY id DESC LIMIT ?')
      .all(cap) as unknown as Record<string, unknown>[];
    return { rows };
  }

  async updateRegistrationStatus(id: number, status: string): Promise<void> {
    this.db.prepare('UPDATE registrations SET status = ? WHERE id = ?').run(status, id);
  }

  async createContact(input: {
    full_name: string;
    email: string;
    phone: string;
    subject: string;
    message: string;
  }): Promise<{ id: number }> {
    const createdAt = new Date().toISOString();
    const res = this.db
      .prepare(
        `INSERT INTO contacts (full_name, email, phone, subject, message, created_at)
         VALUES (?, ?, ?, ?, ?, ?)`
      )
      .run(input.full_name, input.email, input.phone, input.subject, input.message, createdAt);
    return { id: Number(res.lastInsertRowid) };
  }

  async getContacts(opts?: {
    page?: number;
    limit?: number;
    maxRows?: number;
  }): Promise<{ rows: Record<string, unknown>[]; total?: number }> {
    if (opts?.page !== undefined || opts?.limit !== undefined) {
      const limitNum = opts.limit ?? 20;
      const pageNum = opts.page ?? 1;
      const offset = (pageNum - 1) * limitNum;
      const totalRow = this.db
        .prepare('SELECT COUNT(*) as total FROM contacts')
        .get() as { total: number };
      const rows = this.db
        .prepare('SELECT * FROM contacts ORDER BY id DESC LIMIT ? OFFSET ?')
        .all(limitNum, offset) as unknown as Record<string, unknown>[];
      return { rows, total: totalRow.total };
    }
    const cap = Math.max(1, Math.min(5000, opts?.maxRows ?? 500));
    const rows = this.db
      .prepare('SELECT * FROM contacts ORDER BY id DESC LIMIT ?')
      .all(cap) as unknown as Record<string, unknown>[];
    return { rows };
  }

  getPoolStats(): Record<string, number | string> {
    return {
      mode: 'sqlite',
      journal: 'WAL',
    };
  }

  async close(): Promise<void> {
    try {
      this.db.close();
    } catch {
      // ignore
    }
  }
}
