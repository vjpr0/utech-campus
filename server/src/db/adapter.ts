import type { SchoolCode, SchoolFilter } from '../schools.js';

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
  getPoolStats(): Record<string, number | string>;
  close(): Promise<void>;
}
