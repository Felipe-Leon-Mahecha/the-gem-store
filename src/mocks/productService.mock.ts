import type {
  ProductInput,
  ProductService,
} from '../features/products/services/productService'
import type { Product } from '../types/domain'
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

export const mockProductService: ProductService = {
  async list(): Promise<Product[]> {
    await mockDelay()
    return readProducts()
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
