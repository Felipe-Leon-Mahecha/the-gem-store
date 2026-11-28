import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../features/auth/hooks/useAuth'
import { cn } from '../shared/utils/cn'
import { ADMIN_NAV } from './adminNavigation'

export function AdminMobileLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-admin-bg text-admin-text">
      <header className="sticky top-0 z-40 border-b border-admin-line bg-[#0e0713]/95 backdrop-blur">
        <div className="flex items-center justify-between gap-2 px-4 pb-2 pt-3">
          <Link
            to="/admin"
            className="focus-ring rounded-lg font-display text-[11px] font-extrabold uppercase tracking-[0.16em] text-admin-accent"
          >
            🛠 THE GEM · Admin
          </Link>
          <div className="flex items-center gap-2">
            <Link
              to="/"
              aria-label="Ver tienda"
              className="focus-ring grid h-10 w-10 place-items-center rounded-lg border border-admin-line text-sm"
            >
              🏬
            </Link>
            {user ? (
              <button
                type="button"
                onClick={handleLogout}
                aria-label="Cerrar sesión"
                className="focus-ring grid h-10 w-10 place-items-center rounded-lg border border-admin-line text-sm text-accent-red"
              >
                ⎋
              </button>
            ) : null}
          </div>
        </div>

        <nav
          aria-label="Secciones de administración"
          className="no-scrollbar flex gap-1.5 overflow-x-auto px-3 pb-2"
        >
          {ADMIN_NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                cn(
                  'focus-ring whitespace-nowrap rounded-pill border border-admin-line px-3 py-2 text-xs font-bold text-admin-text/80',
                  isActive && 'border-admin-accent bg-admin-2 text-white',
                )
              }
            >
              <span aria-hidden="true" className="mr-1">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>
      </header>

      <main className="px-4 py-5">
        <Outlet />
      </main>
    </div>
  )
}
