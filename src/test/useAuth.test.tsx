import type { ReactNode } from 'react'
import { renderToString } from 'react-dom/server'
import { act, renderHook } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { AuthProvider } from '../features/auth/context/AuthContext'
import { useAuth } from '../features/auth/hooks/useAuth'
import { mockAuthService } from '../mocks'
import type { UserProfile } from '../types/domain'
import { customerUser } from './fixtures'

function createWrapper(initialUser?: UserProfile | null) {
  return function Wrapper({ children }: { children: ReactNode }) {
    return (
      <AuthProvider service={mockAuthService} initialUser={initialUser}>
        {children}
      </AuthProvider>
    )
  }
}

describe('useAuth', () => {
  it('restaura el usuario inicial', () => {
    const { result } = renderHook(() => useAuth(), {
      wrapper: createWrapper(customerUser),
    })

    expect(result.current.status).toBe('authenticated')
    expect(result.current.role).toBe('customer')
    expect(result.current.user?.email).toBe('jugador@thegem.demo')
  })

  it('inicia sesión con las credenciales demo', async () => {
    const { result } = renderHook(() => useAuth(), { wrapper: createWrapper(null) })
    expect(result.current.status).toBe('unauthenticated')

    await act(async () => {
      const user = await result.current.login({
        email: 'jugador@thegem.demo',
        password: 'gem123',
      })
      expect(user.displayName).toBe('Jugador')
    })

    expect(result.current.status).toBe('authenticated')
    expect(result.current.role).toBe('customer')
    expect(result.current.user?.email).toBe('jugador@thegem.demo')
  })

  it('mantiene el estado sin sesión si las credenciales fallan', async () => {
    const { result } = renderHook(() => useAuth(), { wrapper: createWrapper(null) })

    await act(async () => {
      await expect(
        result.current.login({ email: 'jugador@thegem.demo', password: 'incorrecta' }),
      ).rejects.toThrow('Email o contraseña incorrectos')
    })

    expect(result.current.status).toBe('unauthenticated')
  })

  it('cierra sesión', async () => {
    const { result } = renderHook(() => useAuth(), {
      wrapper: createWrapper(customerUser),
    })

    await act(async () => {
      await result.current.logout()
    })

    expect(result.current.status).toBe('unauthenticated')
    expect(result.current.user).toBeNull()
    expect(result.current.role).toBeNull()
  })

  it('suma cristales al perfil', async () => {
    const { result } = renderHook(() => useAuth(), {
      wrapper: createWrapper(customerUser),
    })

    await act(async () => {
      await result.current.addCrystals(10)
    })

    expect(result.current.user?.crystals).toBe(260)
  })

  it('lanza un error claro fuera del provider', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => undefined)

    function Broken() {
      useAuth()
      return null
    }

    expect(() => renderToString(<Broken />)).toThrow(
      'useAuth debe usarse dentro de <AuthProvider>.',
    )

    spy.mockRestore()
  })
})
