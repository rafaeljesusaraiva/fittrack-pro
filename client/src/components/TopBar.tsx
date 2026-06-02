import { useLocation } from 'react-router-dom'

const TITLES: Record<string, string> = {
  '/': 'Home',
  '/gym': 'Gym',
  '/nutrition': 'Nutrition',
  '/meds': 'Supplements',
  '/settings': 'Settings',
}

export function TopBar() {
  const location = useLocation()
  const title = TITLES[location.pathname] || 'FitTrack'

  return (
    <div className="md:hidden fixed top-0 left-0 right-0 bg-surface-900 border-b border-surface-700 h-12 flex items-center px-4 z-10">
      <h2 className="text-lg font-semibold text-surface-50">{title}</h2>
    </div>
  )
}