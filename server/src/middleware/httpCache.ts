import crypto from 'node:crypto';
import type { Request, Response } from 'express';
import type { SerializedPayload } from '../utils/cache.js';

export interface HttpCacheOptions {
  maxAge?: number;
  swr?: number;
  isPrivateNoCache?: boolean;
}

/**
 * Send pre-serialized JSON response using cached body string + precomputed ETag (zero stringify/hash overhead).
 */
export function sendPreSerializedJson(
  req: Request,
  res: Response,
  payload: SerializedPayload,
  opts: HttpCacheOptions = {}
): Response {
  if (opts.isPrivateNoCache) {
    res.setHeader('Cache-Control', 'private, no-cache');
  } else {
    const maxAge = opts.maxAge ?? 15;
    const swr = opts.swr ?? 60;
    res.setHeader('Cache-Control', `public, max-age=${maxAge}, stale-while-revalidate=${swr}`);
  }

  res.setHeader('ETag', payload.etag);

  const ifNoneMatch = req.headers['if-none-match'];
  if (ifNoneMatch && ifNoneMatch === payload.etag) {
    return res.status(304).end();
  }

  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  return res.status(200).send(payload.bodyStr);
}

/**
 * Fallback helper to serialize and send JSON with Weak ETag support.
 */
export function sendCachedJson(
  req: Request,
  res: Response,
  payload: unknown,
  opts: HttpCacheOptions = {}
): Response {
  const bodyStr = JSON.stringify(payload);
  const hash = crypto.createHash('sha1').update(bodyStr).digest('base64url').slice(0, 16);
  return sendPreSerializedJson(req, res, { bodyStr, etag: `W/"${hash}"` }, opts);
}
