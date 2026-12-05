// Tipos de dominio de The Gem Store.
// Fuente única de verdad para producto, carrito, órdenes, usuarios y portada.

export type Rarity =
  | 'BASICO'
  | 'ESPECIAL'
  | 'EPICA'
  | 'DEMON'
  | 'VIP'
  | 'LEGENDARIO'
  | 'EXCLUSIVO'

export type ProductCategory = 'banner' | 'pass'

export type OrderStatus = 'pending' | 'processing' | 'completed' | 'cancelled'

export type UserRole = 'customer' | 'admin'

export interface Product {
  id: string
  name: string
  description: string
  price: number
  discountPercent?: number
  category: ProductCategory
  rarity: Rarity
  imageUrl: string
  /** Versión 640 px para tarjetas; si falta se usa imageUrl. */
  thumbnailUrl?: string
  stock: number
  exclusive: boolean
  startsAt?: string
  expiresAt?: string
  visible: boolean
}

export interface CartItem extends Product {
  quantity: number
}

export interface OrderItem {
  productId: string
  name: string
  price: number
  quantity: number
}

export interface Order {
  id: string
  userId: string
  items: OrderItem[]
  total: number
  status: OrderStatus
  createdAt: Date
  crystalsEarned: number
}

export interface UserProfile {
  uid: string
  email: string
  displayName: string
  role: UserRole
  crystals: number
}

export interface StorefrontSection {
  id: string
  title: string
  productIds: string[]
  visibleCount: number
}

export interface FlashOffer {
  id: string
  productId: string
  discountPercent: number
  endsAt: string
}

export interface Combo {
  id: string
  name: string
  description: string
  productIds: string[]
  /** Precio cerrado del pack, en dinero real simulado. */
  price: number
  imageUrl?: string
}

export interface StorefrontConfig {
  seasonTitle: string
  showPromos: boolean
  featuredProductId: string
  sections: StorefrontSection[]
}

export type CartAction =
  | { type: 'ADD_ITEM'; payload: Product }
  | { type: 'REMOVE_ITEM'; payload: string }
  | { type: 'UPDATE_QTY'; payload: { id: string; quantity: number } }
  | { type: 'CLEAR_CART' }
