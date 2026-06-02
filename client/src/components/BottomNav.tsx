import { Link, useLocation } from 'react-router-dom'
import { LayoutDashboard, Dumbbell, Utensils, Pill, Settings } from 'lucide-react'

const NAV_ITEMS = [
  { path: '/', icon: LayoutDashboard, label: 'Home' },
  { path: '/gym', icon: Dumbbell, label: 'Gym' },
  { path: '/nutrition', icon: Utensils, label: 'Food' },
  { path: '/meds', icon: Pill, label: 'Meds' },
  { path: '/settings', icon: Settings, label: 'Settings' },
]

export function BottomNav() {
  const location = useLocation()

  return (
    <nav className="fixed bg-black bottom-0 left-0 right-0 bg-surface-900 border-t border-surface-700 px-2 pb-[env(safe-area-inset-bottom)] md:hidden">
      <div className="flex justify-between items-center">
        {NAV_ITEMS.map(({ path, icon: Icon, label }) => {
          const isActive = location.pathname === path
          return (
            <Link
              key={path}
              to={path}
              className={`flex-1 flex flex-col items-center justify-center py-3 px-1 transition-colors ${
                isActive ? 'text-brand-cyan' : 'text-surface-400 hover:text-surface-200'
              }`}
              title={label}
            >
              <Icon size={24} />
              <span className="text-xs mt-1 truncate">{label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}