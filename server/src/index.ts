import express from 'express';
import cors from 'cors';
import { initDatabase } from './db.js';
import { majorsRouter } from './routes/majors.js';
import { newsRouter } from './routes/news.js';
import { admissionsRouter } from './routes/admissions.js';
import { generalRouter } from './routes/general.js';

const app = express();
const PORT = process.env.PORT || 5000;

// Initialize Database & Seeds
initDatabase();

// Middlewares
app.use(cors());
app.use(express.json());

// API Routes
app.use('/api/majors', majorsRouter);
app.use('/api/news', newsRouter);
app.use('/api/admissions', admissionsRouter);
app.use('/api', generalRouter);

// Health check endpoint
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    system: 'UTECH Campus Portal API',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

app.listen(PORT, () => {
  console.log(`🚀 UTECH Backend Server is running on http://localhost:${PORT}`);
});
