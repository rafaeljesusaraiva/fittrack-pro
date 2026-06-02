import { Outlet } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { TopBar } from './TopBar'
import { BottomNav } from './BottomNav'

export function Layout() {
  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-surface-950">
      <Sidebar />
      <TopBar />
      
      <main className="flex-1 md:ml-56 mt-12 md:mt-0 mb-14 md:mb-0 px-4 py-6 md:p-6 overflow-y-auto">
        <Outlet />
      </main>

      <BottomNav />
    </div>
  )
}