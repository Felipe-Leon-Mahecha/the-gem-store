import type { UserProfile } from '../../../types/domain'

export interface LoginInput {
  email: string
  password: string
}

export interface RegisterInput {
  displayName: string
  email: string
  password: string
}

export interface AuthService {
  login(input: LoginInput): Promise<UserProfile>
  register(input: RegisterInput): Promise<UserProfile>
  logout(): Promise<void>
  getCurrentUser(): Promise<UserProfile | null>
  /** Suma cristales al perfil (se llama al confirmar una compra). */
  addCrystals(userId: string, amount: number): Promise<UserProfile>
}
