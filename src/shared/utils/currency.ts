/**
 * Moneda única de la tienda (pago real SIMULADO).
 * Cambia esta constante a 'COP' para mostrar pesos colombianos en toda la app.
 */
export const CURRENCY = 'USD' as const

const LOCALE_BY_CURRENCY: Record<string, string> = {
  USD: 'en-US',
  COP: 'es-CO',
  MXN: 'es-MX',
  EUR: 'es-ES',
}

const formatter = new Intl.NumberFormat(LOCALE_BY_CURRENCY[CURRENCY] ?? 'en-US', {
  style: 'currency',
  currency: CURRENCY,
})

export function formatPrice(value: number): string {
  const safeValue = Number.isFinite(value) ? value : 0
  return formatter.format(safeValue)
}
