import type { ReactElement, ReactNode } from 'react'
import { render, type RenderOptions } from '@testing-library/react'

interface ProvidersProps {
  children: ReactNode
}

/**
 * Wrapper de providers para los tests.
 * TODO: envolver con AuthProvider, CartProvider y Router cuando existan.
 */
function AllProviders({ children }: ProvidersProps) {
  return <>{children}</>
}

export function renderWithProviders(
  ui: ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>,
) {
  return render(ui, { wrapper: AllProviders, ...options })
}

export * from '@testing-library/react'
