import { Link, useLocation } from 'react-router-dom'
import { LayoutDashboard, Dumbbell, Utensils, Pill, Settings, LogOut } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

const NAV_ITEMS = [
  { path: '/', icon: LayoutDashboard, label: 'Home' },
  { path: '/gym', icon: Dumbbell, label: 'Gym' },
  { path: '/nutrition', icon: Utensils, label: 'Food' },
  { path: '/meds', icon: Pill, label: 'Meds' },
  { path: '/settings', icon: Settings, label: 'Settings' },
]

export function Sidebar() {
  const location = useLocation()
  const { logout } = useAuth()

  return (
    <aside className="hidden md:flex w-56 bg-surface-900 border-r border-surface-700 flex-col fixed left-0 top-0 bottom-0">
      <div className="p-6 border-b border-surface-700">
        <h1 className="text-2xl font-bold text-brand-cyan">FitTrack</h1>
      </div>

      <nav className="flex-1 overflow-y-auto p-4 space-y-2">
        {NAV_ITEMS.map(({ path, icon: Icon, label }) => {
          const isActive = location.pathname === path
          return (
            <Link
              key={path}
              to={path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? 'bg-surface-800 text-brand-cyan'
                  : 'text-surface-200 hover:bg-surface-850 hover:text-brand-cyan'
              }`}
            >
              <Icon size={20} />
              <span>{label}</span>
            </Link>
          )
        })}
      </nav>

      <div className="border-t border-surface-700 p-4">
        <button
          onClick={() => logout()}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-surface-200 hover:bg-surface-850 hover:text-brand-red transition-colors"
        >
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  )
}