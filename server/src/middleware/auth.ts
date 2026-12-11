import crypto from 'node:crypto';
import type { NextFunction, Request, Response } from 'express';

const JWT_TTL_SECONDS = 12 * 60 * 60; // 12 hours
const DEFAULT_DEV_JWT_SECRET = 'ctech-dev-jwt-secret-change-in-production';
const DEFAULT_DEV_PASSWORD = 'ctech@2026';

function getJwtSecret(): string {
  return process.env.JWT_SECRET || DEFAULT_DEV_JWT_SECRET;
}

export function isAdminAuthEnforced(): boolean {
  return String(process.env.ADMIN_AUTH_ENFORCED || 'false').toLowerCase() === 'true';
}

/**
 * Guard against starting enforced Production with default dev secrets.
 */
export function assertProductionAuthConfig(): void {
  if (process.env.NODE_ENV !== 'production' || !isAdminAuthEnforced()) {
    return;
  }
  const secret = process.env.JWT_SECRET?.trim();
  const pass = process.env.ADMIN_PASSWORD?.trim();
  if (!secret || secret === DEFAULT_DEV_JWT_SECRET || secret.length < 24) {
    throw new Error(
      'SECURITY ERROR: Set a strong JWT_SECRET (>= 24 chars) when NODE_ENV=production and ADMIN_AUTH_ENFORCED=true.'
    );
  }
  if (!pass || pass === DEFAULT_DEV_PASSWORD) {
    throw new Error(
      'SECURITY ERROR: Change default ADMIN_PASSWORD when NODE_ENV=production and ADMIN_AUTH_ENFORCED=true.'
    );
  }
}

export function verifyAdminPassword(password: string): boolean {
  const expected = process.env.ADMIN_PASSWORD || DEFAULT_DEV_PASSWORD;
  const a = Buffer.from(password, 'utf8');
  const b = Buffer.from(expected, 'utf8');
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function signAdminToken(username = 'admin'): string {
  const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
  const now = Math.floor(Date.now() / 1000);
  const payload = Buffer.from(
    JSON.stringify({
      sub: username,
      role: 'admin',
      iat: now,
      exp: now + JWT_TTL_SECONDS,
    })
  ).toString('base64url');
  const signingInput = `${header}.${payload}`;
  const signature = crypto
    .createHmac('sha256', getJwtSecret())
    .update(signingInput)
    .digest('base64url');
  return `${signingInput}.${signature}`;
}

export function verifyAdminToken(token: string): { sub: string; role: string } | null {
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  const [header, payload, sig] = parts;
  try {
    const parsedHeader = JSON.parse(Buffer.from(header, 'base64url').toString('utf8')) as {
      alg?: string;
    };
    if (parsedHeader.alg !== 'HS256') return null;
  } catch {
    return null;
  }
  const signingInput = `${header}.${payload}`;
  const expectedSig = crypto
    .createHmac('sha256', getJwtSecret())
    .update(signingInput)
    .digest('base64url');

  const sigBuf = Buffer.from(sig, 'utf8');
  const expectedBuf = Buffer.from(expectedSig, 'utf8');
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return null;
  }

  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as {
      sub?: string;
      role?: string;
      exp?: number;
    };
    if (!decoded.exp || decoded.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }
    if (decoded.role !== 'admin') return null;
    return { sub: decoded.sub || 'admin', role: decoded.role };
  } catch {
    return null;
  }
}

export function requireAdminAuth(req: Request, res: Response, next: NextFunction): void {
  if (!isAdminAuthEnforced()) {
    next();
    return;
  }

  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({
      success: false,
      message: 'Yêu cầu xác thực quản trị viên (Bearer token).',
    });
    return;
  }

  const token = authHeader.slice('Bearer '.length).trim();
  const verified = verifyAdminToken(token);
  if (!verified) {
    res.status(401).json({
      success: false,
      message: 'Phiên đăng nhập không hợp lệ hoặc đã hết hạn.',
    });
    return;
  }

  next();
}
