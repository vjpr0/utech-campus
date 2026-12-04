import type { SchoolCode } from './schools.js';

export interface Major {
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
  curriculum?: string[];
  career_paths?: string[];
}

export interface NewsItem {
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

export interface Lecturer {
  id: number;
  name: string;
  title: string;
  role: string;
  faculty: string;
  bio: string;
  avatar_symbol: string;
}

export interface Review {
  id: number;
  author_name: string;
  role_type: 'student' | 'parent';
  quote: string;
  stars: number;
  relation_detail: string;
}

export interface Registration {
  id?: number;
  school: SchoolCode;
  full_name: string;
  phone: string;
  email: string;
  major_interest: string;
  graduation_year: string;
  notes?: string;
  status?: string;
  created_at?: string;
}

export interface ContactMessage {
  id?: number;
  school: SchoolCode;
  full_name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  created_at?: string;
}
