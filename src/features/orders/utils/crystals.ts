/**
 * Cristales = puntos de fidelidad. No son moneda del juego ni se compran.
 * 10 cristales por cada 1.00 gastado, redondeo hacia abajo.
 */
export const CRYSTALS_PER_UNIT = 10

export function calcCrystals(total: number): number {
  if (!Number.isFinite(total) || total <= 0) return 0
  return Math.floor(total * CRYSTALS_PER_UNIT)
}
