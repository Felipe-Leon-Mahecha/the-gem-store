import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../features/auth/hooks/useAuth'
import { Icon } from '../shared/components/Icon'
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
            className="focus-ring flex items-center gap-1.5 rounded-lg font-display text-[11px] font-extrabold uppercase tracking-[0.16em] text-admin-accent"
          >
            <Icon name="wrench" className="h-3.5 w-3.5" />
            THE GEM · Admin
          </Link>
          <div className="flex items-center gap-2">
            <Link
              to="/"
              aria-label="Ver tienda"
              className="focus-ring grid h-10 w-10 place-items-center rounded-lg border border-admin-line"
            >
              <Icon name="store" className="h-4 w-4" />
            </Link>
            {user ? (
              <button
                type="button"
                onClick={handleLogout}
                aria-label="Cerrar sesión"
                className="focus-ring grid h-10 w-10 place-items-center rounded-lg border border-admin-line text-accent-red"
              >
                <Icon name="logout" className="h-4 w-4" />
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
              <Icon name={item.icon} className="mr-1 inline-block h-3.5 w-3.5 align-[-2px]" />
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
