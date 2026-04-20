import { useCallback, useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import BrandLogo from './BrandLogo'
import { useAuth } from '../hooks/useAuth'
import { getFirstName } from '../utils/formatters'

const navItems = [
  { label: 'Dashboard', to: '/dashboard' },
  { label: 'Code Reading', to: '/code-reading' },
  { label: 'Fundamentals', to: '/fundamentals' },
  { label: 'Debug Arena', to: '/debug-arena' },
  { label: 'Notes', to: '/notes' },
  { label: 'Profile', to: '/profile' },
]

function AppLayout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const closeMenu = useCallback(() => setMenuOpen(false), [])

  async function handleLogout() {
    await logout()
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-gray-100 md:flex">
      <aside
        className={`fixed inset-y-0 left-0 z-30 w-72 bg-slate-950 text-white transition-transform duration-200 md:static md:translate-x-0 ${
          menuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-full flex-col p-5">
          <div className="mb-7">
            <BrandLogo dark />
          </div>

          <nav className="space-y-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `block rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? 'bg-orange-500 text-white'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-auto rounded-lg border border-slate-800 bg-slate-900 p-4">
            <p className="text-sm text-slate-400">Signed in as</p>
            <p className="mt-1 truncate font-medium">{user?.email}</p>
            <button
              onClick={handleLogout}
              className="mt-4 w-full rounded-lg border border-slate-700 px-3 py-2 text-sm text-slate-200 hover:bg-slate-800"
            >
              Logout
            </button>
          </div>
        </div>
      </aside>

      {menuOpen && (
        <button
          aria-label="Close navigation"
          className="fixed inset-0 z-20 bg-black/30 md:hidden"
          onClick={closeMenu}
        />
      )}

      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-10 border-b border-gray-200 bg-white/95 px-4 py-3 backdrop-blur md:px-8">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setMenuOpen(true)}
              className="rounded-lg border border-gray-200 px-3 py-2 text-sm md:hidden"
            >
              Menu
            </button>
            <div>
              <p className="text-sm text-gray-500">Good evening,</p>
              <p className="font-semibold text-gray-900">{getFirstName(user)}</p>
            </div>
            <div className="hidden rounded-lg bg-blue-50 px-3 py-2 text-sm font-medium text-blue-700 sm:block">
              Focus mode
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-7xl px-4 py-6 md:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default AppLayout
