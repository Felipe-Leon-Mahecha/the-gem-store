// Tipos de dominio de The Gem Store.
// Fuente única de verdad para producto, carrito, órdenes y usuarios.

export type Rarity =
  | 'BASICO'
  | 'ESPECIAL'
  | 'EPICA'
  | 'DEMON'
  | 'VIP'
  | 'LEGENDARIO'
  | 'EXCLUSIVO'

export type ProductCategory = 'trail' | 'banner' | 'pass' | 'chest' | 'gems'

export type OrderStatus = 'pending' | 'processing' | 'completed' | 'cancelled'

export type UserRole = 'customer' | 'admin'

export interface Product {
  id: string
  name: string
  description: string
  price: number
  priceGems?: number
  category: ProductCategory
  rarity: Rarity
  imageUrl: string
  stock: number
  exclusive: boolean
  startsAt?: string
  expiresAt?: string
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
}

export interface UserProfile {
  uid: string
  email: string
  displayName: string
  role: UserRole
}

export type CartAction =
  | { type: 'ADD_ITEM'; payload: Product }
  | { type: 'REMOVE_ITEM'; payload: string }
  | { type: 'UPDATE_QTY'; payload: { id: string; quantity: number } }
  | { type: 'CLEAR_CART' }
