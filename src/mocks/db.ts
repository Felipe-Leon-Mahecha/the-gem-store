import {
  seedCombos,
  seedOrders,
  seedProducts,
  seedStorefront,
  seedUsers,
  type StoredOrder,
  type StoredUser,
} from './seed'
import type { Combo, Product, StorefrontConfig } from '../types/domain'

/**
 * Persistencia mock en localStorage con try/catch.
 * TODO: reemplazar por Firestore/S3 al integrar el backend real.
 */

const PREFIX = 'thegem.'
const SEED_VERSION = '1'

const KEYS = {
  users: 'users',
  products: 'products',
  orders: 'orders',
  storefront: 'storefront',
  combos: 'combos',
  dailyGifts: 'daily-gifts',
  session: 'session',
  seedVersion: 'seed-version',
} as const

const memory = new Map<string, string>()

function getItem(key: string): string | null {
  try {
    return window.localStorage.getItem(key)
  } catch {
    return memory.get(key) ?? null
  }
}

function setItem(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value)
  } catch {
    memory.set(key, value)
  }
}

function removeItem(key: string): void {
  try {
    window.localStorage.removeItem(key)
  } catch {
    memory.delete(key)
  }
}

function readStore<T>(key: string, fallback: T): T {
  try {
    const raw = getItem(PREFIX + key)
    if (!raw) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

function writeStore<T>(key: string, value: T): void {
  try {
    setItem(PREFIX + key, JSON.stringify(value))
  } catch {
    // Persistencia best-effort: la app sigue funcionando en memoria.
  }
}

/** Reinstala los datos semilla y cierra la sesión (tests y botón de reset). */
export function resetMockDb(): void {
  writeStore(KEYS.users, seedUsers)
  writeStore(KEYS.products, seedProducts)
  writeStore(KEYS.orders, seedOrders)
  writeStore(KEYS.storefront, seedStorefront)
  writeStore(KEYS.combos, seedCombos)
  writeStore(KEYS.dailyGifts, {})
  writeStore(KEYS.seedVersion, SEED_VERSION)
  removeItem(PREFIX + KEYS.session)
}

function ensureSeeded(): void {
  if (readStore<string>(KEYS.seedVersion, '') !== SEED_VERSION) {
    resetMockDb()
  }
}

export function readUsers(): StoredUser[] {
  ensureSeeded()
  return readStore<StoredUser[]>(KEYS.users, seedUsers)
}

export function saveUsers(users: StoredUser[]): void {
  writeStore(KEYS.users, users)
}

export function readProducts(): Product[] {
  ensureSeeded()
  return readStore<Product[]>(KEYS.products, seedProducts)
}

export function saveProducts(products: Product[]): void {
  writeStore(KEYS.products, products)
}

export function readOrders(): StoredOrder[] {
  ensureSeeded()
  return readStore<StoredOrder[]>(KEYS.orders, seedOrders)
}

export function saveOrders(orders: StoredOrder[]): void {
  writeStore(KEYS.orders, orders)
}

export function readStorefront(): StorefrontConfig {
  ensureSeeded()
  return readStore<StorefrontConfig>(KEYS.storefront, seedStorefront)
}

export function saveStorefront(config: StorefrontConfig): void {
  writeStore(KEYS.storefront, config)
}

export function readCombos(): Combo[] {
  ensureSeeded()
  return readStore<Combo[]>(KEYS.combos, seedCombos)
}

export function saveCombos(combos: Combo[]): void {
  writeStore(KEYS.combos, combos)
}

export function readDailyGifts(): Record<string, string> {
  ensureSeeded()
  return readStore<Record<string, string>>(KEYS.dailyGifts, {})
}

export function saveDailyGifts(gifts: Record<string, string>): void {
  writeStore(KEYS.dailyGifts, gifts)
}

export function readSessionUserId(): string | null {
  ensureSeeded()
  return readStore<string | null>(KEYS.session, null)
}

export function saveSessionUserId(userId: string | null): void {
  if (userId) writeStore(KEYS.session, userId)
  else removeItem(PREFIX + KEYS.session)
}

/** Latencia simulada: 300-800 ms por defecto; 0 en tests. */
let latencyOverride: number | null = null

export function setMockLatency(milliseconds: number | null): void {
  latencyOverride = milliseconds
}

export function mockDelay(): Promise<void> {
  const ms =
    latencyOverride ?? Math.round(300 + Math.random() * (800 - 300))
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms)
  })
}
