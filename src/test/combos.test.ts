import { beforeEach, describe, expect, it } from 'vitest'
import type { Combo } from '../types/domain'
import {
  comboDiscountPercent,
  comboRegularPrice,
  comboToProduct,
  resolveComboProducts,
} from '../features/combos/utils/combo'
import { mockComboService, resetMockDb, setMockLatency } from '../mocks'
import { makeProduct } from './fixtures'

const products = [
  makeProduct({ id: 'a', name: 'Producto A', price: 10, discountPercent: 50, stock: 4 }),
  makeProduct({ id: 'b', name: 'Producto B', price: 5, stock: 9, imageUrl: '/images/b.png' }),
]

const combo: Combo = {
  id: 'c1',
  name: 'Combo de prueba',
  description: 'Dos productos juntos.',
  productIds: ['a', 'b'],
  price: 8,
}

beforeEach(() => {
  setMockLatency(0)
  resetMockDb()
})

describe('utilidades de combos', () => {
  it('resuelve solo los productos existentes en el catálogo', () => {
    const resolved = resolveComboProducts(
      { ...combo, productIds: ['a', 'fantasma', 'b'] },
      products,
    )

    expect(resolved.map((product) => product.id)).toEqual(['a', 'b'])
  })

  it('calcula el precio regular con descuentos aplicados', () => {
    expect(comboRegularPrice(combo, products)).toBe(10)
  })

  it('calcula el porcentaje de ahorro del pack', () => {
    expect(comboDiscountPercent(combo, products)).toBe(20)
    expect(
      comboDiscountPercent({ ...combo, price: 12 }, products),
    ).toBe(0)
  })

  it('convierte el combo en un único producto de carrito', () => {
    const product = comboToProduct(combo, products)

    expect(product).toMatchObject({
      id: 'combo-c1',
      name: 'Combo de prueba',
      price: 8,
      category: 'banner',
      rarity: 'LEGENDARIO',
      stock: 4,
      imageUrl: products[0].imageUrl,
      visible: true,
    })
  })

  it('usa stock 0 si no queda ningún producto disponible', () => {
    const product = comboToProduct({ ...combo, productIds: ['fantasma'] }, products)

    expect(product.stock).toBe(0)
    expect(product.imageUrl).toBe('')
  })
})

describe('mockComboService', () => {
  it('lista los combos de la semilla', async () => {
    const combos = await mockComboService.list()

    expect(combos.length).toBeGreaterThanOrEqual(3)
    expect(new Set(combos.map((item) => item.id)).size).toBe(combos.length)
    expect(combos.every((item) => item.productIds.length >= 2)).toBe(true)
    expect(combos.every((item) => item.price > 0)).toBe(true)
  })
})
