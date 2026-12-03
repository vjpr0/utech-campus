import type { NextFunction, Request, Response } from 'express';
import { apiCache } from '../utils/cache.js';

interface MemoryBucket {
  count: number;
  resetAt: number;
}

const memoryBuckets = new Map<string, MemoryBucket>();

export interface RateLimitOptions {
  keyPrefix: string;
  windowSeconds: number;
  maxRequests: number;
  message?: string;
}

function getClientIp(req: Request): string {
  // Rely on Nginx-overwritten X-Real-IP ($remote_addr) or Express trust proxy (req.ip).
  // Never blindly read leftmost X-Forwarded-For which clients can spoof freely.
  const realIp = req.headers['x-real-ip'];
  if (typeof realIp === 'string' && realIp.trim().length > 0) {
    return realIp.trim();
  }
  return req.ip || req.socket.remoteAddress || 'unknown';
}

/**
 * Distributed rate limiter backed by Redis when connected, falling back to in-memory buckets.
 */
export function createRateLimiter(opts: RateLimitOptions) {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    const ip = getClientIp(req);
    const bucketKey = `rl:${opts.keyPrefix}:${ip}`;
    const redis = apiCache.getRedisClient();

    try {
      let count = 0;
      let ttl = opts.windowSeconds;

      if (redis) {
        count = await redis.incr(bucketKey);
        if (count === 1) {
          await redis.expire(bucketKey, opts.windowSeconds);
        } else {
          const rem = await redis.ttl(bucketKey);
          if (rem > 0) ttl = rem;
        }
      } else {
        const now = Date.now();
        const existing = memoryBuckets.get(bucketKey);
        if (!existing || now > existing.resetAt) {
          memoryBuckets.set(bucketKey, {
            count: 1,
            resetAt: now + opts.windowSeconds * 1000,
          });
          count = 1;
        } else {
          existing.count += 1;
          count = existing.count;
          ttl = Math.max(1, Math.ceil((existing.resetAt - now) / 1000));
        }

        // Prevent unbounded memory growth in fallback mode
        if (memoryBuckets.size > 5000) {
          const oldestKey = memoryBuckets.keys().next().value;
          if (oldestKey) memoryBuckets.delete(oldestKey);
        }
      }

      res.setHeader('X-RateLimit-Limit', String(opts.maxRequests));
      res.setHeader('X-RateLimit-Remaining', String(Math.max(0, opts.maxRequests - count)));

      if (count > opts.maxRequests) {
        res.setHeader('Retry-After', String(ttl));
        res.status(429).json({
          success: false,
          message:
            opts.message ||
            `Bạn thao tác quá nhanh. Vui lòng thử lại sau ${ttl} giây.`,
        });
        return;
      }

      next();
    } catch {
      // Fail open on rate limiter backend error
      next();
    }
  };
}
