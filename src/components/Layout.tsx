import { Link, useLocation } from 'react-router-dom'
import { useApp } from '../context/AppContext'

export default function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation()
  const { getCurrentGroup } = useApp()
  const group = getCurrentGroup()

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white border-b border-sage-200 shadow-sm">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/" className="text-xl font-bold text-brand-600">
            Family Diet
          </Link>
          <nav className="flex items-center gap-3">
            {group && (
              <>
                <Link
                  to="/group"
                  className={`text-sm font-medium px-3 py-1.5 rounded-lg ${
                    location.pathname === '/group'
                      ? 'bg-brand-100 text-brand-700'
                      : 'text-sage-600 hover:bg-sage-100'
                  }`}
                >
                  Today
                </Link>
                <Link
                  to="/journey"
                  className={`text-sm font-medium px-3 py-1.5 rounded-lg ${
                    location.pathname === '/journey'
                      ? 'bg-brand-100 text-brand-700'
                      : 'text-sage-600 hover:bg-sage-100'
                  }`}
                >
                  Journey
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>
      <main className="flex-1 max-w-2xl w-full mx-auto px-4 py-6">
        {children}
      </main>
    </div>
  )
}
