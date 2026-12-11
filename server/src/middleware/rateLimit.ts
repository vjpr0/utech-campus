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
 * Check and increment an arbitrary rate-limit bucket (Redis with in-memory fallback).
 * Fails open if Redis errors so real users are never blocked by cache blips.
 */
export async function checkRateLimitBucket(opts: {
  key: string;
  windowSeconds: number;
  maxRequests: number;
}): Promise<{ allowed: boolean; count: number; retryAfter: number }> {
  const redis = apiCache.getRedisClient();
  let count = 0;
  let ttl = opts.windowSeconds;

  try {
    if (redis) {
      count = await redis.incr(opts.key);
      if (count === 1) {
        await redis.expire(opts.key, opts.windowSeconds);
      } else {
        const rem = await redis.ttl(opts.key);
        if (rem > 0) ttl = rem;
      }
    } else {
      const now = Date.now();
      const existing = memoryBuckets.get(opts.key);
      if (!existing || now > existing.resetAt) {
        memoryBuckets.set(opts.key, {
          count: 1,
          resetAt: now + opts.windowSeconds * 1000,
        });
        count = 1;
      } else {
        existing.count += 1;
        count = existing.count;
        ttl = Math.max(1, Math.ceil((existing.resetAt - now) / 1000));
      }

      if (memoryBuckets.size > 5000) {
        const oldestKey = memoryBuckets.keys().next().value;
        if (oldestKey) memoryBuckets.delete(oldestKey);
      }
    }

    return {
      allowed: count <= opts.maxRequests,
      count,
      retryAfter: ttl,
    };
  } catch {
    return { allowed: true, count: 0, retryAfter: opts.windowSeconds };
  }
}

/**
 * Distributed rate limiter backed by Redis when connected, falling back to in-memory buckets.
 */
export function createRateLimiter(opts: RateLimitOptions) {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    const ip = getClientIp(req);
    const result = await checkRateLimitBucket({
      key: `rl:${opts.keyPrefix}:${ip}`,
      windowSeconds: opts.windowSeconds,
      maxRequests: opts.maxRequests,
    });

    res.setHeader('X-RateLimit-Limit', String(opts.maxRequests));
    res.setHeader('X-RateLimit-Remaining', String(Math.max(0, opts.maxRequests - result.count)));

    if (!result.allowed) {
      res.setHeader('Retry-After', String(result.retryAfter));
      res.status(429).json({
        success: false,
        message:
          opts.message ||
          `Bạn thao tác quá nhanh. Vui lòng thử lại sau ${result.retryAfter} giây.`,
      });
      return;
    }

    next();
  };
}
