import express from 'express';
import { getDb } from '../db/index';
import { AuthRequest, requireAuth } from '../middleware/auth';

const router = express.Router();

router.get('/exercises', requireAuth, (req: AuthRequest, res) => {
  try {
    const db = getDb();
    const exercises = db.prepare('SELECT * FROM exercises ORDER BY muscle_group, name').all();
    res.json(exercises);
  } catch (error) {
    console.error('Error fetching exercises:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.get('/templates', requireAuth, (req: AuthRequest, res) => {
  try {
    res.json([]);
  } catch (error) {
    console.error('Error fetching templates:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/templates', requireAuth, express.json(), (req: AuthRequest, res) => {
  res.status(201).json({ message: 'Phase 1 stub' });
});

router.get('/sessions', requireAuth, (req: AuthRequest, res) => {
  try {
    res.json([]);
  } catch (error) {
    console.error('Error fetching sessions:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/sessions', requireAuth, express.json(), (req: AuthRequest, res) => {
  res.status(201).json({ message: 'Phase 1 stub' });
});

router.put('/sessions/:id', requireAuth, express.json(), (req: AuthRequest, res) => {
  res.json({ message: 'Phase 1 stub' });
});

router.post('/sessions/:id/sets', requireAuth, express.json(), (req: AuthRequest, res) => {
  res.status(201).json({ message: 'Phase 1 stub' });
});

router.delete('/sessions/:id/sets/:setId', requireAuth, (req: AuthRequest, res) => {
  res.json({ message: 'Phase 1 stub' });
});

export default router;
