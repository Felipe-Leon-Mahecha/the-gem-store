import type {
  AuthService,
  LoginInput,
  RegisterInput,
} from '../features/auth/services/authService'
import type { UserProfile } from '../types/domain'
import {
  mockDelay,
  readSessionUserId,
  readUsers,
  saveSessionUserId,
  saveUsers,
} from './db'
import type { StoredUser } from './seed'

export function toProfile(user: StoredUser): UserProfile {
  return {
    uid: user.uid,
    email: user.email,
    displayName: user.displayName,
    role: user.role,
    crystals: user.crystals,
  }
}

/**
 * Auth mock en memoria/localStorage.
 * TODO: estas credenciales demo se ELIMINAN al integrar Firebase Auth.
 */
export const mockAuthService: AuthService = {
  async login({ email, password }: LoginInput): Promise<UserProfile> {
    await mockDelay()
    const normalized = email.trim().toLowerCase()
    const user = readUsers().find((item) => item.email.toLowerCase() === normalized)

    if (!user || user.password !== password) {
      throw new Error(
        'Email o contraseña incorrectos. Usa las credenciales demo.',
      )
    }

    saveSessionUserId(user.uid)
    return toProfile(user)
  },

  async register({ displayName, email, password }: RegisterInput): Promise<UserProfile> {
    await mockDelay()
    const normalized = email.trim().toLowerCase()
    const users = readUsers()

    if (users.some((item) => item.email.toLowerCase() === normalized)) {
      throw new Error('Ya existe una cuenta con ese email.')
    }

    const user: StoredUser = {
      uid: `user-${Date.now().toString(36)}`,
      email: normalized,
      displayName: displayName.trim(),
      role: 'customer',
      crystals: 0,
      password,
    }

    saveUsers([...users, user])
    saveSessionUserId(user.uid)
    return toProfile(user)
  },

  async logout(): Promise<void> {
    await mockDelay()
    saveSessionUserId(null)
  },

  async getCurrentUser(): Promise<UserProfile | null> {
    await mockDelay()
    const userId = readSessionUserId()
    if (!userId) return null

    const user = readUsers().find((item) => item.uid === userId)
    return user ? toProfile(user) : null
  },

  async addCrystals(userId: string, amount: number): Promise<UserProfile> {
    await mockDelay()
    const users = readUsers()
    const index = users.findIndex((item) => item.uid === userId)

    if (index === -1) throw new Error('No encontramos el perfil del usuario.')

    const current = users[index]
    const updated: StoredUser = {
      ...current,
      crystals: current.crystals + Math.max(0, Math.round(amount)),
    }

    saveUsers(users.map((item, itemIndex) => (itemIndex === index ? updated : item)))
    return toProfile(updated)
  },
}
