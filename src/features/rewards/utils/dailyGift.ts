export const DAILY_GIFT_CRYSTALS = 25

export interface DailyGiftStatus {
  available: boolean
  lastClaimedAt: string | null
  nextAvailableAt: string | null
}

/** Clave local YYYY-MM-DD para comparar días del calendario. */
export function toDayKey(value: Date | string): string {
  const date = value instanceof Date ? value : new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function nextDayStart(now: Date): Date {
  const next = new Date(now)
  next.setHours(24, 0, 0, 0)
  return next
}

/**
 * Estado del regalo diario: un reclamo por día de calendario local.
 * Función pura para poder probarla sin tocar localStorage.
 */
export function resolveDailyGift(
  lastClaimedAt: string | null | undefined,
  now: Date = new Date(),
): DailyGiftStatus {
  if (!lastClaimedAt) {
    return { available: true, lastClaimedAt: null, nextAvailableAt: null }
  }

  const claimed = new Date(lastClaimedAt)
  if (Number.isNaN(claimed.getTime())) {
    return { available: true, lastClaimedAt: null, nextAvailableAt: null }
  }

  if (toDayKey(claimed) !== toDayKey(now)) {
    return { available: true, lastClaimedAt, nextAvailableAt: null }
  }

  return {
    available: false,
    lastClaimedAt,
    nextAvailableAt: nextDayStart(now).toISOString(),
  }
}
