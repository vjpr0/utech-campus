/**
 * Centralized API fetch utility with safe JSON parsing, error normalization,
 * Bearer token injection, AbortController support, and short-lived GET cache.
 */

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
  [key: string]: any;
}

interface CacheEntry {
  expiresAt: number;
  payload: unknown;
}

const CACHE_TTL_MS = 15_000;
const ADMIN_TOKEN_KEY = 'ctech_admin_token';
const getCache = new Map<string, CacheEntry>();

export function clearApiCache(): void {
  getCache.clear();
}

export async function apiFetch<T = any>(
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
  if (typeof window !== 'undefined') {
    const token = window.sessionStorage.getItem(ADMIN_TOKEN_KEY);
    if (token && !headers.has('Authorization')) {
      headers.set('Authorization', `Bearer ${token}`);
    }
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
      throw new Error('Hệ thống đang nhận quá nhiều yêu cầu, vui lòng thử lại sau ít giây.');
    }
    if (res.status === 401 || res.status === 403) {
      throw new Error('Phiên làm việc hết hạn hoặc bạn không có quyền truy cập.');
    }
    if (res.status >= 500) {
      throw new Error('Máy chủ đang tạm thời gián đoạn, vui lòng thử lại sau.');
    }
    throw new Error(`Phản hồi không hợp lệ từ máy chủ (HTTP ${res.status}).`);
  }

  const payload = (await res.json()) as ApiResponse<T>;

  if (!res.ok) {
    if (res.status === 429) {
      throw new Error(payload.message || 'Bạn thao tác quá nhanh, vui lòng thử lại sau ít giây.');
    }
    if (res.status === 401 || res.status === 403) {
      throw new Error(payload.message || 'Phiên đăng nhập không hợp lệ hoặc đã hết hạn.');
    }
    throw new Error(payload.message || payload.error || `Lỗi máy chủ (HTTP ${res.status}).`);
  }

  if (isGet && !skipCache && !hasSearchQuery && payload?.success) {
    getCache.set(url, {
      expiresAt: Date.now() + CACHE_TTL_MS,
      payload,
    });
  }

  return payload;
}
