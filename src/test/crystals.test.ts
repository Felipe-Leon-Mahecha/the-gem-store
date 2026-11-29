import { describe, expect, it } from 'vitest'
import { calcCrystals, CRYSTALS_PER_UNIT } from '../features/orders/utils/crystals'

describe('calcCrystals', () => {
  it('usa 10 cristales por unidad', () => {
    expect(CRYSTALS_PER_UNIT).toBe(10)
  })

  it('redondea hacia abajo el total', () => {
    expect(calcCrystals(1)).toBe(10)
    expect(calcCrystals(1.99)).toBe(19)
    expect(calcCrystals(8.49)).toBe(84)
    expect(calcCrystals(0.05)).toBe(0)
  })

  it('devuelve 0 para totales inválidos o no positivos', () => {
    expect(calcCrystals(0)).toBe(0)
    expect(calcCrystals(-5)).toBe(0)
    expect(calcCrystals(Number.NaN)).toBe(0)
    expect(calcCrystals(Number.POSITIVE_INFINITY)).toBe(0)
  })
})
