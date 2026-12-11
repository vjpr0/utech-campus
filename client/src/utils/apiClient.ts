/**
 * Centralized API fetch utility with safe JSON parsing, error normalization,
 * Bearer token injection, AbortController support, and short-lived GET cache.
 */

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  related?: T[];
  message?: string;
  error?: string;
  [key: string]: unknown;
}

interface CacheEntry {
  expiresAt: number;
  payload: unknown;
}

export class ApiHttpError extends Error {
  readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = 'ApiHttpError';
    this.status = status;
  }
}

const CACHE_TTL_MS = 15_000;
const ADMIN_TOKEN_KEY = 'ctech_admin_token';
const getCache = new Map<string, CacheEntry>();

export function getAdminToken(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    return window.sessionStorage.getItem(ADMIN_TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setAdminToken(token: string): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(ADMIN_TOKEN_KEY, token);
  } catch {
    // ignore storage errors
  }
}

export function clearAdminToken(): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.removeItem(ADMIN_TOKEN_KEY);
  } catch {
    // ignore storage errors
  }
  clearApiCache();
}

export function clearApiCache(): void {
  getCache.clear();
}

export async function apiFetch<T = unknown>(
  url: string,
  opts: RequestInit & { skipCache?: boolean } = {}
): Promise<ApiResponse<T>> {
  const { skipCache = false, headers: customHeaders, ...restOpts } = opts;
  const method = (restOpts.method || 'GET').toUpperCase();
  const isGet = method === 'GET';
  const hasSearchQuery = url.includes('search=');

  if (isGet && !skipCache && !hasSearchQuery) {
    const cached = getCache.get(url);
    if (cached && cached.expiresAt > Date.now()) {
      return cached.payload as ApiResponse<T>;
    }
    if (cached) {
      getCache.delete(url);
    }
  } else if (!isGet) {
    clearApiCache();
  }

  const headers = new Headers(customHeaders);
  const token = getAdminToken();
  if (token && !headers.has('Authorization')) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  const res = await fetch(url, {
    ...restOpts,
    method,
    headers,
  });

  const contentType = res.headers.get('content-type') || '';
  const isJson = contentType.includes('application/json');

  if (!isJson) {
    if (res.status === 429) {
      throw new ApiHttpError(429, 'Hệ thống đang nhận quá nhiều yêu cầu, vui lòng thử lại sau ít giây.');
    }
    if (res.status === 401 || res.status === 403) {
      throw new ApiHttpError(res.status, 'Phiên làm việc hết hạn hoặc bạn không có quyền truy cập.');
    }
    if (res.status >= 500) {
      throw new ApiHttpError(res.status, 'Máy chủ đang tạm thời gián đoạn, vui lòng thử lại sau.');
    }
    throw new ApiHttpError(res.status, `Phản hồi không hợp lệ từ máy chủ (HTTP ${res.status}).`);
  }

  const payload = (await res.json()) as ApiResponse<T>;

  if (!res.ok) {
    if (res.status === 429) {
      throw new ApiHttpError(
        429,
        payload.message || 'Bạn thao tác quá nhanh, vui lòng thử lại sau ít giây.'
      );
    }
    if (res.status === 401 || res.status === 403) {
      throw new ApiHttpError(
        res.status,
        payload.message || 'Phiên đăng nhập không hợp lệ hoặc đã hết hạn.'
      );
    }
    throw new ApiHttpError(
      res.status,
      payload.message || payload.error || `Lỗi máy chủ (HTTP ${res.status}).`
    );
  }

  if (isGet && !skipCache && !hasSearchQuery && payload?.success) {
    getCache.set(url, {
      expiresAt: Date.now() + CACHE_TTL_MS,
      payload,
    });
  }

  return payload;
}

export async function downloadAdminFile(url: string, fallbackFilename: string): Promise<void> {
  const headers = new Headers();
  const token = getAdminToken();
  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  const res = await fetch(url, { method: 'GET', headers });
  if (!res.ok) {
    if (res.status === 401 || res.status === 403) {
      throw new ApiHttpError(res.status, 'Phiên đăng nhập đã hết hạn, vui lòng đăng nhập lại.');
    }
    if (res.status === 429) {
      throw new ApiHttpError(429, 'Đang xuất tệp Excel quá nhanh. Vui lòng đợi ít phút.');
    }
    let msg = `Không thể tải tệp (HTTP ${res.status}).`;
    try {
      const errJson = (await res.json()) as { message?: string };
      if (errJson?.message) msg = errJson.message;
    } catch {
      // ignore non-json error body
    }
    throw new ApiHttpError(res.status, msg);
  }

  const disposition = res.headers.get('content-disposition') || '';
  const filenameMatch = disposition.match(/filename="?([^"]+)"?/i);
  const filename = filenameMatch?.[1]?.trim() || fallbackFilename;

  const blob = await res.blob();
  const objectUrl = URL.createObjectURL(blob);
  try {
    const anchor = document.createElement('a');
    anchor.href = objectUrl;
    anchor.download = filename;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}
