export const EXERCISE_SEED = [
  // Chest
  { name: 'Barbell Bench Press', muscle_group: 'chest', secondary_muscles: '["triceps","shoulders"]', equipment: 'barbell', type: 'strength' },
  { name: 'Dumbbell Bench Press', muscle_group: 'chest', secondary_muscles: '["triceps","shoulders"]', equipment: 'dumbbell', type: 'strength' },
  { name: 'Incline Barbell Bench Press', muscle_group: 'chest', secondary_muscles: '["shoulders"]', equipment: 'barbell', type: 'strength' },
  { name: 'Machine Chest Press', muscle_group: 'chest', secondary_muscles: '["triceps"]', equipment: 'machine', type: 'strength' },
  { name: 'Cable Flyes', muscle_group: 'chest', secondary_muscles: null, equipment: 'cable', type: 'strength' },
  { name: 'Dumbbell Flyes', muscle_group: 'chest', secondary_muscles: null, equipment: 'dumbbell', type: 'strength' },
  { name: 'Push-ups', muscle_group: 'chest', secondary_muscles: '["triceps","shoulders"]', equipment: 'bodyweight', type: 'strength' },
  { name: 'Decline Bench Press', muscle_group: 'chest', secondary_muscles: '["triceps"]', equipment: 'barbell', type: 'strength' },

  // Back
  { name: 'Barbell Deadlift', muscle_group: 'back', secondary_muscles: '["legs"]', equipment: 'barbell', type: 'strength' },
  { name: 'Barbell Rows', muscle_group: 'back', secondary_muscles: '["biceps"]', equipment: 'barbell', type: 'strength' },
  { name: 'Dumbbell Rows', muscle_group: 'back', secondary_muscles: '["biceps"]', equipment: 'dumbbell', type: 'strength' },
  { name: 'Pull-ups', muscle_group: 'back', secondary_muscles: '["biceps"]', equipment: 'bodyweight', type: 'strength' },
  { name: 'Lat Pulldown', muscle_group: 'back', secondary_muscles: '["biceps"]', equipment: 'machine', type: 'strength' },
  { name: 'Cable Rows', muscle_group: 'back', secondary_muscles: '["biceps"]', equipment: 'cable', type: 'strength' },
  { name: 'T-Bar Rows', muscle_group: 'back', secondary_muscles: '["biceps"]', equipment: 'barbell', type: 'strength' },
  { name: 'Chin-ups', muscle_group: 'back', secondary_muscles: '["biceps"]', equipment: 'bodyweight', type: 'strength' },
  { name: 'Assisted Pull-ups', muscle_group: 'back', secondary_muscles: '["biceps"]', equipment: 'machine', type: 'strength' },

  // Legs
  { name: 'Barbell Back Squat', muscle_group: 'legs', secondary_muscles: '["core"]', equipment: 'barbell', type: 'strength' },
  { name: 'Barbell Front Squat', muscle_group: 'legs', secondary_muscles: '["core"]', equipment: 'barbell', type: 'strength' },
  { name: 'Dumbbell Squats', muscle_group: 'legs', secondary_muscles: '["core"]', equipment: 'dumbbell', type: 'strength' },
  { name: 'Leg Press', muscle_group: 'legs', secondary_muscles: null, equipment: 'machine', type: 'strength' },
  { name: 'Leg Curl', muscle_group: 'legs', secondary_muscles: null, equipment: 'machine', type: 'strength' },
  { name: 'Leg Extension', muscle_group: 'legs', secondary_muscles: null, equipment: 'machine', type: 'strength' },
  { name: 'Romanian Deadlift', muscle_group: 'legs', secondary_muscles: '["back"]', equipment: 'barbell', type: 'strength' },
  { name: 'Lunges', muscle_group: 'legs', secondary_muscles: '["core"]', equipment: 'dumbbell', type: 'strength' },
  { name: 'Walking Lunges', muscle_group: 'legs', secondary_muscles: '["core"]', equipment: 'bodyweight', type: 'strength' },
  { name: 'Leg Raise', muscle_group: 'legs', secondary_muscles: '["core"]', equipment: 'bodyweight', type: 'strength' },
  { name: 'Bulgarian Split Squats', muscle_group: 'legs', secondary_muscles: '["core"]', equipment: 'dumbbell', type: 'strength' },
  { name: 'Hack Squat', muscle_group: 'legs', secondary_muscles: null, equipment: 'machine', type: 'strength' },

  // Shoulders
  { name: 'Barbell Military Press', muscle_group: 'shoulders', secondary_muscles: '["triceps"]', equipment: 'barbell', type: 'strength' },
  { name: 'Dumbbell Shoulder Press', muscle_group: 'shoulders', secondary_muscles: '["triceps"]', equipment: 'dumbbell', type: 'strength' },
  { name: 'Machine Military Press', muscle_group: 'shoulders', secondary_muscles: '["triceps"]', equipment: 'machine', type: 'strength' },
  { name: 'Lateral Raises', muscle_group: 'shoulders', secondary_muscles: null, equipment: 'dumbbell', type: 'strength' },
  { name: 'Cable Lateral Raises', muscle_group: 'shoulders', secondary_muscles: null, equipment: 'cable', type: 'strength' },
  { name: 'Reverse Pec Deck', muscle_group: 'shoulders', secondary_muscles: '["back"]', equipment: 'machine', type: 'strength' },
  { name: 'Face Pulls', muscle_group: 'shoulders', secondary_muscles: '["back"]', equipment: 'cable', type: 'strength' },
  { name: 'Arnold Press', muscle_group: 'shoulders', secondary_muscles: '["triceps"]', equipment: 'dumbbell', type: 'strength' },
  { name: 'Pike Push-ups', muscle_group: 'shoulders', secondary_muscles: '["triceps"]', equipment: 'bodyweight', type: 'strength' },

  // Biceps
  { name: 'Barbell Curls', muscle_group: 'biceps', secondary_muscles: null, equipment: 'barbell', type: 'strength' },
  { name: 'Dumbbell Curls', muscle_group: 'biceps', secondary_muscles: null, equipment: 'dumbbell', type: 'strength' },
  { name: 'Machine Curls', muscle_group: 'biceps', secondary_muscles: null, equipment: 'machine', type: 'strength' },
  { name: 'Cable Curls', muscle_group: 'biceps', secondary_muscles: null, equipment: 'cable', type: 'strength' },
  { name: 'Preacher Curls', muscle_group: 'biceps', secondary_muscles: null, equipment: 'barbell', type: 'strength' },
  { name: 'Concentration Curls', muscle_group: 'biceps', secondary_muscles: null, equipment: 'dumbbell', type: 'strength' },

  // Triceps
  { name: 'Rope Pushdown', muscle_group: 'triceps', secondary_muscles: null, equipment: 'cable', type: 'strength' },
  { name: 'V-Bar Pushdown', muscle_group: 'triceps', secondary_muscles: null, equipment: 'cable', type: 'strength' },
  { name: 'Skull Crushers', muscle_group: 'triceps', secondary_muscles: null, equipment: 'barbell', type: 'strength' },
  { name: 'Close-Grip Bench Press', muscle_group: 'triceps', secondary_museums: '["chest"]', equipment: 'barbell', type: 'strength' },
  { name: 'Dips', muscle_group: 'triceps', secondary_muscles: '["chest","shoulders"]', equipment: 'bodyweight', type: 'strength' },
  { name: 'Assisted Dips', muscle_group: 'triceps', secondary_muscles: '["chest","shoulders"]', equipment: 'machine', type: 'strength' },
  { name: 'Triceps Kickbacks', muscle_group: 'triceps', secondary_muscles: null, equipment: 'dumbbell', type: 'strength' },
  { name: 'Overhead Triceps Extension', muscle_group: 'triceps', secondary_muscles: null, equipment: 'dumbbell', type: 'strength' },

  // Core
  { name: 'Crunches', muscle_group: 'core', secondary_muscles: null, equipment: 'bodyweight', type: 'strength' },
  { name: 'Plank', muscle_group: 'core', secondary_muscles: null, equipment: 'bodyweight', type: 'strength' },
  { name: 'Ab Wheel Rollout', muscle_group: 'core', secondary_muscles: null, equipment: 'bodyweight', type: 'strength' },
  { name: 'Russian Twists', muscle_group: 'core', secondary_muscles: null, equipment: 'dumbbell', type: 'strength' },
  { name: 'Hanging Leg Raises', muscle_group: 'core', secondary_muscles: null, equipment: 'bodyweight', type: 'strength' },
  { name: 'Machine Abs', muscle_group: 'core', secondary_muscles: null, equipment: 'machine', type: 'strength' },
  { name: 'Cable Wood Chops', muscle_group: 'core', secondary_muscles: null, equipment: 'cable', type: 'strength' },

  // Cardio
  { name: 'Treadmill', muscle_group: 'cardio', secondary_muscles: null, equipment: 'machine', type: 'cardio' },
  { name: 'Rowing Machine', muscle_group: 'cardio', secondary_muscles: '["back","legs"]', equipment: 'machine', type: 'cardio' },
  { name: 'Elliptical', muscle_group: 'cardio', secondary_muscles: null, equipment: 'machine', type: 'cardio' },
  { name: 'Stair Climber', muscle_group: 'cardio', secondary_muscles: '["legs"]', equipment: 'machine', type: 'cardio' },
  { name: 'Bike', muscle_group: 'cardio', secondary_muscles: '["legs"]', equipment: 'machine', type: 'cardio' },
  { name: 'Jump Rope', muscle_group: 'cardio', secondary_muscles: null, equipment: 'bodyweight', type: 'cardio' },
  { name: 'Running', muscle_group: 'cardio', secondary_muscles: '["legs"]', equipment: 'bodyweight', type: 'cardio' },
  { name: 'Swimming', muscle_group: 'cardio', secondary_muscles: '["back","shoulders"]', equipment: 'bodyweight', type: 'cardio' },
];

export function seedExercises(db: any): void {
  const existingCount = db.prepare('SELECT COUNT(*) as count FROM exercises').get() as { count: number };
  
  if (existingCount.count === 0) {
    const stmt = db.prepare(`
      INSERT INTO exercises (name, muscle_group, secondary_muscles, equipment, type)
      VALUES (?, ?, ?, ?, ?)
    `);

    for (const exercise of EXERCISE_SEED) {
      stmt.run(
        exercise.name,
        exercise.muscle_group,
        exercise.secondary_muscles,
        exercise.equipment,
        exercise.type
      );
    }
  }
}
