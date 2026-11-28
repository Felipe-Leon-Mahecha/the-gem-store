import type { ReactElement, ReactNode } from 'react'
import { render, type RenderOptions } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { AuthProvider } from '../features/auth/context/AuthContext'
import { CartProvider } from '../features/cart/context/CartContext'
import { ToastProvider } from '../shared/components/Toast'
import { mockAuthService } from '../mocks'
import type { CartItem, UserProfile } from '../types/domain'

interface ProvidersProps {
  children: ReactNode
  user?: UserProfile | null
  cart?: CartItem[]
  route?: string
}

function AllProviders({ children, user, cart = [], route = '/' }: ProvidersProps) {
  return (
    <MemoryRouter initialEntries={[route]}>
      <AuthProvider service={mockAuthService} initialUser={user}>
        <CartProvider initialItems={cart}>
          <ToastProvider>{children}</ToastProvider>
        </CartProvider>
      </AuthProvider>
    </MemoryRouter>
  )
}

export interface CustomRenderOptions extends Omit<RenderOptions, 'wrapper'> {
  /** Usuario inicial. `null` = sin sesión; omitido = restaura sesión mock. */
  user?: UserProfile | null
  cart?: CartItem[]
  route?: string
}

export function renderWithProviders(
  ui: ReactElement,
  options: CustomRenderOptions = {},
) {
  const { user, cart, route, ...rest } = options

  return render(ui, {
    wrapper: ({ children }) => (
      <AllProviders user={user} cart={cart} route={route}>
        {children}
      </AllProviders>
    ),
    ...rest,
  })
}

export * from '@testing-library/react'
