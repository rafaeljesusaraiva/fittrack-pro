import express from 'express';
import { getDb } from '../db/index';
import { AuthRequest, requireAuth } from '../middleware/auth';

const router = express.Router();

router.get('/', requireAuth, (req: AuthRequest, res) => {
  try {
    const db = getDb();
    const profile = db.prepare('SELECT * FROM profile WHERE id = 1').get();
    res.json(profile);
  } catch (error) {
    console.error('Error fetching profile:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.put('/', requireAuth, express.json(), (req: AuthRequest, res) => {
  try {
    const db = getDb();
    const { name, weight_kg, height_cm, birth_date, sex, goal, activity_level, unit_system } = req.body;

    const updates: string[] = [];
    const values: any[] = [];

    if (name !== undefined) {
      updates.push('name = ?');
      values.push(name);
    }
    if (weight_kg !== undefined) {
      updates.push('weight_kg = ?');
      values.push(weight_kg);
    }
    if (height_cm !== undefined) {
      updates.push('height_cm = ?');
      values.push(height_cm);
    }
    if (birth_date !== undefined) {
      updates.push('birth_date = ?');
      values.push(birth_date);
    }
    if (sex !== undefined) {
      updates.push('sex = ?');
      values.push(sex);
    }
    if (goal !== undefined) {
      updates.push('goal = ?');
      values.push(goal);
    }
    if (activity_level !== undefined) {
      updates.push('activity_level = ?');
      values.push(activity_level);
    }
    if (unit_system !== undefined) {
      updates.push('unit_system = ?');
      values.push(unit_system);
    }

    if (updates.length === 0) {
      res.status(400).json({ error: 'No fields to update' });
      return;
    }

    updates.push("updated_at = datetime('now')");
    const query = `UPDATE profile SET ${updates.join(', ')} WHERE id = 1`;
    
    db.prepare(query).run(...values);
    
    const updated = db.prepare('SELECT * FROM profile WHERE id = 1').get();
    res.json(updated);
  } catch (error) {
    console.error('Error updating profile:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
