import { describe, expect, it } from 'vitest'
import { formatPrice } from '../shared/utils/currency'

describe('formatPrice', () => {
  it('formatea en USD con dos decimales', () => {
    expect(formatPrice(9.99)).toBe('$9.99')
    expect(formatPrice(0)).toBe('$0.00')
  })

  it('usa separador de miles', () => {
    expect(formatPrice(1234.5)).toBe('$1,234.50')
  })

  it('protege contra valores no finitos', () => {
    expect(formatPrice(Number.NaN)).toBe('$0.00')
    expect(formatPrice(Number.POSITIVE_INFINITY)).toBe('$0.00')
  })
})
