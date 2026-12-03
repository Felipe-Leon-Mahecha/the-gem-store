import { useEffect, useState } from 'react'
import { formatCountdown } from '../utils/time'

/**
 * Cuenta regresiva de 1 segundo. Devuelve el tiempo restante en ms,
 * la etiqueta HH:MM:SS y si la fecha ya pasó.
 */
export function useCountdown(endsAt: string | null | undefined) {
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    if (!endsAt) return
    const interval = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(interval)
  }, [endsAt])

  const target = endsAt ? new Date(endsAt).getTime() : Number.NaN
  const remaining = Number.isFinite(target) ? Math.max(0, target - now) : 0

  return {
    remaining,
    expired: remaining <= 0,
    label: formatCountdown(remaining),
  }
}
