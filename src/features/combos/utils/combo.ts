import type { Combo, Product } from '../../../types/domain'
import { getFinalPrice } from '../../../shared/utils/product'

/** Productos del combo presentes en el catálogo visible. */
export function resolveComboProducts(combo: Combo, products: Product[]): Product[] {
  const byId = new Map(products.map((product) => [product.id, product]))
  return combo.productIds
    .map((productId) => byId.get(productId))
    .filter((product): product is Product => product !== undefined)
}

export function comboRegularPrice(combo: Combo, products: Product[]): number {
  const total = resolveComboProducts(combo, products).reduce(
    (sum, product) => sum + getFinalPrice(product),
    0,
  )
  return Math.round(total * 100) / 100
}

export function comboDiscountPercent(combo: Combo, products: Product[]): number {
  const regular = comboRegularPrice(combo, products)
  if (regular <= 0 || combo.price >= regular) return 0
  return Math.round(((regular - combo.price) / regular) * 100)
}

/**
 * Convierte el combo en un único ítem de carrito con el precio cerrado del
 * pack. Así el total del carrito coincide con lo que se muestra en la tarjeta.
 */
export function comboToProduct(combo: Combo, products: Product[]): Product {
  const included = resolveComboProducts(combo, products)
  const stock = included.length > 0
    ? Math.min(...included.map((product) => product.stock))
    : 0

  return {
    id: `combo-${combo.id}`,
    name: combo.name,
    description: combo.description,
    price: combo.price,
    category: 'banner',
    rarity: 'LEGENDARIO',
    imageUrl: combo.imageUrl ?? included[0]?.imageUrl ?? '',
    stock,
    exclusive: false,
    visible: true,
  }
}
