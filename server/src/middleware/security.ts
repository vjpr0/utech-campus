import os from 'node:os';
import type { NextFunction, Request, Response } from 'express';

const WORKER_HOST = os.hostname();

/**
 * Attach basic HTTP security headers and worker identity headers for load-balancer observability.
 */
export function securityHeaders(_req: Request, res: Response, next: NextFunction): void {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  res.setHeader('X-XSS-Protection', '0');
  res.setHeader('X-Worker-PID', String(process.pid));
  res.setHeader('X-Worker-Host', WORKER_HOST);
  next();
}
