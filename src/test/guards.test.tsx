import { Route, Routes } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { AdminRoute } from '../routes/AdminRoute'
import { ProtectedRoute } from '../routes/ProtectedRoute'
import { adminUser, customerUser } from './fixtures'
import { renderWithProviders, screen } from './test-utils'

function GuardedApp() {
  return (
    <Routes>
      <Route path="/" element={<div>tienda</div>} />
      <Route path="/login" element={<div>login</div>} />
      <Route element={<ProtectedRoute />}>
        <Route path="/private" element={<div>contenido privado</div>} />
      </Route>
      <Route element={<AdminRoute />}>
        <Route path="/admin" element={<div>panel admin</div>} />
      </Route>
    </Routes>
  )
}

describe('ProtectedRoute', () => {
  it('muestra el loader mientras restaura la sesión y no redirige', async () => {
    renderWithProviders(<GuardedApp />, { route: '/private' })

    expect(screen.getByText('Restaurando sesión…')).toBeInTheDocument()
    expect(screen.queryByText('login')).not.toBeInTheDocument()

    // Sin sesión guardada termina redirigiendo al login.
    expect(await screen.findByText('login')).toBeInTheDocument()
  })

  it('redirige a /login cuando no hay sesión', async () => {
    renderWithProviders(<GuardedApp />, { route: '/private', user: null })

    expect(await screen.findByText('login')).toBeInTheDocument()
    expect(screen.queryByText('contenido privado')).not.toBeInTheDocument()
  })

  it('renderiza el contenido con sesión de cliente', () => {
    renderWithProviders(<GuardedApp />, { route: '/private', user: customerUser })

    expect(screen.getByText('contenido privado')).toBeInTheDocument()
  })
})

describe('AdminRoute', () => {
  it('redirige a /login cuando no hay sesión', async () => {
    renderWithProviders(<GuardedApp />, { route: '/admin', user: null })

    expect(await screen.findByText('login')).toBeInTheDocument()
  })

  it('expulsa a un customer a la tienda', async () => {
    renderWithProviders(<GuardedApp />, { route: '/admin', user: customerUser })

    expect(await screen.findByText('tienda')).toBeInTheDocument()
    expect(screen.queryByText('panel admin')).not.toBeInTheDocument()
  })

  it('permite el acceso al admin', () => {
    renderWithProviders(<GuardedApp />, { route: '/admin', user: adminUser })

    expect(screen.getByText('panel admin')).toBeInTheDocument()
  })
})
