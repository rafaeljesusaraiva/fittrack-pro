import 'dotenv/config';
import express, { Request, Response, NextFunction } from 'express';
import session from 'express-session';
import cors from 'cors';
import { initDB, closeDB } from './db/index';
import authRouter from './routes/auth';
import profileRouter from './routes/profile';
import workoutsRouter from './routes/workouts';
import nutritionRouter from './routes/nutrition';
import medsRouter from './routes/meds';
import aiRouter from './routes/ai';
import dashboardRouter from './routes/dashboard';

const app = express();
const PORT = process.env.PORT || 3001;

app.set('trust proxy', true);

// Initialize database
console.log('Initializing database...');
initDB();

// Middleware
app.use(cors({
  origin: process.env.NODE_ENV === 'production' ? false : true,
  credentials: true,
}));

app.use(session({
  secret: process.env.SESSION_SECRET || 'dev-secret-change-in-production',
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    // Temporarily set to false until Zoraxy is passing the correct headers
    secure: false, 
    maxAge: 7 * 24 * 60 * 60 * 1000,
    sameSite: 'lax',
  },
}));

// Health check (no auth required - used by Docker)
app.get('/health', (req: Request, res: Response) => {
  res.status(200).json({ ok: true, ts: Date.now() });
});

// API Status (for client testing)
app.get('/api/status', (req: Request, res: Response) => {
  res.json({ status: 'FitTrack Pro API is alive!' });
});

// Auth routes (no auth required for /status, /setup, /login)
app.use('/api/auth', authRouter);

// Protected routes
app.use('/api/profile', profileRouter);
app.use('/api/workouts', workoutsRouter);
app.use('/api/nutrition', nutritionRouter);
app.use('/api/meds', medsRouter);
app.use('/api/ai', aiRouter);
app.use('/api/dashboard', dashboardRouter);

// Error handler
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// Start server
app.listen(PORT, () => {
  console.log(`✓ API running on http://localhost:${PORT}`);
  console.log(`  Health check: GET http://localhost:${PORT}/health`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully...');
  closeDB();
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('SIGINT received, shutting down gracefully...');
  closeDB();
  process.exit(0);
});