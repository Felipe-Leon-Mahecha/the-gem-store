import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useReducer,
  type ReactNode,
} from 'react'
import type { UserProfile, UserRole } from '../../../types/domain'
import { authService as defaultAuthService } from '../../../services'
import type {
  AuthService,
  LoginInput,
  RegisterInput,
} from '../services/authService'

export type AuthStatus = 'loading' | 'authenticated' | 'unauthenticated'

export interface AuthState {
  status: AuthStatus
  user: UserProfile | null
  role: UserRole | null
}

type AuthAction =
  | { type: 'RESTORE'; user: UserProfile | null }
  | { type: 'SET_USER'; user: UserProfile }
  | { type: 'LOGOUT' }

const initialState: AuthState = {
  status: 'loading',
  user: null,
  role: null,
}

function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case 'RESTORE':
      return action.user
        ? { status: 'authenticated', user: action.user, role: action.user.role }
        : { status: 'unauthenticated', user: null, role: null }
    case 'SET_USER':
      return {
        status: 'authenticated',
        user: action.user,
        role: action.user.role,
      }
    case 'LOGOUT':
      return { status: 'unauthenticated', user: null, role: null }
    default:
      return state
  }
}

export interface AuthContextValue extends AuthState {
  login: (input: LoginInput) => Promise<UserProfile>
  register: (input: RegisterInput) => Promise<UserProfile>
  logout: () => Promise<void>
  addCrystals: (amount: number) => Promise<UserProfile>
  refresh: () => Promise<void>
}

export const AuthContext = createContext<AuthContextValue | null>(null)

interface AuthProviderProps {
  children: ReactNode
  service?: AuthService
  /**
   * Atajo para tests/storybook: si se define (incluso null) se salta la
   * restauración de sesión simulada.
   */
  initialUser?: UserProfile | null
}

export function AuthProvider({
  children,
  service = defaultAuthService,
  initialUser,
}: AuthProviderProps) {
  const [state, dispatch] = useReducer(authReducer, initialState)

  useEffect(() => {
    if (initialUser !== undefined) {
      dispatch({ type: 'RESTORE', user: initialUser })
      return
    }

    let active = true
    service
      .getCurrentUser()
      .then((user) => {
        if (active) dispatch({ type: 'RESTORE', user })
      })
      .catch(() => {
        if (active) dispatch({ type: 'RESTORE', user: null })
      })

    return () => {
      active = false
    }
  }, [service, initialUser])

  const login = useCallback(
    async (input: LoginInput) => {
      const user = await service.login(input)
      dispatch({ type: 'SET_USER', user })
      return user
    },
    [service],
  )

  const register = useCallback(
    async (input: RegisterInput) => {
      const user = await service.register(input)
      dispatch({ type: 'SET_USER', user })
      return user
    },
    [service],
  )

  const logout = useCallback(async () => {
    await service.logout()
    dispatch({ type: 'LOGOUT' })
  }, [service])

  const addCrystals = useCallback(
    async (amount: number) => {
      if (!state.user) throw new Error('Necesitas iniciar sesión para sumar cristales.')
      const user = await service.addCrystals(state.user.uid, amount)
      dispatch({ type: 'SET_USER', user })
      return user
    },
    [service, state.user],
  )

  const refresh = useCallback(async () => {
    const user = await service.getCurrentUser()
    dispatch({ type: 'RESTORE', user })
  }, [service])

  const value = useMemo<AuthContextValue>(
    () => ({ ...state, login, register, logout, addCrystals, refresh }),
    [state, login, register, logout, addCrystals, refresh],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
