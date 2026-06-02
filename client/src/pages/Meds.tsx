import { Pill } from 'lucide-react'

export function Meds() {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <Pill size={64} className="text-surface-700 mb-4" />
      <h2 className="text-2xl font-bold text-surface-50 mb-2">No supplements configured</h2>
      <p className="text-surface-400 mb-6">Set up your daily supplements</p>
      <button className="px-6 py-3 bg-brand-green text-surface-950 font-semibold rounded-lg hover:bg-green-500 transition-colors">
        Add Supplement
      </button>
    </div>
  )
}