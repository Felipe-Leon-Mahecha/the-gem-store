import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../features/auth/hooks/useAuth'
import { Icon } from '../shared/components/Icon'
import { cn } from '../shared/utils/cn'
import { ADMIN_NAV } from './adminNavigation'

export function AdminDesktopLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-admin-bg text-admin-text">
      <div className="grid min-h-screen grid-cols-[250px_1fr]">
        <aside className="sticky top-0 flex h-screen flex-col gap-4 border-r border-admin-line bg-[#0e0713] px-4 py-5">
          <Link
            to="/admin"
            className="focus-ring flex items-center gap-2 rounded-lg font-display text-xs font-extrabold uppercase tracking-[0.18em] text-admin-accent"
          >
            <Icon name="wrench" className="h-4 w-4" />
            THE GEM · Admin
          </Link>

          <nav aria-label="Secciones de administración" className="flex flex-col gap-1">
            {ADMIN_NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  cn(
                    'focus-ring flex items-center gap-2 rounded-lg border-l-4 border-transparent px-3 py-2.5 text-sm font-bold text-admin-text/80 transition hover:bg-admin-1 hover:text-white',
                    isActive &&
                      'border-admin-accent bg-admin-2 text-white',
                  )
                }
              >
                <Icon name={item.icon} className="h-4 w-4" />
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-auto space-y-3">
            <Link
              to="/"
              className="focus-ring block rounded-lg border border-admin-line px-3 py-2 text-center text-sm font-bold text-admin-text/80 hover:border-admin-accent hover:text-white"
            >
              ← Ver tienda
            </Link>

            {user ? (
              <div className="rounded-xl border border-admin-line bg-admin-1 p-3">
                <div className="flex items-center gap-2">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-admin-accent to-accent-pink font-display text-xs font-extrabold text-[#231500]">
                    {user.displayName.charAt(0).toUpperCase()}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-white">{user.displayName}</p>
                    <p className="truncate text-xs text-admin-text/70">{user.email}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="focus-ring mt-3 w-full rounded-lg border border-admin-line py-2 text-xs font-bold text-admin-text/80 hover:border-accent-red hover:text-accent-red"
                >
                  Cerrar sesión
                </button>
              </div>
            ) : null}

            <p className="text-xs text-admin-text/50">
              Datos mock · los cambios persisten en este navegador.
            </p>
          </div>
        </aside>

        <div className="min-w-0">
          <header className="flex h-16 items-center justify-between border-b border-admin-line px-8">
            <p className="font-display text-sm font-bold uppercase tracking-widest text-admin-text/60">
              Panel de administración
            </p>
            <span className="rounded-pill border border-admin-line px-3 py-1 text-xs font-bold text-admin-text/70">
              Rol: admin
            </span>
          </header>
          <main className="p-8">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  )
}
