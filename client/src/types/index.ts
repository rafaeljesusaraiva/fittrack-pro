export interface Profile {
  id: number
  name: string
  pin_hash?: string
  weight_kg?: number
  height_cm?: number
  birth_date?: string
  sex?: 'male' | 'female' | 'other'
  goal?: 'bulk' | 'cut' | 'maintain'
  activity_level?: string
  unit_system?: 'metric' | 'imperial'
  created_at?: string
  updated_at?: string
}

export interface Exercise {
  id: number
  name: string
  muscle_group: string
  secondary_muscles?: string
  equipment?: string
  type?: 'strength' | 'cardio' | 'mobility'
  is_custom?: number
  created_at?: string
}

export interface WorkoutSession {
  id: number
  template_id?: number
  name?: string
  started_at: string
  ended_at?: string
  notes?: string
  perceived_effort?: number
  created_at?: string
}

export interface SessionSet {
  id: number
  session_id: number
  exercise_id: number
  set_number: number
  reps?: number
  weight_kg?: number
  duration_seconds?: number
  rpe?: number
  is_warmup?: number
  logged_at?: string
}

export interface FoodLog {
  id: number
  food_item_id?: number
  meal_type?: string
  quantity_g: number
  calories: number
  protein?: number
  carbs?: number
  fat?: number
  ai_raw_response?: string
  photo_filename?: string
  logged_at?: string
}

export interface Medication {
  id: number
  name: string
  type?: 'supplement' | 'medication' | 'vitamin'
  dose_amount?: number
  dose_unit?: string
  color?: string
  notes?: string
  is_active?: number
  created_at?: string
}

export interface DashboardData {
  date: string
  calories: {
    logged: number
    goal: number
    unit: string
  }
  workout: {
    completed: boolean
    sessionsToday: number
  }
  supplements: {
    scheduled: number
    taken: number
  }
  recovery: {
    status: string
    percentage: number
  }
  aiInsight: {
    type: string
    content: string
  }
  profile: Profile
}

export interface AuthStatus {
  hasPin: boolean
  isAuthenticated: boolean
}