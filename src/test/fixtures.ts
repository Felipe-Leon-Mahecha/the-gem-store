import type { CartItem, Product, UserProfile } from '../types/domain'

export const customerUser: UserProfile = {
  uid: 'user-customer',
  email: 'jugador@thegem.demo',
  displayName: 'Jugador',
  role: 'customer',
  crystals: 250,
}

export const adminUser: UserProfile = {
  uid: 'user-admin',
  email: 'admin@thegem.demo',
  displayName: 'Admin',
  role: 'admin',
  crystals: 480,
}

export const sampleProduct: Product = {
  id: 'product-test',
  name: 'Banner de Prueba',
  description: 'Producto de prueba para los tests.',
  price: 10,
  category: 'banner',
  rarity: 'EPICA',
  imageUrl: '',
  stock: 5,
  exclusive: false,
  visible: true,
}

export function makeProduct(overrides: Partial<Product> = {}): Product {
  return { ...sampleProduct, ...overrides }
}

export function makeCartItem(overrides: Partial<CartItem> = {}): CartItem {
  return { ...sampleProduct, quantity: 1, ...overrides }
}
