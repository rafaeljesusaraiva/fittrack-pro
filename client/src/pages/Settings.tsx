import { useState, useEffect } from 'react'
import { Settings as SettingsIcon } from 'lucide-react'
import { api } from '../lib/api'
import type { Profile } from '../types'

export function Settings() {
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const [formData, setFormData] = useState<Partial<Profile>>({})

  useEffect(() => {
    fetchProfile()
  }, [])

  const fetchProfile = async () => {
    try {
      setLoading(true)
      const data = await api.getProfile() as Profile
      setFormData(data as Partial<Profile>)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load profile')
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'weight_kg' || name === 'height_cm' ? parseFloat(value) || undefined : value,
    }))
    setSuccess(false)
  }

  const handleSave = async () => {
    try {
      setSaving(true)
      setError(null)
      await api.updateProfile(formData)
      setSuccess(true)
      setTimeout(() => setSuccess(false), 3000)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save profile')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-surface-400">Loading...</div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-3 mb-6">
        <SettingsIcon size={32} className="text-brand-cyan" />
        <h1 className="text-3xl font-bold text-surface-50">Settings</h1>
      </div>

      {error && (
        <div className="bg-red-500/10 border border-brand-red text-brand-red p-4 rounded-lg">
          {error}
        </div>
      )}

      {success && (
        <div className="bg-green-500/10 border border-brand-green text-brand-green p-4 rounded-lg">
          Profile saved successfully
        </div>
      )}

      <div className="bg-surface-900 rounded-lg p-6 border border-surface-800 max-w-2xl">
        <h2 className="text-xl font-bold text-surface-50 mb-6">Profile Information</h2>

        <div className="space-y-4">
          <div>
            <label className="block text-surface-200 text-sm font-medium mb-2">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name || ''}
              onChange={handleInputChange}
              className="w-full px-4 py-2 bg-surface-800 border border-surface-700 rounded-lg text-surface-50 placeholder-surface-500 focus:outline-none focus:border-brand-cyan"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-surface-200 text-sm font-medium mb-2">Weight (kg)</label>
              <input
                type="number"
                name="weight_kg"
                value={formData.weight_kg || ''}
                onChange={handleInputChange}
                placeholder="70"
                className="w-full px-4 py-2 bg-surface-800 border border-surface-700 rounded-lg text-surface-50 placeholder-surface-500 focus:outline-none focus:border-brand-cyan"
              />
            </div>
            <div>
              <label className="block text-surface-200 text-sm font-medium mb-2">Height (cm)</label>
              <input
                type="number"
                name="height_cm"
                value={formData.height_cm || ''}
                onChange={handleInputChange}
                placeholder="180"
                className="w-full px-4 py-2 bg-surface-800 border border-surface-700 rounded-lg text-surface-50 placeholder-surface-500 focus:outline-none focus:border-brand-cyan"
              />
            </div>
          </div>

          <div>
            <label className="block text-surface-200 text-sm font-medium mb-2">Date of Birth</label>
            <input
              type="date"
              name="birth_date"
              value={formData.birth_date || ''}
              onChange={handleInputChange}
              className="w-full px-4 py-2 bg-surface-800 border border-surface-700 rounded-lg text-surface-50 focus:outline-none focus:border-brand-cyan"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-surface-200 text-sm font-medium mb-2">Sex</label>
              <select
                name="sex"
                value={formData.sex || ''}
                onChange={handleInputChange}
                className="w-full px-4 py-2 bg-surface-800 border border-surface-700 rounded-lg text-surface-50 focus:outline-none focus:border-brand-cyan"
              >
                <option value="">Select...</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label className="block text-surface-200 text-sm font-medium mb-2">Goal</label>
              <select
                name="goal"
                value={formData.goal || ''}
                onChange={handleInputChange}
                className="w-full px-4 py-2 bg-surface-800 border border-surface-700 rounded-lg text-surface-50 focus:outline-none focus:border-brand-cyan"
              >
                <option value="">Select...</option>
                <option value="bulk">Bulk</option>
                <option value="cut">Cut</option>
                <option value="maintain">Maintain</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-surface-200 text-sm font-medium mb-2">Units</label>
            <select
              name="unit_system"
              value={formData.unit_system || ''}
              onChange={handleInputChange}
              className="w-full px-4 py-2 bg-surface-800 border border-surface-700 rounded-lg text-surface-50 focus:outline-none focus:border-brand-cyan"
            >
              <option value="metric">Metric (kg, cm)</option>
              <option value="imperial">Imperial (lbs, in)</option>
            </select>
          </div>

          <button
            onClick={handleSave}
            disabled={saving}
            className="w-full mt-6 px-6 py-3 bg-brand-cyan hover:bg-cyan-400 disabled:bg-surface-700 text-surface-950 font-semibold rounded-lg transition-colors disabled:cursor-not-allowed"
          >
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </div>

      <div className="bg-surface-900 rounded-lg p-6 border border-surface-800 max-w-2xl">
        <h2 className="text-xl font-bold text-surface-50 mb-4">PIN Management</h2>
        <p className="text-surface-400 mb-4">To change your PIN, log out and set a new one</p>
        <button className="px-6 py-3 bg-brand-red hover:bg-red-600 text-white font-semibold rounded-lg transition-colors">
          Logout & Reset PIN
        </button>
      </div>
    </div>
  )
}