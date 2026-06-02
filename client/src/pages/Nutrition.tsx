import { useState, useRef } from 'react'
import { Utensils, Camera, Loader2 } from 'lucide-react'
import { api } from '../lib/api'

// Helper to convert image files to Base64
const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.readAsDataURL(file)
    reader.onload = () => resolve(reader.result as string)
    reader.onerror = error => reject(error)
  })
}

export function Nutrition() {
  const [isLogging, setIsLogging] = useState(false)
  const [loading, setLoading] = useState(false)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [error, setError] = useState<string | null>(null)
  
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [mealData, setMealData] = useState({
    name: '',
    calories: '',
    protein: '',
    carbs: '',
    fat: ''
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setMealData({ ...mealData, [e.target.name]: e.target.value })
  }

  // --- AI Image Upload Handler ---
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    try {
      setIsAnalyzing(true)
      setError(null)
      
      const base64 = await fileToBase64(file)
      const aiData = await api.analyzeFoodPhoto(base64) as any

      // Populate form with AI estimates
      setMealData({
        name: aiData.name || '',
        calories: String(aiData.calories || ''),
        protein: String(aiData.protein || ''),
        carbs: String(aiData.carbs || ''),
        fat: String(aiData.fat || '')
      })
      
      setIsLogging(true) // Open the form so the user can verify/edit the AI's guess
    } catch (err) {
      setError(err instanceof Error ? err.message : 'AI analysis failed')
    } finally {
      setIsAnalyzing(false)
      if (fileInputRef.current) fileInputRef.current.value = '' // Reset input
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      setLoading(true)
      setError(null)
      
      await api.logMeal({
        name: mealData.name,
        calories: Number(mealData.calories),
        protein: Number(mealData.protein),
        carbs: Number(mealData.carbs),
        fat: Number(mealData.fat)
      })

      setIsLogging(false)
      setMealData({ name: '', calories: '', protein: '', carbs: '', fat: '' })
      alert('Meal logged successfully!')
      
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to log meal')
    } finally {
      setLoading(false)
    }
  }

  // --- Rendering the Form State ---
  if (isLogging) {
    return (
      <div className="max-w-md mx-auto py-8 px-4 md:px-0 mb-16">
        <div className="flex items-center gap-3 mb-6">
          <Utensils size={32} className="text-brand-green" />
          <h1 className="text-3xl font-bold text-surface-50">Log a Meal</h1>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-brand-red text-brand-red p-4 rounded-lg mb-6">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="bg-surface-900 rounded-lg p-6 border border-surface-800 space-y-4">
          <div>
            <label className="block text-surface-200 text-sm font-medium mb-2">Meal Name</label>
            <input type="text" name="name" required value={mealData.name} onChange={handleInputChange} className="w-full px-4 py-2 bg-surface-800 border border-surface-700 rounded-lg text-surface-50 focus:outline-none focus:border-brand-green" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-surface-200 text-sm font-medium mb-2">Calories</label>
              <input type="number" name="calories" required value={mealData.calories} onChange={handleInputChange} className="w-full px-4 py-2 bg-surface-800 border border-surface-700 rounded-lg text-surface-50 focus:outline-none focus:border-brand-green" />
            </div>
            <div>
              <label className="block text-surface-200 text-sm font-medium mb-2">Protein (g)</label>
              <input type="number" name="protein" value={mealData.protein} onChange={handleInputChange} className="w-full px-4 py-2 bg-surface-800 border border-surface-700 rounded-lg text-surface-50 focus:outline-none focus:border-brand-green" />
            </div>
            <div>
              <label className="block text-surface-200 text-sm font-medium mb-2">Carbs (g)</label>
              <input type="number" name="carbs" value={mealData.carbs} onChange={handleInputChange} className="w-full px-4 py-2 bg-surface-800 border border-surface-700 rounded-lg text-surface-50 focus:outline-none focus:border-brand-green" />
            </div>
            <div>
              <label className="block text-surface-200 text-sm font-medium mb-2">Fat (g)</label>
              <input type="number" name="fat" value={mealData.fat} onChange={handleInputChange} className="w-full px-4 py-2 bg-surface-800 border border-surface-700 rounded-lg text-surface-50 focus:outline-none focus:border-brand-green" />
            </div>
          </div>

          <div className="flex gap-4 mt-6">
            <button type="button" onClick={() => setIsLogging(false)} className="flex-1 px-4 py-3 bg-surface-800 text-surface-200 font-semibold rounded-lg hover:bg-surface-700 transition-colors">
              Cancel
            </button>
            <button type="submit" disabled={loading} className="flex-1 px-4 py-3 bg-brand-green text-surface-950 font-semibold rounded-lg hover:bg-green-500 transition-colors disabled:opacity-50">
              {loading ? 'Saving...' : 'Save Meal'}
            </button>
          </div>
        </form>
      </div>
    )
  }

  // --- Default State with AI Camera Button ---
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
      <Utensils size={64} className="text-surface-700 mb-4" />
      <h2 className="text-2xl font-bold text-surface-50 mb-2">No meals today</h2>
      <p className="text-surface-400 mb-8">Log your meals manually or snap a photo for AI estimation</p>
      
      {error && <p className="text-brand-red mb-4">{error}</p>}

      <div className="flex flex-col sm:flex-row gap-4 w-full max-w-sm">
        <button 
          onClick={() => setIsLogging(true)} 
          disabled={isAnalyzing}
          className="flex-1 px-6 py-3 bg-surface-800 text-surface-50 font-semibold rounded-lg hover:bg-surface-700 transition-colors disabled:opacity-50"
        >
          Manual Entry
        </button>

        {/* Hidden File Input */}
        <input 
          type="file" 
          accept="image/*" 
          capture="environment" 
          ref={fileInputRef}
          onChange={handleImageUpload}
          className="hidden" 
        />
        
        <button 
          onClick={() => fileInputRef.current?.click()}
          disabled={isAnalyzing}
          className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-brand-green text-surface-950 font-semibold rounded-lg hover:bg-green-500 transition-colors disabled:opacity-50"
        >
          {isAnalyzing ? (
            <><Loader2 size={20} className="animate-spin" /> Analyzing...</>
          ) : (
            <><Camera size={20} /> AI Photo</>
          )}
        </button>
      </div>
    </div>
  )
}