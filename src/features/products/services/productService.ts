import type { Product, ProductCategory, Rarity } from '../../../types/domain'

export interface ProductInput {
  name: string
  description: string
  price: number
  discountPercent?: number
  category: ProductCategory
  rarity: Rarity
  imageUrl: string
  thumbnailUrl?: string
  stock: number
  exclusive: boolean
  startsAt?: string
  expiresAt?: string
  visible: boolean
}

/**
 * Parámetros de listado paginado por cursor.
 *
 * El cursor es el id del último producto de la página anterior. Este diseño se
 * mapea directamente a Firestore:
 *   .where('visible', '==', true)
 *   .where('category', '==', category)
 *   .orderBy('order')
 *   .limit(pageSize)
 *   .startAfter(cursorDoc)
 */
export type ProductSort = 'rel' | 'asc' | 'desc' | 'discount'

export interface ProductListParams {
  category?: ProductCategory
  search?: string
  rarity?: Rarity
  sort?: ProductSort
  pageSize?: number
  cursor?: string
  /** Solo productos visibles en la tienda. */
  visibleOnly?: boolean
  /** Solo VIP/EXCLUSIVO (apartado Premium). */
  exclusiveOnly?: boolean
}

export interface ProductPage {
  items: Product[]
  /** Id del último producto entregado, o null si no hay más. */
  nextCursor: string | null
}

export interface ProductService {
  list(params?: ProductListParams): Promise<ProductPage>
  getById(id: string): Promise<Product | null>
  create(input: ProductInput): Promise<Product>
  update(id: string, input: Partial<ProductInput>): Promise<Product>
  remove(id: string): Promise<void>
  reorder(orderedIds: string[]): Promise<void>
}
