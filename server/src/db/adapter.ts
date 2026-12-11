import type { SchoolCode, SchoolFilter } from '../schools.js';

export type FlipbookEventType = 'book_open' | 'page_view' | 'cta_click' | 'slide_mode';

export interface FlipbookEventInput {
  school: SchoolCode;
  session_id: string;
  event_type: FlipbookEventType;
  page_num: number;
  target_label: string;
  duration_ms: number;
  device_type: 'mobile' | 'desktop';
  ref_code: string;
}

export interface FlipbookAnalyticsSummary {
  days: number;
  school: SchoolFilter;
  totalOpens: number;
  uniqueSessions: number;
  totalPageViews: number;
  totalCtaClicks: number;
  totalSlideModes: number;
  avgDurationSec: number;
  devices: { mobile: number; desktop: number };
  bySchool: Record<SchoolCode, number>;
  dailyOpens: { date: string; label: string; opens: number; views: number }[];
  topPages: { school: SchoolCode; pageNum: number; label: string; views: number; avgDurationSec: number }[];
  topRefs: { refCode: string; opens: number }[];
}

export interface MajorRow {
  id: number;
  school: SchoolCode;
  slug: string;
  name: string;
  group_name: string;
  faculty_name: string;
  degree: string;
  duration: string;
  tuition: string;
  description: string;
  image_url: string;
  curriculum: string[];
  career_paths: string[];
}

export interface NewsRow {
  id: number;
  school: SchoolCode;
  slug: string;
  title: string;
  category: string;
  published_at: string;
  summary: string;
  content: string;
  image_url: string;
}

export interface LecturerRow {
  id: number;
  name: string;
  title: string;
  role: string;
  faculty: string;
  bio: string;
  avatar_symbol: string;
}

export interface ReviewRow {
  id: number;
  author_name: string;
  role_type: 'student' | 'parent';
  quote: string;
  stars: number;
  relation_detail: string;
}

export interface DbAdapter {
  readonly mode: 'postgres' | 'sqlite';
  init(): Promise<void>;
  getMajors(opts?: { search?: string; group?: string; school?: SchoolFilter }): Promise<MajorRow[]>;
  getMajorBySlug(slug: string): Promise<MajorRow | null>;
  semanticSearchMajors(opts: {
    query?: string;
    embedding?: number[];
    limit?: number;
    school?: SchoolFilter;
  }): Promise<MajorRow[]>;
  getNews(opts?: { search?: string; category?: string; school?: SchoolFilter }): Promise<NewsRow[]>;
  getNewsBySlug(slug: string): Promise<{ data: NewsRow; related: Partial<NewsRow>[] } | null>;
  getLecturers(): Promise<LecturerRow[]>;
  getReviews(type?: string): Promise<ReviewRow[]>;
  getSettings(): Promise<Record<string, string>>;
  createRegistration(input: {
    school: SchoolCode;
    full_name: string;
    phone: string;
    email: string;
    major_interest: string;
    graduation_year: string;
    notes: string;
  }): Promise<{ id: number }>;
  findRecentRegistration(input: {
    school: SchoolCode;
    phone: string;
    major_interest: string;
    withinMinutes: number;
  }): Promise<{ id: number } | null>;
  getRegistrations(opts?: {
    page?: number;
    limit?: number;
    maxRows?: number;
    school?: SchoolCode;
  }): Promise<{ rows: Record<string, unknown>[]; total?: number }>;
  updateRegistrationStatus(id: number, status: string): Promise<void>;
  createContact(input: {
    school: SchoolCode;
    full_name: string;
    email: string;
    phone: string;
    subject: string;
    message: string;
  }): Promise<{ id: number }>;
  getContacts(opts?: {
    page?: number;
    limit?: number;
    maxRows?: number;
    school?: SchoolCode;
  }): Promise<{ rows: Record<string, unknown>[]; total?: number }>;
  recordFlipbookEvent(input: FlipbookEventInput): Promise<void>;
  getFlipbookAnalyticsSummary(opts: { school: SchoolFilter; days: number }): Promise<FlipbookAnalyticsSummary>;
  getPoolStats(): Record<string, number | string>;
  close(): Promise<void>;
}

export function buildAnalyticsDayBuckets(days: number): { date: string; label: string; opens: number; views: number }[] {
  const safeDays = Math.max(1, Math.min(30, days));
  const out: { date: string; label: string; opens: number; views: number }[] = [];
  const now = new Date();
  for (let offset = safeDays - 1; offset >= 0; offset -= 1) {
    const d = new Date(now);
    d.setDate(now.getDate() - offset);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    out.push({ date: `${yyyy}-${mm}-${dd}`, label: `${dd}/${mm}`, opens: 0, views: 0 });
  }
  return out;
}
