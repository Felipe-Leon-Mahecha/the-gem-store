import type { Product, ProductCategory, Rarity } from '../../types/domain'

/** Precio final aplicando el descuento opcional, redondeado a centavos. */
export function getFinalPrice(
  product: Pick<Product, 'price' | 'discountPercent'>,
): number {
  const discount = product.discountPercent ?? 0
  const clamped = Math.min(Math.max(discount, 0), 100)
  return Math.round(product.price * (1 - clamped / 100) * 100) / 100
}

export const CATEGORY_LABELS: Record<ProductCategory, string> = {
  trail: 'Trails',
  banner: 'Banners',
  pass: 'Pases',
  chest: 'Cofres',
}

export const CATEGORY_EMOJI: Record<ProductCategory, string> = {
  trail: '🌠',
  banner: '🚩',
  pass: '🎟️',
  chest: '🎁',
}

export const RARITIES: Rarity[] = [
  'BASICO',
  'ESPECIAL',
  'EPICA',
  'DEMON',
  'VIP',
  'LEGENDARIO',
  'EXCLUSIVO',
]
