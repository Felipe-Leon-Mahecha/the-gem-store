import type { IconName } from '../../../shared/components/Icon'

export interface EliteLevel {
  id: string
  name: string
  minCrystals: number
  icon: IconName
  /** Clases de color para tarjetas y textos. */
  textClass: string
  borderClass: string
  gradientClass: string
  perks: string[]
}

/**
 * Niveles del club Elite calculados solo con cristales de fidelidad.
 * Los cristales no se compran: se ganan comprando en la tienda.
 */
export const ELITE_LEVELS: EliteLevel[] = [
  {
    id: 'bronce',
    name: 'Bronce',
    minCrystals: 0,
    icon: 'medal',
    textClass: 'text-[#E0A46A]',
    borderClass: 'border-[#E0A46A]/40',
    gradientClass: 'from-[#3a2415] to-surface',
    perks: ['Insignia Bronce en tu perfil', 'Acceso al club Elite'],
  },
  {
    id: 'plata',
    name: 'Plata',
    minCrystals: 150,
    icon: 'medal',
    textClass: 'text-[#C9D6E8]',
    borderClass: 'border-[#C9D6E8]/40',
    gradientClass: 'from-[#2a3344] to-surface',
    perks: ['Insignia Plata en tu perfil', 'Marco plateado de avatar'],
  },
  {
    id: 'oro',
    name: 'Oro',
    minCrystals: 400,
    icon: 'medal',
    textClass: 'text-accent-gold',
    borderClass: 'border-accent-gold/50',
    gradientClass: 'from-[#2a2210] to-surface',
    perks: ['Insignia Oro en tu perfil', 'Marco dorado de avatar'],
  },
  {
    id: 'diamante',
    name: 'Diamante',
    minCrystals: 900,
    icon: 'gem',
    textClass: 'text-accent-cyan',
    borderClass: 'border-accent-cyan/50',
    gradientClass: 'from-[#0d2a33] to-surface',
    perks: ['Insignia Diamante en tu perfil', 'Nombre resaltado en la tienda'],
  },
  {
    id: 'leyenda',
    name: 'Leyenda',
    minCrystals: 1800,
    icon: 'crown',
    textClass: 'text-accent-purple',
    borderClass: 'border-accent-purple/50',
    gradientClass: 'from-[#251238] to-surface',
    perks: ['Insignia Leyenda en tu perfil', 'Acceso anticipado a colecciones'],
  },
]

export function normalizeCrystals(crystals: number): number {
  if (!Number.isFinite(crystals)) return 0
  return Math.max(0, Math.floor(crystals))
}

export function getEliteLevel(crystals: number): EliteLevel {
  const value = normalizeCrystals(crystals)
  let current = ELITE_LEVELS[0]
  for (const level of ELITE_LEVELS) {
    if (value >= level.minCrystals) current = level
  }
  return current
}

export function getNextEliteLevel(crystals: number): EliteLevel | null {
  const value = normalizeCrystals(crystals)
  return ELITE_LEVELS.find((level) => level.minCrystals > value) ?? null
}

export interface EliteProgress {
  level: EliteLevel
  next: EliteLevel | null
  missing: number
  percent: number
}

export function getEliteProgress(crystals: number): EliteProgress {
  const value = normalizeCrystals(crystals)
  const level = getEliteLevel(value)
  const next = getNextEliteLevel(value)

  if (!next) {
    return { level, next: null, missing: 0, percent: 100 }
  }

  const span = next.minCrystals - level.minCrystals
  const done = value - level.minCrystals
  const percent = span > 0 ? Math.round((done / span) * 100) : 0

  return {
    level,
    next,
    missing: next.minCrystals - value,
    percent: Math.min(100, Math.max(0, percent)),
  }
}
