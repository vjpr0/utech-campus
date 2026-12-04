import pg from 'pg';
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
import { SEED_UTECH_MAJORS, SEED_UTECH_NEWS } from './seedUtech.js';
import { SEED_THPT_MAJORS, SEED_THPT_NEWS } from './seedThpt.js';
import { parseSchoolParam, type SchoolCode, type SchoolFilter } from '../schools.js';

const { Pool } = pg;

const ADVISORY_INIT_LOCK_ID = 884210;

interface RawMajorDbRow {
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

function mapMajorRow(r: RawMajorDbRow): MajorRow {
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

export class PostgresAdapter implements DbAdapter {
  readonly mode = 'postgres' as const;
  private readonly pool: pg.Pool;
  private vectorEnabled = false;
  private unaccentEnabled = false;
  private trgmEnabled = false;

  constructor(connectionString: string) {
    this.pool = new Pool({
      connectionString,
      max: parseInt(process.env.PG_POOL_MAX || '10', 10),
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 5000,
      statement_timeout: 5000,
    });

    this.pool.on('error', (err) => {
      console.error('[PostgreSQL Pool Error]', err.message);
    });
  }

  async init(): Promise<void> {
    const client = await this.pool.connect();
    try {
      await client.query('SELECT pg_advisory_lock($1)', [ADVISORY_INIT_LOCK_ID]);

      try {
        await client.query('CREATE EXTENSION IF NOT EXISTS vector');
        this.vectorEnabled = true;
      } catch (err) {
        console.warn('[PostgreSQL] pgvector extension unavailable:', (err as Error).message);
      }

      try {
        await client.query('CREATE EXTENSION IF NOT EXISTS unaccent');
        this.unaccentEnabled = true;
      } catch (err) {
        console.warn('[PostgreSQL] unaccent extension unavailable:', (err as Error).message);
      }

      try {
        await client.query('CREATE EXTENSION IF NOT EXISTS pg_trgm');
        this.trgmEnabled = true;
      } catch (err) {
        console.warn('[PostgreSQL] pg_trgm extension unavailable:', (err as Error).message);
      }

      const vecCol = this.vectorEnabled ? 'embedding vector(768),' : '';

      await client.query(`
        CREATE TABLE IF NOT EXISTS majors (
          id SERIAL PRIMARY KEY,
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
          career_paths_json TEXT,
          ${vecCol}
          search_text TEXT,
          search_tsv tsvector
        );

        CREATE TABLE IF NOT EXISTS news (
          id SERIAL PRIMARY KEY,
          school TEXT NOT NULL DEFAULT 'ctech',
          slug TEXT UNIQUE NOT NULL,
          title TEXT NOT NULL,
          category TEXT NOT NULL,
          published_at TEXT NOT NULL,
          summary TEXT NOT NULL,
          content TEXT NOT NULL,
          image_url TEXT NOT NULL,
          ${vecCol}
          search_text TEXT,
          search_tsv tsvector
        );

        CREATE TABLE IF NOT EXISTS lecturers (
          id SERIAL PRIMARY KEY,
          name TEXT NOT NULL,
          title TEXT NOT NULL,
          role TEXT NOT NULL,
          faculty TEXT NOT NULL,
          bio TEXT NOT NULL,
          avatar_symbol TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS reviews (
          id SERIAL PRIMARY KEY,
          author_name TEXT NOT NULL,
          role_type TEXT NOT NULL,
          quote TEXT NOT NULL,
          stars INTEGER NOT NULL DEFAULT 5,
          relation_detail TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS registrations (
          id SERIAL PRIMARY KEY,
          school TEXT NOT NULL DEFAULT 'ctech',
          full_name TEXT NOT NULL,
          phone TEXT NOT NULL,
          email TEXT NOT NULL,
          major_interest TEXT NOT NULL,
          graduation_year TEXT NOT NULL,
          notes TEXT,
          status TEXT NOT NULL DEFAULT 'NEW',
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );

        CREATE TABLE IF NOT EXISTS contacts (
          id SERIAL PRIMARY KEY,
          school TEXT NOT NULL DEFAULT 'ctech',
          full_name TEXT NOT NULL,
          email TEXT NOT NULL,
          phone TEXT,
          subject TEXT NOT NULL,
          message TEXT NOT NULL,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );

        CREATE TABLE IF NOT EXISTS settings (
          key TEXT PRIMARY KEY,
          value TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS knowledge_chunks (
          id SERIAL PRIMARY KEY,
          source_type TEXT NOT NULL,
          source_id INTEGER,
          title TEXT NOT NULL,
          content TEXT NOT NULL,
          metadata_json JSONB DEFAULT '{}'::jsonb,
          ${vecCol}
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );

        ALTER TABLE majors ADD COLUMN IF NOT EXISTS school TEXT NOT NULL DEFAULT 'ctech';
        ALTER TABLE majors ADD COLUMN IF NOT EXISTS search_text TEXT;
        ALTER TABLE news ADD COLUMN IF NOT EXISTS school TEXT NOT NULL DEFAULT 'ctech';
        ALTER TABLE news ADD COLUMN IF NOT EXISTS search_text TEXT;
        ALTER TABLE registrations ADD COLUMN IF NOT EXISTS school TEXT NOT NULL DEFAULT 'ctech';
        ALTER TABLE contacts ADD COLUMN IF NOT EXISTS school TEXT NOT NULL DEFAULT 'ctech';

        CREATE INDEX IF NOT EXISTS idx_majors_group ON majors(group_name);
        CREATE INDEX IF NOT EXISTS idx_majors_school_group ON majors(school, group_name);
        CREATE INDEX IF NOT EXISTS idx_majors_search_tsv ON majors USING GIN (search_tsv);
        CREATE INDEX IF NOT EXISTS idx_news_category_published ON news(category, published_at DESC);
        CREATE INDEX IF NOT EXISTS idx_news_school_published ON news(school, published_at DESC);
        CREATE INDEX IF NOT EXISTS idx_news_published ON news(published_at DESC);
        CREATE INDEX IF NOT EXISTS idx_news_search_tsv ON news USING GIN (search_tsv);
        CREATE INDEX IF NOT EXISTS idx_reviews_role ON reviews(role_type);
        CREATE INDEX IF NOT EXISTS idx_registrations_status_created ON registrations(status, created_at DESC);
        CREATE INDEX IF NOT EXISTS idx_registrations_school_created ON registrations(school, created_at DESC);
        CREATE INDEX IF NOT EXISTS idx_registrations_created ON registrations(created_at DESC);
        CREATE INDEX IF NOT EXISTS idx_contacts_school_created ON contacts(school, created_at DESC);
        CREATE INDEX IF NOT EXISTS idx_contacts_created ON contacts(created_at DESC);
      `);

      if (this.trgmEnabled) {
        await client.query(`
          CREATE INDEX IF NOT EXISTS idx_majors_search_trgm
            ON majors USING GIN (search_text gin_trgm_ops);
          CREATE INDEX IF NOT EXISTS idx_news_search_trgm
            ON news USING GIN (search_text gin_trgm_ops);
        `);
      }

      if (this.vectorEnabled) {
        await client.query(`
          ALTER TABLE majors ADD COLUMN IF NOT EXISTS embedding vector(768);
          ALTER TABLE news ADD COLUMN IF NOT EXISTS embedding vector(768);
          ALTER TABLE knowledge_chunks ADD COLUMN IF NOT EXISTS embedding vector(768);

          CREATE INDEX IF NOT EXISTS idx_majors_embedding_hnsw
            ON majors USING hnsw (embedding vector_cosine_ops);
          CREATE INDEX IF NOT EXISTS idx_news_embedding_hnsw
            ON news USING hnsw (embedding vector_cosine_ops);
          CREATE INDEX IF NOT EXISTS idx_knowledge_embedding_hnsw
            ON knowledge_chunks USING hnsw (embedding vector_cosine_ops);
        `);
      }

      const countRes = await client.query<{ count: string }>(
        'SELECT COUNT(*)::text as count FROM majors'
      );
      if (Number(countRes.rows[0]?.count || 0) === 0) {
        await this.seedData(client);
      } else {
        await this.syncMajorsCatalog(client);
        await this.syncMultiSchoolNews(client);
        // Backfill search_text on existing rows for pg_trgm index coverage
        const unaccentExprNews = this.unaccentEnabled
          ? "lower(unaccent(coalesce(title,'') || ' ' || coalesce(summary,'')))"
          : "lower(coalesce(title,'') || ' ' || coalesce(summary,''))";

        await client.query(
          `UPDATE news SET search_text = ${unaccentExprNews} WHERE search_text IS NULL`
        );
      }

      console.log(
        `🐘 PostgreSQL connected (pgvector=${this.vectorEnabled}, unaccent=${this.unaccentEnabled}, pg_trgm=${this.trgmEnabled})`
      );
    } finally {
      await client.query('SELECT pg_advisory_unlock($1)', [ADVISORY_INIT_LOCK_ID]).catch(() => {});
      client.release();
    }
  }

  private async syncMajorsCatalog(client: pg.PoolClient): Promise<void> {
    const textExprM = this.unaccentEnabled
      ? "lower(unaccent(coalesce($3,'') || ' ' || coalesce($4,'') || ' ' || coalesce($9,'')))"
      : "lower(coalesce($3,'') || ' ' || coalesce($4,'') || ' ' || coalesce($9,''))";

    const allMajors = [
      ...SEED_MAJORS.map((m) => ({ ...m, school: 'ctech' as SchoolCode })),
      ...SEED_UTECH_MAJORS,
      ...SEED_THPT_MAJORS,
    ];

    await client.query('BEGIN');
    try {
      for (const m of allMajors) {
        await client.query(
          `INSERT INTO majors
            (school, slug, name, group_name, faculty_name, degree, duration, tuition, description, image_url, curriculum_json, career_paths_json, search_text, search_tsv)
           VALUES
            ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12,
             ${textExprM},
             to_tsvector('simple', ${textExprM}))
           ON CONFLICT (slug) DO UPDATE SET
             school = EXCLUDED.school,
             name = EXCLUDED.name,
             group_name = EXCLUDED.group_name,
             faculty_name = EXCLUDED.faculty_name,
             degree = EXCLUDED.degree,
             duration = EXCLUDED.duration,
             tuition = EXCLUDED.tuition,
             description = EXCLUDED.description,
             image_url = EXCLUDED.image_url,
             curriculum_json = EXCLUDED.curriculum_json,
             career_paths_json = EXCLUDED.career_paths_json,
             search_text = EXCLUDED.search_text,
             search_tsv = EXCLUDED.search_tsv`,
          [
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
            JSON.stringify(m.career_paths),
          ]
        );
      }
      await client.query('COMMIT');
    } catch (err) {
      await client.query('ROLLBACK');
      throw err;
    }
  }

  private async syncMultiSchoolNews(client: pg.PoolClient): Promise<void> {
    const textExprN = this.unaccentEnabled
      ? "lower(unaccent(coalesce($3,'') || ' ' || coalesce($6,'')))"
      : "lower(coalesce($3,'') || ' ' || coalesce($6,''))";

    const allNews = [
      ...SEED_NEWS.map((n) => ({ ...n, school: 'ctech' as SchoolCode })),
      ...SEED_UTECH_NEWS,
      ...SEED_THPT_NEWS,
    ];

    await client.query('BEGIN');
    try {
      for (const n of allNews) {
        await client.query(
          `INSERT INTO news (school, slug, title, category, published_at, summary, content, image_url, search_text, search_tsv)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8,
             ${textExprN},
             to_tsvector('simple', ${textExprN}))
           ON CONFLICT (slug) DO UPDATE SET
             school = EXCLUDED.school`,
          [n.school, n.slug, n.title, n.category, n.published_at, n.summary, n.content, n.image_url]
        );
      }
      await client.query('COMMIT');
    } catch (err) {
      await client.query('ROLLBACK');
      throw err;
    }
  }

  private async seedRemainingTables(_client: pg.PoolClient): Promise<void> {
    // Reserved for future incremental seed tables without wiping existing rows
  }

  private async seedData(client: pg.PoolClient): Promise<void> {
    console.log('🌱 Seeding CTECH / UTECH / THPT Hà Nội multi-school data into PostgreSQL...');
    await this.syncMajorsCatalog(client);
    await this.syncMultiSchoolNews(client);

    await client.query('BEGIN');
    try {
      const lecCount = await client.query<{ count: string }>(
        'SELECT COUNT(*)::text as count FROM lecturers'
      );
      if (Number(lecCount.rows[0]?.count || 0) === 0) {
        for (const l of SEED_LECTURERS) {
          await client.query(
            'INSERT INTO lecturers (name, title, role, faculty, bio, avatar_symbol) VALUES ($1, $2, $3, $4, $5, $6)',
            [l.name, l.title, l.role, l.faculty, l.bio, l.avatar_symbol]
          );
        }
      }

      const revCount = await client.query<{ count: string }>(
        'SELECT COUNT(*)::text as count FROM reviews'
      );
      if (Number(revCount.rows[0]?.count || 0) === 0) {
        for (const r of SEED_REVIEWS) {
          await client.query(
            'INSERT INTO reviews (author_name, role_type, quote, stars, relation_detail) VALUES ($1, $2, $3, $4, $5)',
            [r.author_name, r.role_type, r.quote, r.stars, r.relation_detail]
          );
        }
      }

      for (const [key, value] of Object.entries(SEED_SETTINGS)) {
        await client.query(
          'INSERT INTO settings (key, value) VALUES ($1, $2) ON CONFLICT (key) DO NOTHING',
          [key, value]
        );
      }

      await client.query('COMMIT');
      console.log('✅ PostgreSQL initial multi-school seed complete (CTECH + UTECH + THPT Hà Nội).');
    } catch (err) {
      await client.query('ROLLBACK');
      throw err;
    }
  }

  async getMajors(opts: { search?: string; group?: string; school?: SchoolFilter } = {}): Promise<MajorRow[]> {
    const conditions: string[] = [];
    const params: unknown[] = [];

    if (opts.school && opts.school !== 'all') {
      params.push(opts.school);
      conditions.push(`school = $${params.length}`);
    }

    if (opts.search && opts.search.trim()) {
      params.push(`%${opts.search.trim()}%`);
      const idx = params.length;
      if (this.unaccentEnabled) {
        conditions.push(`search_text ILIKE unaccent($${idx})`);
      } else {
        conditions.push(`search_text ILIKE $${idx}`);
      }
    }

    if (opts.group && opts.group !== 'all' && opts.group.trim()) {
      params.push(opts.group.trim());
      conditions.push(`group_name = $${params.length}`);
    }

    const where = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
    const res = await this.pool.query<RawMajorDbRow>(
      `SELECT id, school, slug, name, group_name, faculty_name, degree, duration, tuition, description, image_url, curriculum_json, career_paths_json
       FROM majors ${where} ORDER BY id ASC`,
      params
    );
    return res.rows.map(mapMajorRow);
  }

  async getMajorBySlug(slug: string): Promise<MajorRow | null> {
    const res = await this.pool.query<RawMajorDbRow>(
      `SELECT id, school, slug, name, group_name, faculty_name, degree, duration, tuition, description, image_url, curriculum_json, career_paths_json
       FROM majors WHERE slug = $1 LIMIT 1`,
      [slug]
    );
    return res.rows[0] ? mapMajorRow(res.rows[0]) : null;
  }

  async semanticSearchMajors(opts: {
    query?: string;
    embedding?: number[];
    limit?: number;
    school?: SchoolFilter;
  }): Promise<MajorRow[]> {
    const limit = Math.max(1, Math.min(20, opts.limit || 6));
    const hasSchoolFilter = Boolean(opts.school && opts.school !== 'all');

    if (this.vectorEnabled && Array.isArray(opts.embedding) && opts.embedding.length === 768) {
      const vecStr = `[${opts.embedding.map((n) => Number(n)).join(',')}]`;
      const params: unknown[] = [vecStr, limit];
      let schoolCond = '';
      if (hasSchoolFilter) {
        params.push(opts.school);
        schoolCond = `AND school = $${params.length}`;
      }
      const res = await this.pool.query<RawMajorDbRow>(
        `SELECT id, school, slug, name, group_name, faculty_name, degree, duration, tuition, description, image_url, curriculum_json, career_paths_json
         FROM majors
         WHERE embedding IS NOT NULL ${schoolCond}
         ORDER BY embedding <=> $1::vector ASC
         LIMIT $2`,
        params
      );
      if (res.rows.length > 0) {
        return res.rows.map(mapMajorRow);
      }
    }

    if (opts.query && opts.query.trim()) {
      const q = opts.query.trim();
      const term = `%${q}%`;
      const normExpr = this.unaccentEnabled ? 'unaccent($1)' : '$1';
      const normLikeExpr = this.unaccentEnabled ? 'unaccent($2)' : '$2';
      const params: unknown[] = [q, term, limit];
      let schoolCond = '';
      if (hasSchoolFilter) {
        params.push(opts.school);
        schoolCond = `AND school = $${params.length}`;
      }

      const res = await this.pool.query<RawMajorDbRow>(
        `SELECT id, school, slug, name, group_name, faculty_name, degree, duration, tuition, description, image_url, curriculum_json, career_paths_json
         FROM majors
         WHERE (search_tsv @@ plainto_tsquery('simple', ${normExpr}) OR search_text ILIKE ${normLikeExpr}) ${schoolCond}
         ORDER BY ts_rank(search_tsv, plainto_tsquery('simple', ${normExpr})) DESC, id ASC
         LIMIT $3`,
        params
      );
      return res.rows.map(mapMajorRow);
    }

    const params: unknown[] = [limit];
    let schoolWhere = '';
    if (hasSchoolFilter) {
      params.push(opts.school);
      schoolWhere = `WHERE school = $${params.length}`;
    }
    const res = await this.pool.query<RawMajorDbRow>(
      `SELECT id, school, slug, name, group_name, faculty_name, degree, duration, tuition, description, image_url, curriculum_json, career_paths_json
       FROM majors ${schoolWhere} ORDER BY id ASC LIMIT $1`,
      params
    );
    return res.rows.map(mapMajorRow);
  }

  async getNews(opts: { search?: string; category?: string; school?: SchoolFilter } = {}): Promise<NewsRow[]> {
    const conditions: string[] = [];
    const params: unknown[] = [];

    if (opts.school && opts.school !== 'all') {
      params.push(opts.school);
      conditions.push(`school = $${params.length}`);
    }

    if (opts.search && opts.search.trim()) {
      params.push(`%${opts.search.trim()}%`);
      const idx = params.length;
      if (this.unaccentEnabled) {
        conditions.push(`search_text ILIKE unaccent($${idx})`);
      } else {
        conditions.push(`search_text ILIKE $${idx}`);
      }
    }

    if (opts.category && opts.category !== 'all' && opts.category.trim()) {
      params.push(opts.category.trim());
      conditions.push(`category = $${params.length}`);
    }

    const where = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
    const res = await this.pool.query<NewsRow>(
      `SELECT id, school, slug, title, category, published_at, summary, content, image_url
       FROM news ${where} ORDER BY published_at DESC, id DESC`,
      params
    );
    return res.rows;
  }

  async getNewsBySlug(
    slug: string
  ): Promise<{ data: NewsRow; related: Partial<NewsRow>[] } | null> {
    const res = await this.pool.query<NewsRow>(
      'SELECT id, school, slug, title, category, published_at, summary, content, image_url FROM news WHERE slug = $1 LIMIT 1',
      [slug]
    );
    const row = res.rows[0];
    if (!row) return null;

    const relRes = await this.pool.query<Partial<NewsRow>>(
      'SELECT id, school, slug, title, category, published_at, image_url FROM news WHERE slug != $1 AND school = $2 ORDER BY published_at DESC LIMIT 3',
      [slug, row.school]
    );
    return { data: row, related: relRes.rows };
  }

  async getLecturers(): Promise<LecturerRow[]> {
    const res = await this.pool.query<LecturerRow>(
      'SELECT id, name, title, role, faculty, bio, avatar_symbol FROM lecturers ORDER BY id ASC'
    );
    return res.rows;
  }

  async getReviews(type?: string): Promise<ReviewRow[]> {
    if (type === 'student' || type === 'parent') {
      const res = await this.pool.query<ReviewRow>(
        'SELECT id, author_name, role_type, quote, stars, relation_detail FROM reviews WHERE role_type = $1 ORDER BY id ASC',
        [type]
      );
      return res.rows;
    }
    const res = await this.pool.query<ReviewRow>(
      'SELECT id, author_name, role_type, quote, stars, relation_detail FROM reviews ORDER BY id ASC'
    );
    return res.rows;
  }

  async getSettings(): Promise<Record<string, string>> {
    const res = await this.pool.query<{ key: string; value: string }>(
      'SELECT key, value FROM settings'
    );
    const out: Record<string, string> = {};
    for (const r of res.rows) {
      out[r.key] = r.value;
    }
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
    const res = await this.pool.query<{ id: number }>(
      `INSERT INTO registrations (school, full_name, phone, email, major_interest, graduation_year, notes, status)
       VALUES ($1, $2, $3, $4, $5, $6, $7, 'NEW')
       RETURNING id`,
      [
        input.school,
        input.full_name,
        input.phone,
        input.email,
        input.major_interest,
        input.graduation_year,
        input.notes,
      ]
    );
    return { id: res.rows[0].id };
  }

  async getRegistrations(opts?: {
    page?: number;
    limit?: number;
    maxRows?: number;
    school?: SchoolCode;
  }): Promise<{ rows: Record<string, unknown>[]; total?: number }> {
    const school = opts?.school;
    const whereClause = school ? 'WHERE school = $1' : '';

    if (opts?.page !== undefined || opts?.limit !== undefined) {
      const limitNum = opts.limit ?? 20;
      const pageNum = opts.page ?? 1;
      const offset = (pageNum - 1) * limitNum;

      const countParams: unknown[] = school ? [school] : [];
      const rowsParams: unknown[] = school ? [school, limitNum, offset] : [limitNum, offset];
      const rowsSql = school
        ? 'SELECT * FROM registrations WHERE school = $1 ORDER BY id DESC LIMIT $2 OFFSET $3'
        : 'SELECT * FROM registrations ORDER BY id DESC LIMIT $1 OFFSET $2';

      const [countRes, rowsRes] = await Promise.all([
        this.pool.query<{ total: string }>(
          `SELECT COUNT(*)::text as total FROM registrations ${whereClause}`,
          countParams
        ),
        this.pool.query<Record<string, unknown>>(rowsSql, rowsParams),
      ]);
      return {
        rows: rowsRes.rows,
        total: Number(countRes.rows[0]?.total || 0),
      };
    }

    const cap = Math.max(1, Math.min(5000, opts?.maxRows ?? 500));
    const params: unknown[] = school ? [school, cap] : [cap];
    const sql = school
      ? 'SELECT * FROM registrations WHERE school = $1 ORDER BY id DESC LIMIT $2'
      : 'SELECT * FROM registrations ORDER BY id DESC LIMIT $1';
    const res = await this.pool.query<Record<string, unknown>>(sql, params);
    return { rows: res.rows };
  }

  async updateRegistrationStatus(id: number, status: string): Promise<void> {
    await this.pool.query('UPDATE registrations SET status = $1 WHERE id = $2', [status, id]);
  }

  async createContact(input: {
    school: SchoolCode;
    full_name: string;
    email: string;
    phone: string;
    subject: string;
    message: string;
  }): Promise<{ id: number }> {
    const res = await this.pool.query<{ id: number }>(
      `INSERT INTO contacts (school, full_name, email, phone, subject, message)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id`,
      [input.school, input.full_name, input.email, input.phone, input.subject, input.message]
    );
    return { id: res.rows[0].id };
  }

  async getContacts(opts?: {
    page?: number;
    limit?: number;
    maxRows?: number;
    school?: SchoolCode;
  }): Promise<{ rows: Record<string, unknown>[]; total?: number }> {
    const school = opts?.school;
    const whereClause = school ? 'WHERE school = $1' : '';

    if (opts?.page !== undefined || opts?.limit !== undefined) {
      const limitNum = opts.limit ?? 20;
      const pageNum = opts.page ?? 1;
      const offset = (pageNum - 1) * limitNum;

      const countParams: unknown[] = school ? [school] : [];
      const rowsParams: unknown[] = school ? [school, limitNum, offset] : [limitNum, offset];
      const rowsSql = school
        ? 'SELECT * FROM contacts WHERE school = $1 ORDER BY id DESC LIMIT $2 OFFSET $3'
        : 'SELECT * FROM contacts ORDER BY id DESC LIMIT $1 OFFSET $2';

      const [countRes, rowsRes] = await Promise.all([
        this.pool.query<{ total: string }>(
          `SELECT COUNT(*)::text as total FROM contacts ${whereClause}`,
          countParams
        ),
        this.pool.query<Record<string, unknown>>(rowsSql, rowsParams),
      ]);
      return {
        rows: rowsRes.rows,
        total: Number(countRes.rows[0]?.total || 0),
      };
    }

    const cap = Math.max(1, Math.min(5000, opts?.maxRows ?? 500));
    const params: unknown[] = school ? [school, cap] : [cap];
    const sql = school
      ? 'SELECT * FROM contacts WHERE school = $1 ORDER BY id DESC LIMIT $2'
      : 'SELECT * FROM contacts ORDER BY id DESC LIMIT $1';
    const res = await this.pool.query<Record<string, unknown>>(sql, params);
    return { rows: res.rows };
  }

  getPoolStats(): Record<string, number | string> {
    return {
      mode: 'postgres',
      totalCount: this.pool.totalCount,
      idleCount: this.pool.idleCount,
      waitingCount: this.pool.waitingCount,
      vectorEnabled: String(this.vectorEnabled),
      unaccentEnabled: String(this.unaccentEnabled),
      trgmEnabled: String(this.trgmEnabled),
    };
  }

  async close(): Promise<void> {
    await this.pool.end();
  }
}
