import { useState, useEffect } from 'react'
import { Flame, Zap, Pill, Moon, Brain } from 'lucide-react'
import { api } from '../lib/api'
import type { DashboardData } from '../types'

export function Dashboard() {
  const [data, setData] = useState<DashboardData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchDashboard()
  }, [])

  const fetchDashboard = async () => {
    try {
      setLoading(true)
      const dashboardData = await api.getDashboardToday() as DashboardData
      setData(dashboardData)
      setError(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load dashboard')
      console.error('Dashboard error:', err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-surface-400">Loading...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <div className="text-brand-red mb-4">{error}</div>
        <button
          onClick={fetchDashboard}
          className="px-4 py-2 bg-brand-cyan text-surface-950 rounded-lg hover:bg-cyan-400 transition-colors"
        >
          Retry
        </button>
      </div>
    )
  }

  if (!data) return null

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-surface-50 mb-1">Today</h1>
        <p className="text-surface-400 text-sm">{data.date}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Calories Card */}
        <div className="bg-surface-900 rounded-lg p-6 border border-surface-800">
          <div className="flex items-center gap-3 mb-3">
            <Flame size={24} className="text-brand-amber" />
            <span className="text-surface-200 text-sm">Calories</span>
          </div>
          <div className="font-mono text-2xl font-bold text-surface-50">
            {data.calories.logged} / {data.calories.goal}
          </div>
          <p className="text-surface-400 text-xs mt-2">{data.calories.unit}</p>
        </div>

        {/* Workout Card */}
        <div className="bg-surface-900 rounded-lg p-6 border border-surface-800">
          <div className="flex items-center gap-3 mb-3">
            <Zap size={24} className="text-brand-cyan" />
            <span className="text-surface-200 text-sm">Workout</span>
          </div>
          <div className="font-mono text-2xl font-bold text-surface-50">
            {data.workout.completed ? 'Done' : 'Rest day'}
          </div>
          <p className="text-surface-400 text-xs mt-2">{data.workout.sessionsToday} session(s)</p>
        </div>

        {/* Supplements Card */}
        <div className="bg-surface-900 rounded-lg p-6 border border-surface-800">
          <div className="flex items-center gap-3 mb-3">
            <Pill size={24} className="text-brand-green" />
            <span className="text-surface-200 text-sm">Supplements</span>
          </div>
          <div className="font-mono text-2xl font-bold text-surface-50">
            {data.supplements.taken}/{data.supplements.scheduled}
          </div>
          <p className="text-surface-400 text-xs mt-2">taken today</p>
        </div>

        {/* Recovery Card */}
        <div className="bg-surface-900 rounded-lg p-6 border border-surface-800">
          <div className="flex items-center gap-3 mb-3">
            <Moon size={24} className="text-brand-purple" />
            <span className="text-surface-200 text-sm">Recovery</span>
          </div>
          <div className="font-mono text-2xl font-bold text-surface-50">
            {data.recovery.percentage}%
          </div>
          <p className="text-surface-400 text-xs mt-2">{data.recovery.status}</p>
        </div>
      </div>

      {/* AI Insight Card */}
      <div className="bg-surface-900 rounded-lg p-6 border border-surface-800">
        <div className="flex items-center gap-3 mb-4">
          <Brain size={24} className="text-brand-purple" />
          <span className="text-surface-200 font-semibold">AI Insight</span>
        </div>
        <p className="text-surface-200 leading-relaxed">{data.aiInsight.content}</p>
      </div>
    </div>
  )
}