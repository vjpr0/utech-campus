import { createRequire } from 'node:module';
import crypto from 'node:crypto';
import type { Redis as RedisClient } from 'ioredis';

const require = createRequire(import.meta.url);

interface LruEntry<T> {
  value: T;
  expiresAt: number;
  bytes: number;
}

export interface SerializedPayload {
  bodyStr: string;
  etag: string;
}

export interface CacheGetOptions {
  l1TtlSec?: number;
  l2TtlSec?: number;
}

export interface CacheMetrics {
  l1Hits: number;
  l1Misses: number;
  l2Hits: number;
  l2Misses: number;
  dbQueries: number;
  coalescedCount: number;
  invalidations: number;
  hitRate: number;
  lruEntries: number;
  lruBytes: number;
  maxLruEntries: number;
  maxLruBytes: number;
  redisEnabled: boolean;
  redisConnected: boolean;
}

const INVALIDATE_CHANNEL = 'ctech:cache:invalidate';
const WORKER_ID = `${process.pid}-${crypto.randomBytes(3).toString('hex')}`;

class TieredCacheManager {
  private readonly l1 = new Map<string, LruEntry<unknown>>();
  private lruBytes = 0;
  private readonly maxLruEntries = 500;
  private readonly maxLruBytes = 32 * 1024 * 1024; // 32 MB L1 ceiling

  private readonly inFlight = new Map<string, Promise<unknown>>();
  private readonly localVersions = new Map<string, number>();

  private redis: RedisClient | null = null;
  private redisSub: RedisClient | null = null;
  private redisConnected = false;

  private l1Hits = 0;
  private l1Misses = 0;
  private l2Hits = 0;
  private l2Misses = 0;
  private dbQueries = 0;
  private coalescedCount = 0;
  private invalidations = 0;

  async initRedis(redisUrl?: string): Promise<void> {
    if (!redisUrl || this.redis) return;

    try {
      const RedisCtor = require('ioredis') as new (
        url: string,
        opts?: Record<string, unknown>
      ) => RedisClient;

      const commonOpts = {
        maxRetriesPerRequest: 2,
        enableReadyCheck: true,
        lazyConnect: true,
        retryStrategy: (times: number) => Math.min(times * 200, 3000),
      };

      const client = new RedisCtor(redisUrl, commonOpts);
      const sub = new RedisCtor(redisUrl, commonOpts);

      client.on('ready', () => {
        this.redisConnected = true;
      });
      client.on('close', () => {
        this.redisConnected = false;
      });
      client.on('error', (err: Error) => {
        this.redisConnected = false;
        console.warn('[Cache] Redis client error (falling back to L1):', err.message);
      });
      sub.on('error', (err: Error) => {
        console.warn('[Cache] Redis subscriber error:', err.message);
      });

      await client.connect();
      await sub.connect();
      await sub.subscribe(INVALIDATE_CHANNEL);

      sub.on('message', (channel: string, rawMsg: string) => {
        if (channel !== INVALIDATE_CHANNEL) return;
        try {
          const msg = JSON.parse(rawMsg) as {
            sender?: string;
            prefix?: string;
            namespace?: string;
            version?: number;
          };
          if (msg.sender === WORKER_ID) return;
          if (msg.namespace && typeof msg.version === 'number') {
            this.localVersions.set(msg.namespace, msg.version);
          }
          if (msg.prefix) {
            this.deleteL1ByPrefix(msg.prefix);
          }
        } catch {
          // Ignore malformed pubsub payload
        }
      });

      this.redis = client;
      this.redisSub = sub;
      this.redisConnected = true;
      console.log('⚡ Tiered Cache ready: L1 LRU (32MB) + L2 Redis 7 + O(1) Versioning');
    } catch (err) {
      console.warn(
        '[Cache] Failed to connect Redis, continuing with L1 LRU only:',
        err instanceof Error ? err.message : String(err)
      );
      this.redis = null;
      this.redisSub = null;
      this.redisConnected = false;
    }
  }

  getRedisClient(): RedisClient | null {
    return this.redisConnected ? this.redis : null;
  }

  /**
   * O(1) namespace version counter for instant cache busting without Redis SCAN.
   */
  async getVersion(namespace: string): Promise<number> {
    if (this.redis && this.redisConnected) {
      try {
        const val = await this.redis.get(`ver:${namespace}`);
        const ver = val ? parseInt(val, 10) || 1 : 1;
        this.localVersions.set(namespace, ver);
        return ver;
      } catch {
        // Fallback to local version
      }
    }
    return this.localVersions.get(namespace) ?? 1;
  }

  async bumpVersion(namespace: string): Promise<number> {
    this.invalidations++;
    let nextVer = (this.localVersions.get(namespace) ?? 1) + 1;

    if (this.redis && this.redisConnected) {
      try {
        nextVer = await this.redis.incr(`ver:${namespace}`);
        await this.redis.publish(
          INVALIDATE_CHANNEL,
          JSON.stringify({ sender: WORKER_ID, namespace, version: nextVer })
        );
      } catch {
        // Ignore transient Redis error
      }
    }

    this.localVersions.set(namespace, nextVer);
    return nextVer;
  }

  private getL1<T>(key: string): T | null {
    const entry = this.l1.get(key);
    if (!entry) return null;

    if (Date.now() > entry.expiresAt) {
      this.l1.delete(key);
      this.lruBytes = Math.max(0, this.lruBytes - entry.bytes);
      return null;
    }

    // Touch entry for LRU hotness promotion
    this.l1.delete(key);
    this.l1.set(key, entry);
    return entry.value as T;
  }

  private setL1<T>(key: string, value: T, ttlSeconds: number, knownBytes?: number): void {
    const bytes =
      knownBytes ??
      (() => {
        const serialized = JSON.stringify(value);
        return serialized ? Buffer.byteLength(serialized, 'utf8') : 64;
      })();

    if (bytes > this.maxLruBytes / 4) return;

    const existing = this.l1.get(key);
    if (existing) {
      this.l1.delete(key);
      this.lruBytes = Math.max(0, this.lruBytes - existing.bytes);
    }

    while (
      this.l1.size >= this.maxLruEntries ||
      this.lruBytes + bytes > this.maxLruBytes
    ) {
      const oldestKey = this.l1.keys().next().value;
      if (!oldestKey) break;
      const oldest = this.l1.get(oldestKey);
      this.l1.delete(oldestKey);
      if (oldest) {
        this.lruBytes = Math.max(0, this.lruBytes - oldest.bytes);
      }
    }

    this.l1.set(key, {
      value,
      expiresAt: Date.now() + ttlSeconds * 1000,
      bytes,
    });
    this.lruBytes += bytes;
  }

  private deleteL1ByPrefix(prefix?: string): void {
    if (!prefix) {
      this.l1.clear();
      this.lruBytes = 0;
      return;
    }
    for (const [k, entry] of this.l1.entries()) {
      if (k.startsWith(prefix)) {
        this.l1.delete(k);
        this.lruBytes = Math.max(0, this.lruBytes - entry.bytes);
      }
    }
  }

  get<T = unknown>(key: string): T | null {
    const val = this.getL1<T>(key);
    if (val !== null) {
      this.l1Hits++;
      return val;
    }
    this.l1Misses++;
    return null;
  }

  set(key: string, data: unknown, ttlSeconds = 60): void {
    this.setL1(key, data, ttlSeconds);
  }

  async getOrSet<T>(
    key: string,
    fetcher: () => Promise<T>,
    opts: CacheGetOptions = {}
  ): Promise<{ data: T; cacheTier: 'L1' | 'L2' | 'DB' }> {
    const l1TtlSec = opts.l1TtlSec ?? 15;
    const l2TtlSec = opts.l2TtlSec ?? 300;

    if (l1TtlSec > 0) {
      const l1Val = this.getL1<T>(key);
      if (l1Val !== null) {
        this.l1Hits++;
        return { data: l1Val, cacheTier: 'L1' };
      }
      this.l1Misses++;
    }

    const inflightKey = `obj:${key}`;
    const pending = this.inFlight.get(inflightKey) as
      | Promise<{ data: T; cacheTier: 'L1' | 'L2' | 'DB' }>
      | undefined;
    if (pending) {
      this.coalescedCount++;
      return pending;
    }

    const work = (async (): Promise<{ data: T; cacheTier: 'L1' | 'L2' | 'DB' }> => {
      if (this.redis && this.redisConnected && l2TtlSec > 0) {
        try {
          const raw = await this.redis.get(key);
          if (raw) {
            const parsed = JSON.parse(raw) as T;
            this.l2Hits++;
            if (l1TtlSec > 0) {
              this.setL1(key, parsed, l1TtlSec, Buffer.byteLength(raw, 'utf8'));
            }
            return { data: parsed, cacheTier: 'L2' };
          }
          this.l2Misses++;
        } catch {
          this.l2Misses++;
        }
      }

      this.dbQueries++;
      const fresh = await fetcher();
      const serialized = JSON.stringify(fresh);

      if (l1TtlSec > 0) {
        this.setL1(key, fresh, l1TtlSec, Buffer.byteLength(serialized, 'utf8'));
      }
      if (this.redis && this.redisConnected && l2TtlSec > 0) {
        this.redis.set(key, serialized, 'EX', l2TtlSec).catch(() => {});
      }

      return { data: fresh, cacheTier: 'DB' };
    })();

    this.inFlight.set(inflightKey, work);
    try {
      return await work;
    } finally {
      this.inFlight.delete(inflightKey);
    }
  }

  /**
   * Pre-serialized cache lookup: serializes JSON and hashes Weak ETag once on DB fill,
   * eliminating redundant JSON.stringify + SHA-1 CPU overhead on L1/L2 cache hits.
   */
  async getOrSetSerialized<T>(
    key: string,
    fetcher: () => Promise<T>,
    opts: CacheGetOptions = {}
  ): Promise<{ payload: SerializedPayload; cacheTier: 'L1' | 'L2' | 'DB' }> {
    const l1TtlSec = opts.l1TtlSec ?? 15;
    const l2TtlSec = opts.l2TtlSec ?? 300;
    const serKey = `ser:${key}`;

    if (l1TtlSec > 0) {
      const l1Val = this.getL1<SerializedPayload>(serKey);
      if (l1Val !== null) {
        this.l1Hits++;
        return { payload: l1Val, cacheTier: 'L1' };
      }
      this.l1Misses++;
    }

    const pending = this.inFlight.get(serKey) as
      | Promise<{ payload: SerializedPayload; cacheTier: 'L1' | 'L2' | 'DB' }>
      | undefined;
    if (pending) {
      this.coalescedCount++;
      return pending;
    }

    const work = (async (): Promise<{
      payload: SerializedPayload;
      cacheTier: 'L1' | 'L2' | 'DB';
    }> => {
      if (this.redis && this.redisConnected && l2TtlSec > 0) {
        try {
          const raw = await this.redis.get(serKey);
          if (raw) {
            const parsed = JSON.parse(raw) as SerializedPayload;
            this.l2Hits++;
            if (l1TtlSec > 0) {
              this.setL1(serKey, parsed, l1TtlSec, Buffer.byteLength(parsed.bodyStr, 'utf8'));
            }
            return { payload: parsed, cacheTier: 'L2' };
          }
          this.l2Misses++;
        } catch {
          this.l2Misses++;
        }
      }

      this.dbQueries++;
      const fresh = await fetcher();
      const bodyStr = JSON.stringify(fresh);
      const hash = crypto.createHash('sha1').update(bodyStr).digest('base64url').slice(0, 16);
      const payload: SerializedPayload = {
        bodyStr,
        etag: `W/"${hash}"`,
      };

      if (l1TtlSec > 0) {
        this.setL1(serKey, payload, l1TtlSec, Buffer.byteLength(bodyStr, 'utf8'));
      }
      if (this.redis && this.redisConnected && l2TtlSec > 0) {
        this.redis.set(serKey, JSON.stringify(payload), 'EX', l2TtlSec).catch(() => {});
      }

      return { payload, cacheTier: 'DB' };
    })();

    this.inFlight.set(serKey, work);
    try {
      return await work;
    } finally {
      this.inFlight.delete(serKey);
    }
  }

  async invalidate(prefix?: string): Promise<void> {
    if (prefix) {
      await this.bumpVersion(prefix);
      this.deleteL1ByPrefix(prefix);
      this.deleteL1ByPrefix(`ser:${prefix}`);
      return;
    }

    this.invalidations++;
    this.deleteL1ByPrefix();
    if (this.redis && this.redisConnected) {
      try {
        await this.redis.publish(
          INVALIDATE_CHANNEL,
          JSON.stringify({ sender: WORKER_ID, prefix: '' })
        );
      } catch {
        // ignore
      }
    }
  }

  size(): number {
    return this.l1.size;
  }

  getMetrics(): CacheMetrics {
    const totalLookups = this.l1Hits + this.l1Misses;
    const totalHits = this.l1Hits + this.l2Hits;
    const hitRate =
      totalLookups > 0 ? Math.round((totalHits / totalLookups) * 10000) / 100 : 100;
    return {
      l1Hits: this.l1Hits,
      l1Misses: this.l1Misses,
      l2Hits: this.l2Hits,
      l2Misses: this.l2Misses,
      dbQueries: this.dbQueries,
      coalescedCount: this.coalescedCount,
      invalidations: this.invalidations,
      hitRate,
      lruEntries: this.l1.size,
      lruBytes: this.lruBytes,
      maxLruEntries: this.maxLruEntries,
      maxLruBytes: this.maxLruBytes,
      redisEnabled: Boolean(this.redis),
      redisConnected: this.redisConnected,
    };
  }

  async close(): Promise<void> {
    try {
      await this.redisSub?.quit();
    } catch {
      // ignore
    }
    try {
      await this.redis?.quit();
    } catch {
      // ignore
    }
    this.redisSub = null;
    this.redis = null;
    this.redisConnected = false;
  }
}

export const apiCache = new TieredCacheManager();
