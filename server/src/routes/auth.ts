import { Router, type Request, type Response } from 'express';
import { signAdminToken, verifyAdminPassword, isAdminAuthEnforced } from '../middleware/auth.js';
import { createRateLimiter } from '../middleware/rateLimit.js';

export const authRouter = Router();

const loginRateLimit = createRateLimiter({
  keyPrefix: 'admin-login',
  windowSeconds: 15 * 60,
  maxRequests: 5,
  message: 'Quá nhiều lần đăng nhập sai. Vui lòng thử lại sau 15 phút.',
});

authRouter.post('/login', loginRateLimit, (req: Request, res: Response) => {
  const { username, password } = req.body as { username?: string; password?: string };

  if (!password || !verifyAdminPassword(String(password))) {
    res.status(401).json({
      success: false,
      message: 'Mật khẩu quản trị không chính xác.',
    });
    return;
  }

  const token = signAdminToken(username?.trim() || 'admin');
  res.json({
    success: true,
    data: {
      token,
      tokenType: 'Bearer',
      expiresIn: 12 * 60 * 60,
      authEnforced: isAdminAuthEnforced(),
    },
  });
});

authRouter.get('/status', (_req: Request, res: Response) => {
  res.json({
    success: true,
    data: {
      authEnforced: isAdminAuthEnforced(),
    },
  });
});
