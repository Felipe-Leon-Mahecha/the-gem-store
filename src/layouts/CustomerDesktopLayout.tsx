import { useState } from 'react'
import { NavLink, Outlet, Link } from 'react-router-dom'
import { useAuth } from '../features/auth/hooks/useAuth'
import { useCart } from '../features/cart/hooks/useCart'
import { CartDrawer } from '../features/cart/components/CartDrawer'
import { CrystalsBalance } from '../features/auth/components/CrystalsBalance'
import { Icon } from '../shared/components/Icon'
import { cn } from '../shared/utils/cn'
import { BrandLogo } from './BrandLogo'
import { HeaderSearch } from './HeaderSearch'

const NAV_LINK =
  'focus-ring rounded-pill px-3 py-2 font-display text-sm font-bold text-content-muted transition hover:bg-surface hover:text-content'
const ACTIVE_LINK = 'bg-accent-lime text-[#0a1400] hover:bg-accent-lime hover:text-[#0a1400]'

export function CustomerDesktopLayout() {
  const { user, role } = useAuth()
  const { itemCount } = useCart()
  const [cartOpen, setCartOpen] = useState(false)

  return (
    <div className="min-h-screen">
      <header className="sticky top-3 z-40 mx-7 mt-3 rounded-pill border border-line bg-surface/90 backdrop-blur-xl">
        <div className="flex h-[60px] items-center gap-3 px-4">
          <BrandLogo />

          <nav aria-label="Principal" className="ml-2 flex items-center gap-1">
            <NavLink
              to="/"
              end
              className={({ isActive }) => cn(NAV_LINK, isActive && ACTIVE_LINK)}
            >
              Tienda
            </NavLink>
            <NavLink
              to="/premium"
              className={({ isActive }) =>
                cn(
                  NAV_LINK,
                  'text-accent-pink',
                  isActive && 'bg-accent-pink text-[#1a0612] hover:bg-accent-pink hover:text-[#1a0612]',
                )
              }
            >
              Premium
            </NavLink>
            <NavLink
              to="/elite"
              className={({ isActive }) =>
                cn(NAV_LINK, isActive && 'bg-accent-purple text-[#15062a] hover:bg-accent-purple hover:text-[#15062a]')
              }
            >
              Elite
            </NavLink>
            {user ? (
              <NavLink
                to="/orders"
                className={({ isActive }) => cn(NAV_LINK, isActive && ACTIVE_LINK)}
              >
                Mis órdenes
              </NavLink>
            ) : null}
            {role === 'admin' ? (
              <NavLink
                to="/admin"
                className={({ isActive }) =>
                  cn(
                    NAV_LINK,
                    'text-accent-gold',
                    isActive && 'bg-accent-gold text-[#231500] hover:bg-accent-gold',
                  )
                }
              >
                Admin
              </NavLink>
            ) : null}
          </nav>

          <HeaderSearch className="ml-auto max-w-[380px] flex-1" />

          {user ? <CrystalsBalance value={user.crystals} /> : null}

          <Link
            to={user ? '/profile' : '/login'}
            aria-label={user ? `Perfil de ${user.displayName}` : 'Iniciar sesión'}
            className="focus-ring flex min-h-11 items-center gap-2 rounded-pill border border-line bg-surface px-3 font-bold hover:border-accent-cyan"
          >
            <span className="grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br from-accent-cyan to-accent-purple font-display text-xs font-extrabold text-[#061018]">
              {user ? (
                user.displayName.charAt(0).toUpperCase()
              ) : (
                <Icon name="user" className="h-4 w-4" />
              )}
            </span>
            <span className="text-sm">{user ? user.displayName : 'Entrar'}</span>
          </Link>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            aria-label={`Abrir carrito (${itemCount} artículos)`}
            className="focus-ring relative flex h-11 min-w-11 items-center justify-center rounded-full border border-line bg-surface px-3 hover:border-accent-cyan"
          >
            <Icon name="cart" className="h-5 w-5" />
            {itemCount > 0 ? (
              <span className="absolute -right-1.5 -top-1.5 grid h-5 min-w-5 place-items-center rounded-pill bg-accent-lime px-1 font-display text-[11px] font-extrabold text-[#0a1400]">
                {itemCount}
              </span>
            ) : null}
          </button>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[1680px] px-8 py-6">
        <Outlet />
      </main>

      <footer className="mt-8 border-t border-line py-6 text-sm text-content-muted">
        <div className="mx-auto flex max-w-[1680px] flex-wrap items-center justify-between gap-3 px-8">
          <span>THE GEM Shop · prototipo del Proyecto Integrador</span>
          <span>Pago simulado · no se cobra nada</span>
        </div>
      </footer>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </div>
  )
}
