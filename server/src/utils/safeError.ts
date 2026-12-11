import type { Response } from 'express';

/**
 * Send safe 500 JSON responses without leaking internal DB/stack details in production.
 */
export function sendInternalError(res: Response, error: unknown, context: string): void {
  const errObj = error as Error & { statusCode?: number };
  const status = errObj?.statusCode === 503 ? 503 : 500;
  const rawMessage = errObj instanceof Error ? errObj.message : 'Internal server error';

  console.error(`[API Error:${context}]`, rawMessage);

  const clientMessage =
    process.env.NODE_ENV === 'production' && status === 500
      ? 'Hệ thống đang bận xử lý. Vui lòng thử lại sau ít giây.'
      : rawMessage;

  res.status(status).json({ success: false, message: clientMessage });
}
