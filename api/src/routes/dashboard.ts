import express from 'express';
import { getDb } from '../db/index';
import { requireAuth } from '../middleware/auth';
import { AuthRequest } from '../middleware/auth';

const router = express.Router();

router.get('/today', requireAuth, (req: AuthRequest, res) => {
  try {
    const db = getDb();
    const today = new Date().toISOString().split('T')[0];

    // Fetch today's data from all tables
    const caloriesData = db.prepare(`
      SELECT 
        COALESCE(SUM(calories), 0) as logged_calories
      FROM food_logs 
      WHERE DATE(logged_at) = ?
    `).get(today) as { logged_calories: number };

    const workoutData = db.prepare(`
      SELECT COUNT(*) as session_count
      FROM workout_sessions
      WHERE DATE(started_at) = ?
    `).get(today) as { session_count: number };

    const medsData = db.prepare(`
      SELECT 
        COUNT(DISTINCT medication_id) as total,
        SUM(CASE WHEN status = 'taken' THEN 1 ELSE 0 END) as taken
      FROM med_logs
      WHERE DATE(logged_at) = ?
    `).get(today) as { total: number; taken: number };

    const profile = db.prepare('SELECT weight_kg, height_cm, activity_level FROM profile WHERE id = 1').get() as any;
    
    res.json({
      date: today,
      calories: {
        logged: caloriesData.logged_calories,
        goal: 2400,
        unit: 'kcal',
      },
      workout: {
        completed: workoutData.session_count > 0,
        sessionsToday: workoutData.session_count,
      },
      supplements: {
        scheduled: medsData.total,
        taken: medsData.taken,
      },
      recovery: {
        status: 'Fully recovered',
        percentage: 100,
      },
      aiInsight: {
        type: 'daily_summary',
        content: 'Set up your profile to get personalized insights.',
      },
      profile: profile || { name: 'User' },
    });
  } catch (error) {
    console.error('Error fetching dashboard:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
