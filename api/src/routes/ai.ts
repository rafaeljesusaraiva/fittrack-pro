import express from 'express';
import { requireAuth } from '../middleware/auth';
import { AuthRequest } from '../middleware/auth';

const router = express.Router();

router.get('/insight', requireAuth, (req: AuthRequest, res) => {
  res.json({
    type: 'daily_summary',
    content: 'Set up your profile to get personalized AI insights.',
    date: new Date().toISOString().split('T')[0],
  });
});

router.post('/chat', requireAuth, express.json(), (req: AuthRequest, res) => {
  res.json({
    message: 'Phase 1 stub - AI chat not yet implemented',
  });
});

router.get('/workout-suggestion', requireAuth, (req: AuthRequest, res) => {
  res.json({
    suggestion: 'Continue with your planned workout',
  });
});

router.get('/recovery', requireAuth, (req: AuthRequest, res) => {
  res.json({
    status: 'Fully recovered',
    muscleGroups: {},
  });
});

export default router;
