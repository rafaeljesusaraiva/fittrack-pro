import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './contexts/AuthContext'
import { PinLock } from './components/PinLock'
import { Layout } from './components/Layout'
import { Dashboard } from './pages/Dashboard'
import { Gym } from './pages/Gym'
import { Nutrition } from './pages/Nutrition'
import { Meds } from './pages/Meds'
import { Settings } from './pages/Settings'

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth()

  if (isLoading) {
    return (
      <div className="min-h-screen bg-surface-950 flex items-center justify-center">
        <div className="text-surface-400">Loading...</div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return <PinLock />
  }

  return <>{children}</>
}

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route path="/" element={<Dashboard />} />
          <Route path="/gym" element={<Gym />} />
          <Route path="/nutrition" element={<Nutrition />} />
          <Route path="/meds" element={<Meds />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
