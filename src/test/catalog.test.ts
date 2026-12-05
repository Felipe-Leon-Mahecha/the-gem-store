import { beforeEach, describe, expect, it } from 'vitest'
import { mockProductService, resetMockDb, setMockLatency } from '../mocks'
import { seedCombos, seedProducts, seedStorefront } from '../mocks/seed'
import { demoPrice } from '../mocks/seed/pricing'
import { getFinalPrice, RARITIES } from '../shared/utils/product'

beforeEach(() => {
  setMockLatency(0)
  resetMockDb()
})

describe('integridad del seed del catálogo', () => {
  it('contiene 59 productos con ids únicos', () => {
    expect(seedProducts).toHaveLength(59)
    expect(new Set(seedProducts.map((product) => product.id)).size).toBe(
      seedProducts.length,
    )
  })

  it('solo usa las categorías con arte real', () => {
    const categories = new Set(seedProducts.map((product) => product.category))
    expect([...categories].sort()).toEqual(['banner', 'pass'])
  })

  it('cubre todas las rarezas de la tienda', () => {
    const rarities = new Set(seedProducts.map((product) => product.rarity))
    expect([...rarities].sort()).toEqual([...RARITIES].sort())
  })

  it('apunta cada producto a su WebP y a su miniatura', () => {
    for (const product of seedProducts) {
      const base = `/images/products/${product.category}/${product.id}`
      expect(product.imageUrl).toBe(`${base}.webp`)
      expect(product.thumbnailUrl).toBe(`${base}-card.webp`)
    }
  })

  it('usa el precio demo por rareza y categoría', () => {
    for (const product of seedProducts) {
      expect(product.price).toBe(demoPrice(product.rarity, product.category))
    }
  })

  it('limita el stock de los exclusivos y deja alto el del resto', () => {
    for (const product of seedProducts) {
      if (product.exclusive) {
        expect(product.stock).toBe(50)
      } else {
        expect(product.stock).toBe(999)
      }
    }
  })

  it('solo aplica descuentos a unos pocos productos', () => {
    const discounted = seedProducts.filter(
      (product) => (product.discountPercent ?? 0) > 0,
    )
    expect(discounted.length).toBeGreaterThan(0)
    expect(discounted.length).toBeLessThanOrEqual(6)
    for (const product of discounted) {
      expect(product.discountPercent).toBeGreaterThan(0)
      expect(product.discountPercent).toBeLessThan(100)
    }
  })

  it('la portada y los combos solo referencian productos existentes', () => {
    const ids = new Set(seedProducts.map((product) => product.id))

    expect(ids.has(seedStorefront.featuredProductId)).toBe(true)
    for (const section of seedStorefront.sections) {
      for (const productId of section.productIds) {
        expect(ids.has(productId)).toBe(true)
      }
    }
    for (const combo of seedCombos) {
      expect(combo.productIds.length).toBeGreaterThanOrEqual(2)
      for (const productId of combo.productIds) {
        expect(ids.has(productId)).toBe(true)
      }
    }
  })
})

describe('paginación por cursor del mock', () => {
  it('entrega lotes de 12 y un cursor mientras haya más', async () => {
    const page = await mockProductService.list({ pageSize: 12 })

    expect(page.items).toHaveLength(12)
    expect(page.nextCursor).toBe(page.items[11].id)
  })

  it('recorre todo el catálogo sin repetir ni perder productos', async () => {
    const collected: string[] = []
    let cursor: string | undefined

    for (let pageNumber = 0; pageNumber < 50; pageNumber += 1) {
      const page = await mockProductService.list({ pageSize: 12, cursor })
      collected.push(...page.items.map((product) => product.id))
      cursor = page.nextCursor ?? undefined
      if (!cursor) break
    }

    expect(collected).toHaveLength(seedProducts.length)
    expect(new Set(collected).size).toBe(seedProducts.length)
  })

  it('devuelve nextCursor null en la última página', async () => {
    const page = await mockProductService.list({ pageSize: 1000 })

    expect(page.items).toHaveLength(seedProducts.length)
    expect(page.nextCursor).toBeNull()
  })

  it('filtra por categoría antes de paginar', async () => {
    const page = await mockProductService.list({ category: 'pass', pageSize: 100 })

    expect(page.items).toHaveLength(2)
    expect(page.items.every((product) => product.category === 'pass')).toBe(true)
  })

  it('filtra por rareza y por apartado premium', async () => {
    const exclusivos = await mockProductService.list({
      rarity: 'EXCLUSIVO',
      pageSize: 100,
    })
    expect(exclusivos.items.length).toBeGreaterThan(0)
    expect(
      exclusivos.items.every((product) => product.rarity === 'EXCLUSIVO'),
    ).toBe(true)

    const premium = await mockProductService.list({
      exclusiveOnly: true,
      pageSize: 100,
    })
    expect(premium.items.length).toBeGreaterThan(0)
    expect(
      premium.items.every(
        (product) =>
          product.exclusive ||
          product.rarity === 'VIP' ||
          product.rarity === 'EXCLUSIVO',
      ),
    ).toBe(true)
  })

  it('busca por nombre o descripción', async () => {
    const page = await mockProductService.list({ search: 'leyendas', pageSize: 100 })

    expect(page.items.length).toBeGreaterThan(0)
    for (const product of page.items) {
      expect(
        `${product.name} ${product.description}`.toLowerCase(),
      ).toContain('leyendas')
    }
  })

  it('ordena por precio final de forma ascendente', async () => {
    const page = await mockProductService.list({ sort: 'asc', pageSize: 100 })
    const prices = page.items.map((product) => getFinalPrice(product))

    expect(prices).toEqual([...prices].sort((a, b) => a - b))
  })
})

describe('precio con descuento', () => {
  it('redondea el precio final a centavos', () => {
    expect(getFinalPrice({ price: 8.99, discountPercent: 15 })).toBe(7.64)
    expect(getFinalPrice({ price: 10, discountPercent: 50 })).toBe(5)
    expect(getFinalPrice({ price: 10 })).toBe(10)
  })

  it('el destacado de Leyendas refleja su descuento real', () => {
    const perla = seedProducts.find(
      (product) => product.id === 'banner-leyendas-perla',
    )

    expect(perla).toBeDefined()
    expect(perla?.price).toBe(8.99)
    expect(perla?.discountPercent).toBe(15)
    expect(perla && getFinalPrice(perla)).toBe(7.64)
  })
})
