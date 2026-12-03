import { beforeEach, describe, expect, it } from 'vitest'
import { formatCountdown } from '../shared/utils/time'
import { mockFlashOfferService, setMockLatency } from '../mocks'

beforeEach(() => {
  setMockLatency(0)
})

describe('formatCountdown', () => {
  it('formatea horas, minutos y segundos con dos dígitos', () => {
    expect(formatCountdown(0)).toBe('00:00:00')
    expect(formatCountdown(1000)).toBe('00:00:01')
    expect(formatCountdown(61_000)).toBe('00:01:01')
    expect(formatCountdown(3_661_000)).toBe('01:01:01')
  })

  it('admite más de 24 horas', () => {
    expect(formatCountdown(90_000_000)).toBe('25:00:00')
  })

  it('protege contra valores negativos o no finitos', () => {
    expect(formatCountdown(-5000)).toBe('00:00:00')
    expect(formatCountdown(Number.NaN)).toBe('00:00:00')
    expect(formatCountdown(Number.POSITIVE_INFINITY)).toBe('00:00:00')
  })
})

describe('mockFlashOfferService', () => {
  it('devuelve una oferta con descuento y fecha de fin válida', async () => {
    const offer = await mockFlashOfferService.getActive()

    expect(offer).not.toBeNull()
    expect(offer?.productId).toBe('dark-aurora-blue')
    expect(offer?.discountPercent).toBeGreaterThan(0)
    expect(offer?.discountPercent).toBeLessThanOrEqual(100)
    expect(Number.isFinite(new Date(offer?.endsAt ?? '').getTime())).toBe(true)
  })
})
