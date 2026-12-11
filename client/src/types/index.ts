export type SchoolCode = 'ctech' | 'utech' | 'thpt';

export interface Major {
  id: number;
  school?: SchoolCode;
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
  school?: SchoolCode;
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
  id: number;
  school?: SchoolCode;
  full_name: string;
  phone: string;
  email: string;
  major_interest: string;
  graduation_year: string;
  notes?: string;
  status: string;
  created_at: string;
}

export interface ContactMessage {
  id: number;
  school?: SchoolCode;
  full_name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  created_at: string;
}

export interface AdminMetrics {
  workerHost: string;
  workerPid: number;
  uptimeSec: number;
  authEnforced: boolean;
  cache: {
    redisConnected?: boolean;
    hitRate?: number;
    l1Hits?: number;
    l2Hits?: number;
    l1Misses?: number;
    l2Misses?: number;
    coalescedCount?: number;
    lruEntries?: number;
    lruBytes?: number;
    [key: string]: unknown;
  };
  database: Record<string, string | number>;
}

export interface FlipbookAnalyticsSummary {
  days: number;
  school: 'all' | SchoolCode;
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
