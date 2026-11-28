import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../features/auth/hooks/useAuth'
import { PageLoader } from '../shared/components/PageLoader'

/** Exige sesión + rol admin. Orden: loading -> sin sesión -> rol -> render. */
export function AdminRoute() {
  const { status, role } = useAuth()
  const location = useLocation()

  if (status === 'loading') {
    return <PageLoader label="Verificando permisos…" />
  }

  if (status === 'unauthenticated') {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: `${location.pathname}${location.search}` }}
      />
    )
  }

  if (role !== 'admin') {
    return <Navigate to="/" replace />
  }

  return <Outlet />
}
