export type SchoolCode = 'ctech' | 'utech' | 'thpt';
export type SchoolFilter = SchoolCode | 'all';

export const VALID_SCHOOLS: readonly SchoolCode[] = ['ctech', 'utech', 'thpt'];

export interface SchoolMeta {
  code: SchoolCode;
  shortName: string;
  fullName: string;
  tier: string;
  hotline: string;
  website: string;
  excelSheetName: string;
  excelFilePrefix: string;
}

export const SCHOOL_META: Record<SchoolCode, SchoolMeta> = {
  ctech: {
    code: 'ctech',
    shortName: 'CTECH',
    fullName: 'Trường Cao đẳng Kỹ thuật – Công nghệ Bách Khoa',
    tier: 'Bậc Cao đẳng',
    hotline: '1800 6770 · 0986 301 916',
    website: 'https://ctech.edu.vn',
    excelSheetName: 'Thi_Sinh_CTECH',
    excelFilePrefix: 'CTECH',
  },
  utech: {
    code: 'utech',
    shortName: 'UTECH',
    fullName: 'Trường Đại học Kỹ thuật – Công nghệ Bách Khoa',
    tier: 'Bậc Đại học',
    hotline: '1800 6770',
    website: 'https://utech.edu.vn',
    excelSheetName: 'Thi_Sinh_UTECH',
    excelFilePrefix: 'UTECH',
  },
  thpt: {
    code: 'thpt',
    shortName: 'THPT Hà Nội',
    fullName: 'Trường Trung học Phổ thông Hà Nội',
    tier: 'Bậc Phổ thông',
    hotline: '1800 6770',
    website: 'https://utech.edu.vn',
    excelSheetName: 'Thi_Sinh_THPT_Ha_Noi',
    excelFilePrefix: 'THPT_HA_NOI',
  },
};

export function isValidSchoolCode(value: unknown): value is SchoolCode {
  return typeof value === 'string' && (VALID_SCHOOLS as readonly string[]).includes(value);
}

export function parseSchoolParam(raw: unknown, fallback: SchoolCode = 'ctech'): SchoolCode {
  if (typeof raw !== 'string') return fallback;
  const normalized = raw.trim().toLowerCase();
  return isValidSchoolCode(normalized) ? normalized : fallback;
}

export function parseOptionalSchoolFilter(raw: unknown): SchoolCode | undefined {
  if (typeof raw !== 'string') return undefined;
  const normalized = raw.trim().toLowerCase();
  return isValidSchoolCode(normalized) ? normalized : undefined;
}

export function parseCatalogSchoolParam(
  raw: unknown,
  fallback: SchoolFilter = 'ctech'
): SchoolFilter {
  if (typeof raw !== 'string') return fallback;
  const normalized = raw.trim().toLowerCase();
  if (normalized === 'all') return 'all';
  return isValidSchoolCode(normalized) ? normalized : fallback;
}
