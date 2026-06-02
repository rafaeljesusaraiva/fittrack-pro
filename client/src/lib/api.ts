import type { AuthStatus } from '../types'

const API_BASE = '/api'

interface FetchOptions extends RequestInit {
  timeout?: number
}

async function apiCall<T>(
  endpoint: string,
  options?: FetchOptions
): Promise<T> {
  const timeout = options?.timeout || 30000
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), timeout)

  try {
    const response = await fetch(`${API_BASE}${endpoint}`, {
      ...options,
      credentials: 'include',
      signal: controller.signal,
    })

    clearTimeout(timeoutId)

    if (!response.ok) {
      if (response.status === 401) {
        throw new Error('Unauthorized')
      }
      const error = await response.json().catch(() => ({ error: response.statusText }))
      throw new Error(error.error || response.statusText)
    }

    return await response.json()
  } catch (error) {
    clearTimeout(timeoutId)
    if (error instanceof Error && error.name === 'AbortError') {
      throw new Error('Request timeout')
    }
    throw error
  }
}

export const api = {
  // Auth
  getAuthStatus: () => apiCall<AuthStatus>('/auth/status').catch(() => {
    // On initial load, if there's no session, this will fail - treat as unauthenticated
    return { isAuthenticated: false, hasPin: false }
  }),
  setupPin: (pin: string) => apiCall('/auth/setup', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ pin }),
  }),
  login: (pin: string) => apiCall('/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ pin }),
  }),
  logout: () => apiCall('/auth/logout', { method: 'POST' }),

  // Profile
  getProfile: () => apiCall('/profile'),
  updateProfile: (data: Record<string, any>) => apiCall('/profile', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  }),

  // Workouts
  getExercises: () => apiCall('/workouts/exercises'),
  getWorkoutTemplates: () => apiCall('/workouts/templates'),
  createWorkoutTemplate: (data: Record<string, any>) => apiCall('/workouts/templates', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  }),
  getWorkoutSessions: () => apiCall('/workouts/sessions'),
  startWorkoutSession: (data: Record<string, any>) => apiCall('/workouts/sessions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  }),
  updateWorkoutSession: (id: number, data: Record<string, any>) => apiCall(`/workouts/sessions/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  }),
  logSet: (sessionId: number, data: Record<string, any>) => apiCall(`/workouts/sessions/${sessionId}/sets`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  }),
  deleteSet: (sessionId: number, setId: number) => apiCall(`/workouts/sessions/${sessionId}/sets/${setId}`, {
    method: 'DELETE',
  }),

  // Nutrition
  getNutritionToday: () => apiCall('/nutrition/today'),
  getNutritionLogs: () => apiCall('/nutrition/logs'),
  logMeal: (data: Record<string, any>) => apiCall('/nutrition/logs', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  }),
  deleteMealLog: (id: number) => apiCall(`/nutrition/logs/${id}`, {
    method: 'DELETE',
  }),
  analyzeFoodPhoto: (base64: string, prompt?: string) => apiCall('/nutrition/analyze', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ imageBase64: base64, prompt }),
    timeout: 300000,
  }),

  // Meds
  getMedications: () => apiCall('/meds'),
  createMedication: (data: Record<string, any>) => apiCall('/meds', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  }),
  updateMedication: (id: number, data: Record<string, any>) => apiCall(`/meds/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  }),
  deleteMedication: (id: number) => apiCall(`/meds/${id}`, {
    method: 'DELETE',
  }),
  getMedsToday: () => apiCall('/meds/today'),
  logMedTaken: (data: Record<string, any>) => apiCall('/meds/logs', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  }),
  getMedsCompliance: () => apiCall('/meds/compliance'),

  // AI
  getAIInsight: () => apiCall('/ai/insight'),
  chatWithAI: (message: string) => apiCall('/ai/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message }),
  }),
  getWorkoutSuggestion: () => apiCall('/ai/workout-suggestion'),
  getRecoveryStatus: () => apiCall('/ai/recovery'),

  // Dashboard
  getDashboardToday: () => apiCall('/dashboard/today'),
}