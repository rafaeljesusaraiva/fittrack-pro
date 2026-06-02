import express from 'express';
import { getDb } from '../db/index';
import { requireAuth } from '../middleware/auth';
import { AuthRequest } from '../middleware/auth';

import { analyzeImage } from '../lib/ollama';

const router = express.Router();

router.get('/today', requireAuth, (req: AuthRequest, res) => {
  res.json({
    calories: { logged: 0, goal: 2400, target: 'surplus' },
    macros: { protein: 0, carbs: 0, fat: 0 },
  });
});

router.post('/logs', requireAuth, express.json(), (req: AuthRequest, res) => {
  try {
    const { name, calories, protein, carbs, fat } = req.body;
    const db = getDb();
    
    // 1. Create a generic "custom meal" entry in food_items so the foreign key works
    const itemInsert = db.prepare(`
      INSERT INTO food_items (name, calories_per_100g, protein_per_100g, carbs_per_100g, fat_per_100g)
      VALUES (?, ?, ?, ?, ?)
    `).run(name, calories, protein, carbs, fat);

    // 2. Log the actual meal in food_logs
    db.prepare(`
      INSERT INTO food_logs (food_item_id, quantity_g, calories, protein, carbs, fat)
      VALUES (?, 100, ?, ?, ?, ?)
    `).run(itemInsert.lastInsertRowid, calories, protein, carbs, fat);

    res.status(201).json({ success: true });
  } catch (error) {
    console.error('Error logging meal:', error);
    res.status(500).json({ error: 'Failed to log meal' });
  }
});

router.post('/logs', requireAuth, express.json(), (req: AuthRequest, res) => {
  res.status(201).json({ message: 'Phase 1 stub' });
});

router.delete('/logs/:id', requireAuth, (req: AuthRequest, res) => {
  res.json({ message: 'Phase 1 stub' });
});

router.post('/analyze', requireAuth, express.json({ limit: '10mb' }), async (req: AuthRequest, res) => {
  try {
    const { imageBase64, prompt } = req.body;
    
    if (!imageBase64) {
      res.status(400).json({ error: 'No image provided' });
      return;
    }

    // Ollama API expects raw base64 without the data URI prefix
    const base64Data = imageBase64.replace(/^data:image\/\w+;base64,/, '');

    const systemPrompt = prompt || `Analyze this food image. Estimate the macros and calories for the entire portion shown.
    Respond ONLY with a valid JSON object in this exact format:
    {"name": "Food Name", "calories": 500, "protein": 30, "carbs": 40, "fat": 20}
    Do not include any markdown formatting, backticks, or conversational text.`;

    // Send to your local LLaVA model
    const aiResponse = await analyzeImage('llava:7b', systemPrompt, base64Data);

    // Parse the JSON safely in case the AI hallucinates markdown backticks (e.g. ```json ... ```)
    let parsedData;
    try {
      const jsonMatch = aiResponse.match(/\{[\s\S]*\}/);
      const jsonString = jsonMatch ? jsonMatch[0] : aiResponse;
      parsedData = JSON.parse(jsonString);
    } catch (e) {
      console.error('Failed to parse LLaVA response:', aiResponse);
      res.status(500).json({ error: 'AI returned invalid format', raw: aiResponse });
      return;
    }

    res.json(parsedData);
  } catch (error) {
    console.error('Error analyzing image:', error);
    res.status(500).json({ error: 'Failed to analyze image' });
  }
});

export default router;
