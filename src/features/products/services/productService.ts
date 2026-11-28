import type { Product, ProductCategory, Rarity } from '../../../types/domain'

export interface ProductInput {
  name: string
  description: string
  price: number
  discountPercent?: number
  category: ProductCategory
  rarity: Rarity
  imageUrl: string
  stock: number
  exclusive: boolean
  startsAt?: string
  expiresAt?: string
  visible: boolean
}

export interface ProductService {
  list(): Promise<Product[]>
  getById(id: string): Promise<Product | null>
  create(input: ProductInput): Promise<Product>
  update(id: string, input: Partial<ProductInput>): Promise<Product>
  remove(id: string): Promise<void>
  reorder(orderedIds: string[]): Promise<void>
}
