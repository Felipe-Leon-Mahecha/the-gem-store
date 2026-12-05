import type { Product, Rarity } from '../../types/domain'
import {
  CATEGORY_EMOJI,
  CATEGORY_LABELS,
  PRODUCT_CATEGORIES,
} from '../../features/products/categories'

export { CATEGORY_EMOJI, CATEGORY_LABELS }

/** Precio final aplicando el descuento opcional, redondeado a centavos. */
export function getFinalPrice(
  product: Pick<Product, 'price' | 'discountPercent'>,
): number {
  const discount = product.discountPercent ?? 0
  const clamped = Math.min(Math.max(discount, 0), 100)
  return Math.round(product.price * (1 - clamped / 100) * 100) / 100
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

export const CATEGORY_OPTIONS = PRODUCT_CATEGORIES.map((category) => ({
  value: category.id,
  label: category.label,
  icon: CATEGORY_EMOJI[category.id],
}))
