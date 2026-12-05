import type {
  ProductInput,
  ProductListParams,
  ProductPage,
  ProductService,
} from '../features/products/services/productService'
import type { Product } from '../types/domain'
import { getFinalPrice } from '../shared/utils/product'
import {
  mockDelay,
  readProducts,
  readStorefront,
  saveProducts,
  saveStorefront,
} from './db'

function createId(): string {
  return `prod-${Date.now().toString(36)}`
}

/**
 * Paginación en memoria equivalente a Firestore:
 * filtros -> orden estable -> limit(pageSize) -> startAfter(cursor).
 */
function paginate(
  products: Product[],
  params: ProductListParams,
): ProductPage {
  const category = params.category
  const rarity = params.rarity
  const query = params.search?.trim().toLowerCase() ?? ''

  let filtered = products
  if (params.visibleOnly) {
    filtered = filtered.filter((product) => product.visible)
  }
  if (params.exclusiveOnly) {
    filtered = filtered.filter(
      (product) => product.exclusive || product.rarity === 'VIP' || product.rarity === 'EXCLUSIVO',
    )
  }
  if (category) {
    filtered = filtered.filter((product) => product.category === category)
  }
  if (rarity) {
    filtered = filtered.filter((product) => product.rarity === rarity)
  }
  if (query) {
    filtered = filtered.filter(
      (product) =>
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query),
    )
  }

  if (params.sort === 'asc') {
    filtered = [...filtered].sort((a, b) => getFinalPrice(a) - getFinalPrice(b))
  } else if (params.sort === 'desc') {
    filtered = [...filtered].sort((a, b) => getFinalPrice(b) - getFinalPrice(a))
  } else if (params.sort === 'discount') {
    filtered = [...filtered].sort(
      (a, b) => (b.discountPercent ?? 0) - (a.discountPercent ?? 0),
    )
  }

  const pageSize =
    params.pageSize && params.pageSize > 0
      ? Math.floor(params.pageSize)
      : filtered.length

  let start = 0
  if (params.cursor) {
    const index = filtered.findIndex((product) => product.id === params.cursor)
    start = index >= 0 ? index + 1 : 0
  }

  const items = filtered.slice(start, start + pageSize)
  const hasMore = start + pageSize < filtered.length
  const nextCursor = hasMore && items.length > 0 ? items[items.length - 1].id : null

  return { items, nextCursor }
}

export const mockProductService: ProductService = {
  async list(params: ProductListParams = {}): Promise<ProductPage> {
    await mockDelay()
    return paginate(readProducts(), params)
  },

  async getById(id: string): Promise<Product | null> {
    await mockDelay()
    return readProducts().find((product) => product.id === id) ?? null
  },

  async create(input: ProductInput): Promise<Product> {
    await mockDelay()
    const products = readProducts()
    const product: Product = { ...input, id: createId() }
    saveProducts([...products, product])
    return product
  },

  async update(id: string, input: Partial<ProductInput>): Promise<Product> {
    await mockDelay()
    const products = readProducts()
    const current = products.find((product) => product.id === id)

    if (!current) throw new Error('El producto ya no existe.')

    const updated: Product = { ...current, ...input, id: current.id }
    saveProducts(products.map((product) => (product.id === id ? updated : product)))
    return updated
  },

  async remove(id: string): Promise<void> {
    await mockDelay()
    saveProducts(readProducts().filter((product) => product.id !== id))

    // Limpia referencias en la portada para no dejar huecos.
    const storefront = readStorefront()
    saveStorefront({
      ...storefront,
      featuredProductId:
        storefront.featuredProductId === id ? '' : storefront.featuredProductId,
      sections: storefront.sections.map((section) => ({
        ...section,
        productIds: section.productIds.filter((productId) => productId !== id),
      })),
    })
  },

  async reorder(orderedIds: string[]): Promise<void> {
    await mockDelay()
    const products = readProducts()
    const byId = new Map(products.map((product) => [product.id, product]))
    const ordered = orderedIds
      .map((id) => byId.get(id))
      .filter((product): product is Product => product !== undefined)
    const remaining = products.filter((product) => !orderedIds.includes(product.id))
    saveProducts([...ordered, ...remaining])
  },
}
