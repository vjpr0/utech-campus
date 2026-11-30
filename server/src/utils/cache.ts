/**
 * Lightweight In-Memory Micro-Cache
 * Provides sub-millisecond responses for read-heavy, low-change endpoints.
 */

interface CacheEntry {
  data: any;
  expiresAt: number;
}

class MemoryCache {
  private cache = new Map<string, CacheEntry>();

  /**
   * Get cached data if not expired
   */
  get<T = any>(key: string): T | null {
    const entry = this.cache.get(key);
    if (!entry) return null;

    if (Date.now() > entry.expiresAt) {
      this.cache.delete(key);
      return null;
    }

    return entry.data as T;
  }

  /**
   * Set cached data with TTL (default: 60 seconds)
   */
  set(key: string, data: any, ttlSeconds: number = 60): void {
    this.cache.set(key, {
      data,
      expiresAt: Date.now() + ttlSeconds * 1000
    });
  }

  /**
   * Invalidate by prefix or exact key
   */
  invalidate(prefix?: string): void {
    if (!prefix) {
      this.cache.clear();
      return;
    }

    for (const key of this.cache.keys()) {
      if (key.startsWith(prefix)) {
        this.cache.delete(key);
      }
    }
  }

  /**
   * Get total entries currently in cache
   */
  size(): number {
    return this.cache.size;
  }
}

export const apiCache = new MemoryCache();
