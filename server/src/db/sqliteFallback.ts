import { DatabaseSync } from 'node:sqlite';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import {
  buildAnalyticsDayBuckets,
  type DbAdapter,
  type FlipbookAnalyticsSummary,
  type FlipbookEventInput,
  type LecturerRow,
  type MajorRow,
  type NewsRow,
  type ReviewRow,
} from './adapter.js';
import {
  SEED_LECTURERS,
  SEED_MAJORS,
  SEED_NEWS,
  SEED_REVIEWS,
  SEED_SETTINGS,
} from './seedCtech.js';
import { SEED_UTECH_MAJORS, SEED_UTECH_NEWS } from './seedUtech.js';
import { SEED_THPT_MAJORS, SEED_THPT_NEWS } from './seedThpt.js';
import { parseSchoolParam, type SchoolCode, type SchoolFilter } from '../schools.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface RawMajorSqliteRow {
  id: number;
  school?: string | null;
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
    school: parseSchoolParam(r.school, 'ctech'),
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
        school TEXT NOT NULL DEFAULT 'ctech',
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
        school TEXT NOT NULL DEFAULT 'ctech',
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
        school TEXT NOT NULL DEFAULT 'ctech',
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
        school TEXT NOT NULL DEFAULT 'ctech',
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

      CREATE TABLE IF NOT EXISTS flipbook_events (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        school TEXT NOT NULL DEFAULT 'ctech',
        session_id TEXT NOT NULL,
        event_type TEXT NOT NULL,
        page_num INTEGER NOT NULL DEFAULT 1,
        target_label TEXT NOT NULL DEFAULT '',
        duration_ms INTEGER NOT NULL DEFAULT 0,
        device_type TEXT NOT NULL DEFAULT 'desktop',
        ref_code TEXT NOT NULL DEFAULT '',
        created_at TEXT NOT NULL
      );
    `);

    this.ensureColumn('majors', 'school', "TEXT NOT NULL DEFAULT 'ctech'");
    this.ensureColumn('news', 'school', "TEXT NOT NULL DEFAULT 'ctech'");
    this.ensureColumn('registrations', 'school', "TEXT NOT NULL DEFAULT 'ctech'");
    this.ensureColumn('contacts', 'school', "TEXT NOT NULL DEFAULT 'ctech'");

    this.db.exec(`
      CREATE INDEX IF NOT EXISTS idx_majors_group ON majors(group_name);
      CREATE INDEX IF NOT EXISTS idx_majors_school_group ON majors(school, group_name);
      CREATE INDEX IF NOT EXISTS idx_news_category_published ON news(category, published_at DESC);
      CREATE INDEX IF NOT EXISTS idx_news_school_published ON news(school, published_at DESC);
      CREATE INDEX IF NOT EXISTS idx_news_published ON news(published_at DESC);
      CREATE INDEX IF NOT EXISTS idx_reviews_role ON reviews(role_type);
      CREATE INDEX IF NOT EXISTS idx_registrations_status_created ON registrations(status, created_at DESC);
      CREATE INDEX IF NOT EXISTS idx_registrations_school_created ON registrations(school, created_at DESC);
      CREATE INDEX IF NOT EXISTS idx_registrations_dedup ON registrations(school, phone, created_at DESC);
      CREATE INDEX IF NOT EXISTS idx_registrations_created ON registrations(created_at DESC);
      CREATE INDEX IF NOT EXISTS idx_contacts_school_created ON contacts(school, created_at DESC);
      CREATE INDEX IF NOT EXISTS idx_contacts_created ON contacts(created_at DESC);
      CREATE INDEX IF NOT EXISTS idx_fb_events_school_created ON flipbook_events(school, created_at DESC);
      CREATE INDEX IF NOT EXISTS idx_fb_events_created ON flipbook_events(created_at DESC);
    `);

    const countRow = this.db.prepare('SELECT COUNT(*) as count FROM majors').get() as {
      count: number;
    };
    if (countRow.count === 0) {
      this.seedInitialData();
    } else {
      this.syncMultiSchoolCatalog();
    }
    console.log('💾 SQLite Fallback Adapter ready (data/utech.db WAL)');
  }

  private ensureColumn(table: string, column: string, colDef: string): void {
    const cols = this.db.prepare(`PRAGMA table_info(${table})`).all() as { name: string }[];
    if (!cols.some((c) => c.name === column)) {
      this.db.exec(`ALTER TABLE ${table} ADD COLUMN ${column} ${colDef}`);
    }
  }

  private syncMultiSchoolCatalog(): void {
    const upsertMajor = this.db.prepare(`
      INSERT INTO majors (school, slug, name, group_name, faculty_name, degree, duration, tuition, description, image_url, curriculum_json, career_paths_json)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(slug) DO UPDATE SET
        school = excluded.school,
        name = excluded.name,
        group_name = excluded.group_name,
        faculty_name = excluded.faculty_name,
        degree = excluded.degree,
        duration = excluded.duration,
        tuition = excluded.tuition,
        description = excluded.description,
        image_url = excluded.image_url,
        curriculum_json = excluded.curriculum_json,
        career_paths_json = excluded.career_paths_json
    `);

    const allMajors = [
      ...SEED_MAJORS.map((m) => ({ ...m, school: 'ctech' as SchoolCode })),
      ...SEED_UTECH_MAJORS,
      ...SEED_THPT_MAJORS,
    ];
    for (const m of allMajors) {
      upsertMajor.run(
        m.school,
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

    const upsertNews = this.db.prepare(`
      INSERT INTO news (school, slug, title, category, published_at, summary, content, image_url)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(slug) DO UPDATE SET school = excluded.school
    `);
    const allNews = [
      ...SEED_NEWS.map((n) => ({ ...n, school: 'ctech' as SchoolCode })),
      ...SEED_UTECH_NEWS,
      ...SEED_THPT_NEWS,
    ];
    for (const n of allNews) {
      upsertNews.run(
        n.school,
        n.slug,
        n.title,
        n.category,
        n.published_at,
        n.summary,
        n.content,
        n.image_url
      );
    }
  }

  private seedInitialData(): void {
    this.syncMultiSchoolCatalog();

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

    const insertSetting = this.db.prepare(
      'INSERT OR IGNORE INTO settings (key, value) VALUES (?, ?)'
    );
    for (const [k, v] of Object.entries(SEED_SETTINGS)) {
      insertSetting.run(k, v);
    }
  }

  async getMajors(opts: { search?: string; group?: string; school?: SchoolFilter } = {}): Promise<MajorRow[]> {
    let query = 'SELECT * FROM majors WHERE 1=1';
    const params: string[] = [];

    if (opts.school && opts.school !== 'all') {
      query += ' AND school = ?';
      params.push(opts.school);
    }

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
    school?: SchoolFilter;
  }): Promise<MajorRow[]> {
    const limit = Math.max(1, Math.min(20, opts.limit || 6));
    const list = await this.getMajors({ search: opts.query, school: opts.school });
    return list.slice(0, limit);
  }

  async getNews(opts: { search?: string; category?: string; school?: SchoolFilter } = {}): Promise<NewsRow[]> {
    let query = 'SELECT * FROM news WHERE 1=1';
    const params: string[] = [];

    if (opts.school && opts.school !== 'all') {
      query += ' AND school = ?';
      params.push(opts.school);
    }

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
        'SELECT id, school, slug, title, category, published_at, image_url FROM news WHERE slug != ? AND school = ? ORDER BY published_at DESC LIMIT 3'
      )
      .all(slug, row.school) as unknown as Partial<NewsRow>[];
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
    school: SchoolCode;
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
        `INSERT INTO registrations (school, full_name, phone, email, major_interest, graduation_year, notes, status, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, 'NEW', ?)`
      )
      .run(
        input.school,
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

  async findRecentRegistration(input: {
    school: SchoolCode;
    phone: string;
    major_interest: string;
    withinMinutes: number;
  }): Promise<{ id: number } | null> {
    const safeMinutes = Math.max(1, Math.min(1440, Math.floor(input.withinMinutes)));
    const cutoffIso = new Date(Date.now() - safeMinutes * 60_000).toISOString();
    const row = this.db
      .prepare(
        `SELECT id
         FROM registrations
         WHERE school = ?
           AND phone = ?
           AND major_interest = ?
           AND created_at >= ?
         ORDER BY id DESC
         LIMIT 1`
      )
      .get(input.school, input.phone, input.major_interest, cutoffIso) as { id: number } | undefined;
    return row ? { id: row.id } : null;
  }

  async getRegistrations(opts?: {
    page?: number;
    limit?: number;
    maxRows?: number;
    school?: SchoolCode;
  }): Promise<{ rows: Record<string, unknown>[]; total?: number }> {
    const school = opts?.school;
    const whereClause = school ? 'WHERE school = ?' : '';

    if (opts?.page !== undefined || opts?.limit !== undefined) {
      const limitNum = opts.limit ?? 20;
      const pageNum = opts.page ?? 1;
      const offset = (pageNum - 1) * limitNum;
      const totalRow = (school
        ? this.db.prepare(`SELECT COUNT(*) as total FROM registrations ${whereClause}`).get(school)
        : this.db.prepare('SELECT COUNT(*) as total FROM registrations').get()) as { total: number };
      const rows = (school
        ? this.db
            .prepare('SELECT * FROM registrations WHERE school = ? ORDER BY id DESC LIMIT ? OFFSET ?')
            .all(school, limitNum, offset)
        : this.db
            .prepare('SELECT * FROM registrations ORDER BY id DESC LIMIT ? OFFSET ?')
            .all(limitNum, offset)) as unknown as Record<string, unknown>[];
      return { rows, total: totalRow.total };
    }
    const cap = Math.max(1, Math.min(5000, opts?.maxRows ?? 500));
    const rows = (school
      ? this.db
          .prepare('SELECT * FROM registrations WHERE school = ? ORDER BY id DESC LIMIT ?')
          .all(school, cap)
      : this.db
          .prepare('SELECT * FROM registrations ORDER BY id DESC LIMIT ?')
          .all(cap)) as unknown as Record<string, unknown>[];
    return { rows };
  }

  async updateRegistrationStatus(id: number, status: string): Promise<void> {
    this.db.prepare('UPDATE registrations SET status = ? WHERE id = ?').run(status, id);
  }

  async createContact(input: {
    school: SchoolCode;
    full_name: string;
    email: string;
    phone: string;
    subject: string;
    message: string;
  }): Promise<{ id: number }> {
    const createdAt = new Date().toISOString();
    const res = this.db
      .prepare(
        `INSERT INTO contacts (school, full_name, email, phone, subject, message, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?)`
      )
      .run(
        input.school,
        input.full_name,
        input.email,
        input.phone,
        input.subject,
        input.message,
        createdAt
      );
    return { id: Number(res.lastInsertRowid) };
  }

  async getContacts(opts?: {
    page?: number;
    limit?: number;
    maxRows?: number;
    school?: SchoolCode;
  }): Promise<{ rows: Record<string, unknown>[]; total?: number }> {
    const school = opts?.school;
    const whereClause = school ? 'WHERE school = ?' : '';

    if (opts?.page !== undefined || opts?.limit !== undefined) {
      const limitNum = opts.limit ?? 20;
      const pageNum = opts.page ?? 1;
      const offset = (pageNum - 1) * limitNum;
      const totalRow = (school
        ? this.db.prepare(`SELECT COUNT(*) as total FROM contacts ${whereClause}`).get(school)
        : this.db.prepare('SELECT COUNT(*) as total FROM contacts').get()) as { total: number };
      const rows = (school
        ? this.db
            .prepare('SELECT * FROM contacts WHERE school = ? ORDER BY id DESC LIMIT ? OFFSET ?')
            .all(school, limitNum, offset)
        : this.db
            .prepare('SELECT * FROM contacts ORDER BY id DESC LIMIT ? OFFSET ?')
            .all(limitNum, offset)) as unknown as Record<string, unknown>[];
      return { rows, total: totalRow.total };
    }
    const cap = Math.max(1, Math.min(5000, opts?.maxRows ?? 500));
    const rows = (school
      ? this.db
          .prepare('SELECT * FROM contacts WHERE school = ? ORDER BY id DESC LIMIT ?')
          .all(school, cap)
      : this.db
          .prepare('SELECT * FROM contacts ORDER BY id DESC LIMIT ?')
          .all(cap)) as unknown as Record<string, unknown>[];
    return { rows };
  }

  async recordFlipbookEvent(input: FlipbookEventInput): Promise<void> {
    const createdAt = new Date().toISOString();
    this.db
      .prepare(
        `INSERT INTO flipbook_events (school, session_id, event_type, page_num, target_label, duration_ms, device_type, ref_code, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .run(
        input.school,
        input.session_id,
        input.event_type,
        input.page_num,
        input.target_label,
        input.duration_ms,
        input.device_type,
        input.ref_code,
        createdAt
      );
  }

  async getFlipbookAnalyticsSummary(opts: {
    school: SchoolFilter;
    days: number;
  }): Promise<FlipbookAnalyticsSummary> {
    const safeDays = Math.max(1, Math.min(30, opts.days || 7));
    const cutoffIso = new Date(Date.now() - safeDays * 86_400_000).toISOString();
    const rows = this.db
      .prepare(
        `SELECT school, session_id, event_type, page_num, target_label, duration_ms, device_type, ref_code, created_at
         FROM flipbook_events WHERE created_at >= ? ORDER BY id DESC LIMIT 50000`
      )
      .all(cutoffIso) as unknown as {
      school: string;
      session_id: string;
      event_type: string;
      page_num: number;
      target_label: string;
      duration_ms: number;
      device_type: string;
      ref_code: string;
      created_at: string;
    }[];

    const bySchool: Record<SchoolCode, number> = { ctech: 0, utech: 0, thpt: 0 };
    const buckets = buildAnalyticsDayBuckets(safeDays);
    const bucketMap = new Map(buckets.map((b) => [b.date, b]));

    const sessions = new Set<string>();
    const mobileSessions = new Set<string>();
    const desktopSessions = new Set<string>();
    const pageAgg = new Map<
      string,
      { school: SchoolCode; pageNum: number; label: string; views: number; sumMs: number; durCount: number }
    >();
    const refAgg = new Map<string, number>();

    let totalOpens = 0;
    let totalPageViews = 0;
    let totalCtaClicks = 0;
    let totalSlideModes = 0;
    let totalDurMs = 0;
    let totalDurCount = 0;

    for (const r of rows) {
      const code = parseSchoolParam(r.school, 'ctech');
      if (r.event_type === 'book_open') {
        bySchool[code] += 1;
      }

      if (opts.school !== 'all' && code !== opts.school) continue;

      sessions.add(r.session_id);
      if (r.device_type === 'mobile') mobileSessions.add(r.session_id);
      else desktopSessions.add(r.session_id);

      const d = new Date(r.created_at);
      if (!Number.isNaN(d.getTime())) {
        const dayKey = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
          d.getDate()
        ).padStart(2, '0')}`;
        const bucket = bucketMap.get(dayKey);
        if (bucket) {
          if (r.event_type === 'book_open') bucket.opens += 1;
          else if (r.event_type === 'page_view') bucket.views += 1;
        }
      }

      if (r.event_type === 'book_open') {
        totalOpens += 1;
        if (r.ref_code) {
          refAgg.set(r.ref_code, (refAgg.get(r.ref_code) || 0) + 1);
        }
      } else if (r.event_type === 'page_view') {
        totalPageViews += 1;
        if (r.duration_ms > 0) {
          totalDurMs += r.duration_ms;
          totalDurCount += 1;
        }
        const key = `${code}:${r.page_num}`;
        const existing = pageAgg.get(key) || {
          school: code,
          pageNum: r.page_num,
          label: r.target_label || `Trang ${r.page_num}`,
          views: 0,
          sumMs: 0,
          durCount: 0,
        };
        existing.views += 1;
        if (r.target_label && existing.label.startsWith('Trang ')) {
          existing.label = r.target_label;
        }
        if (r.duration_ms > 0) {
          existing.sumMs += r.duration_ms;
          existing.durCount += 1;
        }
        pageAgg.set(key, existing);
      } else if (r.event_type === 'cta_click') {
        totalCtaClicks += 1;
      } else if (r.event_type === 'slide_mode') {
        totalSlideModes += 1;
      }
    }

    const topPages = Array.from(pageAgg.values())
      .sort((a, b) => b.views - a.views || b.sumMs - a.sumMs)
      .slice(0, 8)
      .map((p) => ({
        school: p.school,
        pageNum: p.pageNum,
        label: p.label,
        views: p.views,
        avgDurationSec: p.durCount > 0 ? Math.round(p.sumMs / p.durCount / 1000) : 0,
      }));

    const topRefs = Array.from(refAgg.entries())
      .map(([refCode, opens]) => ({ refCode, opens }))
      .sort((a, b) => b.opens - a.opens)
      .slice(0, 5);

    return {
      days: safeDays,
      school: opts.school,
      totalOpens,
      uniqueSessions: sessions.size,
      totalPageViews,
      totalCtaClicks,
      totalSlideModes,
      avgDurationSec: totalDurCount > 0 ? Math.round(totalDurMs / totalDurCount / 1000) : 0,
      devices: { mobile: mobileSessions.size, desktop: desktopSessions.size },
      bySchool,
      dailyOpens: buckets,
      topPages,
      topRefs,
    };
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
