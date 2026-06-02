import express from 'express';
import { requireAuth } from '../middleware/auth';
import { AuthRequest } from '../middleware/auth';

const router = express.Router();

router.get('/', requireAuth, (req: AuthRequest, res) => {
  res.json([]);
});

router.post('/', requireAuth, express.json(), (req: AuthRequest, res) => {
  res.status(201).json({ message: 'Phase 1 stub' });
});

router.put('/:id', requireAuth, express.json(), (req: AuthRequest, res) => {
  res.json({ message: 'Phase 1 stub' });
});

router.delete('/:id', requireAuth, (req: AuthRequest, res) => {
  res.json({ message: 'Phase 1 stub' });
});

router.get('/today', requireAuth, (req: AuthRequest, res) => {
  res.json({
    medications: [],
    compliance: 0,
  });
});

router.post('/logs', requireAuth, express.json(), (req: AuthRequest, res) => {
  res.status(201).json({ message: 'Phase 1 stub' });
});

router.get('/compliance', requireAuth, (req: AuthRequest, res) => {
  res.json({
    last7days: 0,
    last30days: 0,
  });
});

export default router;
