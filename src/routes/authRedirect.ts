import type { UserRole } from '../types/domain'

/**
 * Lee el destino guardado por ProtectedRoute/AdminRoute (`location.state.from`)
 * sin usar `any` y validando que sea una ruta interna.
 */
export function readFromState(state: unknown): string {
  if (state && typeof state === 'object' && 'from' in state) {
    const value = (state as { from?: unknown }).from
    if (typeof value === 'string' && value.startsWith('/')) return value
  }
  return '/'
}

/** Destino tras autenticarse: admin al panel, cliente a donde iba. */
export function resolveRedirect(from: string, role: UserRole): string {
  if (role === 'admin') {
    return from.startsWith('/admin') ? from : '/admin'
  }
  return from
}
