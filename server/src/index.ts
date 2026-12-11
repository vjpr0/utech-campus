import os from 'node:os';
import express from 'express';
import cors from 'cors';
import { dbAdapter, initDatabase } from './db.js';
import { VALID_SCHOOLS } from './schools.js';
import { apiCache } from './utils/cache.js';
import { securityHeaders } from './middleware/security.js';
import { requireAdminAuth, isAdminAuthEnforced, assertProductionAuthConfig } from './middleware/auth.js';
import { majorsRouter } from './routes/majors.js';
import { newsRouter } from './routes/news.js';
import { admissionsRouter } from './routes/admissions.js';
import { generalRouter } from './routes/general.js';
import { authRouter } from './routes/auth.js';
import { analyticsRouter } from './routes/analytics.js';

const app = express();
const PORT = parseInt(process.env.PORT || '5000', 10);

app.disable('x-powered-by');
app.set('trust proxy', 1);

// Middlewares
const allowedOrigins = (process.env.CORS_ORIGIN || '')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);
app.use(
  cors(
    allowedOrigins.length > 0
      ? { origin: allowedOrigins, methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'] }
      : undefined
  )
);
app.use(securityHeaders);
app.use(express.json({ limit: '64kb' }));

// API Routes
app.use('/api/auth', authRouter);
app.use('/api/majors', majorsRouter);
app.use('/api/news', newsRouter);
app.use('/api/admissions', admissionsRouter);
app.use('/api/analytics', analyticsRouter);
app.use('/api', generalRouter);

// Admin Metrics & Cache Observability
app.get('/api/admin/metrics', requireAdminAuth, (_req, res) => {
  res.setHeader('Cache-Control', 'private, no-store');
  res.json({
    success: true,
    data: {
      workerHost: os.hostname(),
      workerPid: process.pid,
      uptimeSec: Math.round(process.uptime()),
      authEnforced: isAdminAuthEnforced(),
      cache: apiCache.getMetrics(),
      database: dbAdapter.getPoolStats(),
    },
  });
});

// Health check endpoint
app.get('/api/health', (_req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const cacheStats = apiCache.getMetrics();
  res.json({
    status: 'ok',
    system: 'CTECH / UTECH / THPT Ha Noi Campus Portal API',
    version: '2.1.0',
    schools: VALID_SCHOOLS,
    dbMode: dbAdapter.mode,
    redisConnected: cacheStats.redisConnected,
    workerHost: os.hostname(),
    workerPid: process.pid,
    uptimeSec: Math.round(process.uptime()),
    timestamp: new Date().toISOString(),
  });
});

async function bootstrap() {
  assertProductionAuthConfig();
  await apiCache.initRedis(process.env.REDIS_URL?.trim());
  await initDatabase();

  const server = app.listen(PORT, () => {
    console.log(
      `🚀 Backend API Worker (PID ${process.pid}) running on http://localhost:${PORT} [db=${dbAdapter.mode}]`
    );
  });

  const shutdown = async (signal: string) => {
    console.log(`🛑 Received ${signal}, shutting down gracefully...`);
    server.close(async () => {
      await apiCache.close();
      await dbAdapter.close();
      process.exit(0);
    });
    setTimeout(() => process.exit(1), 5000).unref();
  };

  process.on('SIGTERM', () => void shutdown('SIGTERM'));
  process.on('SIGINT', () => void shutdown('SIGINT'));
}

bootstrap().catch((err) => {
  console.error('❌ Fatal backend startup error:', err);
  process.exit(1);
});
