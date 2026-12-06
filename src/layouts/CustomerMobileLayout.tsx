import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { useAuth } from '../features/auth/hooks/useAuth'
import { useCart } from '../features/cart/hooks/useCart'
import { CrystalsBalance } from '../features/auth/components/CrystalsBalance'
import { Icon } from '../shared/components/Icon'
import { cn } from '../shared/utils/cn'
import { BrandLogo } from './BrandLogo'
import { HeaderSearch } from './HeaderSearch'

const TAB_CLASS =
  'focus-ring flex min-h-[52px] flex-1 flex-col items-center justify-center gap-0.5 rounded-xl px-1 text-[11px] font-bold text-content-muted'

export function CustomerMobileLayout() {
  const { user, role } = useAuth()
  const { itemCount } = useCart()
  const [searchOpen, setSearchOpen] = useState(false)

  return (
    <div className="mx-auto min-h-screen w-full max-w-[480px] pb-28">
      <header className="sticky top-0 z-40 border-b border-line/70 bg-base/90 px-3.5 pb-2 pt-2.5 backdrop-blur-xl">
        <div className="flex items-center gap-2">
          <BrandLogo compact />
          <span className="flex-1" />
          {user ? <CrystalsBalance value={user.crystals} className="px-2.5 py-1 text-xs" /> : null}
          <button
            type="button"
            onClick={() => setSearchOpen((open) => !open)}
            aria-label="Buscar"
            aria-expanded={searchOpen}
            className="focus-ring flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-surface-2"
          >
            <Icon name="search" className="h-5 w-5" />
          </button>
          <Link
            to="/cart"
            aria-label={`Abrir carrito (${itemCount} artículos)`}
            className="focus-ring relative flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-surface-2"
          >
            <Icon name="cart" className="h-5 w-5" />
            {itemCount > 0 ? (
              <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-pill bg-accent-lime px-1 font-display text-[11px] font-extrabold text-[#0a1400]">
                {itemCount}
              </span>
            ) : null}
          </Link>
        </div>

        {searchOpen ? (
          <div className="mt-2">
            <HeaderSearch autoFocus placeholder="Buscar productos" />
          </div>
        ) : null}
      </header>

      <main className="px-3.5 pb-4 pt-3">
        <Outlet />
      </main>

      <nav
        aria-label="Principal"
        className="fixed inset-x-0 bottom-0 z-40 mx-auto flex w-full max-w-[480px] items-end justify-around border-t border-line bg-surface px-1 pb-2 pt-1.5"
      >
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            cn(TAB_CLASS, isActive && 'text-accent-cyan')
          }
        >
          <Icon name="home" className="h-5 w-5" />
          Tienda
        </NavLink>
        <NavLink
          to="/premium"
          className={({ isActive }) =>
            cn(TAB_CLASS, isActive && 'text-accent-pink')
          }
        >
          <Icon name="gem" className="h-5 w-5" />
          Premium
        </NavLink>
        <NavLink
          to="/cart"
          className={({ isActive }) =>
            cn(TAB_CLASS, isActive && 'text-accent-cyan')
          }
        >
          <Icon name="cart" className="h-5 w-5" />
          Carrito
        </NavLink>
        <NavLink
          to="/elite"
          className={({ isActive }) =>
            cn(TAB_CLASS, isActive && 'text-accent-gold')
          }
        >
          <Icon name="sparkle" className="h-5 w-5" />
          Elite
        </NavLink>
        <NavLink
          to={user ? '/orders' : '/login'}
          className={({ isActive }) =>
            cn(TAB_CLASS, isActive && 'text-accent-cyan')
          }
        >
          <Icon name="receipt" className="h-5 w-5" />
          Órdenes
        </NavLink>
        <NavLink
          to={user ? '/profile' : '/login'}
          className={({ isActive }) =>
            cn(TAB_CLASS, isActive && 'text-accent-cyan')
          }
        >
          <Icon name="user" className="h-5 w-5" />
          Perfil
        </NavLink>
        {role === 'admin' ? (
          <NavLink
            to="/admin"
            className={({ isActive }) =>
              cn(TAB_CLASS, isActive && 'text-accent-gold')
            }
          >
            <Icon name="wrench" className="h-5 w-5" />
            Admin
          </NavLink>
        ) : null}
      </nav>
    </div>
  )
}
