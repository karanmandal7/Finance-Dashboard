import { useEffect } from 'react'
import Dashboard from './pages/Dashboard'
import { useDashboardStore } from './store/dashboardStore'

export default function App() {
  const darkMode = useDashboardStore((state) => state.darkMode)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
  }, [darkMode])

  return <Dashboard />
}
