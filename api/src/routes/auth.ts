import express from 'express';
import bcrypt from 'bcrypt';
import { getDb } from '../db/index';
import { AuthRequest } from '../middleware/auth';

const router = express.Router();

router.get('/status', (req: AuthRequest, res) => {
  try {
    const db = getDb();
    const profile = db.prepare('SELECT pin_hash FROM profile WHERE id = 1').get() as { pin_hash: string | null } | undefined;
    
    const hasPin = !!profile?.pin_hash;
    const isAuthenticated = !!req.session?.authenticated;

    res.json({ hasPin, isAuthenticated });
  } catch (error) {
    console.error('Error checking auth status:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/setup', express.json(), async (req: AuthRequest, res) => {
  try {
    const { pin } = req.body;

    if (!pin || !/^\d{4}$/.test(pin)) {
      res.status(400).json({ error: 'PIN must be exactly 4 digits' });
      return;
    }

    const db = getDb();
    const profile = db.prepare('SELECT pin_hash FROM profile WHERE id = 1').get() as { pin_hash: string | null } | undefined;

    if (profile?.pin_hash) {
      res.status(400).json({ error: 'PIN already set' });
      return;
    }

    const hashedPin = await bcrypt.hash(pin, 10);
    db.prepare('UPDATE profile SET pin_hash = ? WHERE id = 1').run(hashedPin);

    req.session.authenticated = true;
    req.session.save((err) => {
      if (err) {
        console.error('Session save error:', err);
        return res.status(500).json({ error: 'Failed to create session' });
      }
      res.status(201).json({ success: true });
    });
  } catch (error) {
    console.error('Error setting up PIN:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/login', express.json(), async (req: AuthRequest, res) => {
  try {
    const { pin } = req.body;

    if (!pin || !/^\d{4}$/.test(pin)) {
      res.status(400).json({ error: 'Invalid PIN format' });
      return;
    }

    const db = getDb();
    const profile = db.prepare('SELECT pin_hash FROM profile WHERE id = 1').get() as { pin_hash: string | null } | undefined;

    if (!profile?.pin_hash) {
      res.status(400).json({ error: 'PIN not set' });
      return;
    }

    const isValid = await bcrypt.compare(pin, profile.pin_hash);

    if (!isValid) {
      res.status(401).json({ error: 'Invalid PIN' });
      return;
    }

    req.session.authenticated = true;
    req.session.save((err) => {
      if (err) {
        console.error('Session save error:', err);
        return res.status(500).json({ error: 'Failed to create session' });
      }
      res.json({ success: true });
    });
  } catch (error) {
    console.error('Error logging in:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/logout', (req: AuthRequest, res) => {
  req.session.destroy?.((err?: any) => {
    if (err) {
      console.error('Session destroy error:', err);
      res.status(500).json({ error: 'Failed to logout' });
    } else {
      res.clearCookie('connect.sid');
      res.json({ success: true });
    }
  });
});

export default router;
