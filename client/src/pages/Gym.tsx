import { Dumbbell } from 'lucide-react'

export function Gym() {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <Dumbbell size={64} className="text-surface-700 mb-4" />
      <h2 className="text-2xl font-bold text-surface-50 mb-2">No workouts yet</h2>
      <p className="text-surface-400 mb-6">Start logging your fitness journey</p>
      <button className="px-6 py-3 bg-brand-cyan text-surface-950 font-semibold rounded-lg hover:bg-cyan-400 transition-colors">
        Start Workout
      </button>
    </div>
  )
}