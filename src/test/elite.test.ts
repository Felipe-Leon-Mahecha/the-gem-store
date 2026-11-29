import { describe, expect, it } from 'vitest'
import {
  ELITE_LEVELS,
  getEliteLevel,
  getEliteProgress,
  getNextEliteLevel,
  normalizeCrystals,
} from '../features/elite/utils/levels'

describe('niveles Elite', () => {
  it('empieza en Bronce con 0 cristales', () => {
    expect(getEliteLevel(0).id).toBe('bronce')
  })

  it('sube de nivel en los umbrales exactos', () => {
    expect(getEliteLevel(149).id).toBe('bronce')
    expect(getEliteLevel(150).id).toBe('plata')
    expect(getEliteLevel(400).id).toBe('oro')
    expect(getEliteLevel(900).id).toBe('diamante')
    expect(getEliteLevel(1800).id).toBe('leyenda')
    expect(getEliteLevel(9999).id).toBe('leyenda')
  })

  it('normaliza valores inválidos o negativos a 0', () => {
    expect(normalizeCrystals(-50)).toBe(0)
    expect(normalizeCrystals(Number.NaN)).toBe(0)
    expect(normalizeCrystals(Number.POSITIVE_INFINITY)).toBe(0)
    expect(normalizeCrystals(250.9)).toBe(250)
    expect(getEliteLevel(-10).id).toBe('bronce')
  })

  it('devuelve el siguiente nivel o null en el máximo', () => {
    expect(getNextEliteLevel(0)?.id).toBe('plata')
    expect(getNextEliteLevel(250)?.id).toBe('oro')
    expect(getNextEliteLevel(1800)).toBeNull()
  })

  it('calcula el progreso dentro del nivel actual', () => {
    const progress = getEliteProgress(250)

    expect(progress.level.id).toBe('plata')
    expect(progress.next?.id).toBe('oro')
    expect(progress.missing).toBe(150)
    expect(progress.percent).toBe(40)
  })

  it('marca 100% en el nivel máximo', () => {
    const progress = getEliteProgress(2000)

    expect(progress.level.id).toBe('leyenda')
    expect(progress.next).toBeNull()
    expect(progress.missing).toBe(0)
    expect(progress.percent).toBe(100)
  })

  it('mantiene los umbrales ordenados de menor a mayor', () => {
    const thresholds = ELITE_LEVELS.map((level) => level.minCrystals)
    const sorted = [...thresholds].sort((a, b) => a - b)

    expect(thresholds).toEqual(sorted)
    expect(thresholds[0]).toBe(0)
  })
})
