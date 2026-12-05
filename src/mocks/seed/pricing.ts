import type { ProductCategory, Rarity } from '../../types/domain'

/**
 * PRECIOS DEMO EN DINERO REAL SIMULADO.
 *
 * Los precios del juego son monedas internas (monedas/rubíes), así que no se
 * usan en la tienda web. Esta tabla asigna un precio ficticio por rareza para
 * el Proyecto Integrador. Cambiar aquí y volver a sembrar los datos.
 */
export const PRICE_BY_RARITY: Record<Rarity, number> = {
  BASICO: 1.99,
  ESPECIAL: 2.99,
  EPICA: 4.99,
  DEMON: 5.99,
  VIP: 6.99,
  LEGENDARIO: 8.99,
  EXCLUSIVO: 12.99,
}

/**
 * Variación por categoría. Los pases incluyen acceso a una temporada completa,
 * por eso cuestan un 30 % más que un banner de la misma rareza.
 */
export const CATEGORY_PRICE_MULTIPLIER: Record<ProductCategory, number> = {
  banner: 1,
  pass: 1.3,
}

/** Precio demo terminado en .99, sin inventar valores fuera de la tabla base. */
export function demoPrice(rarity: Rarity, category: ProductCategory): number {
  const base = PRICE_BY_RARITY[rarity] * CATEGORY_PRICE_MULTIPLIER[category]
  return Math.round((Math.ceil(base) - 0.01) * 100) / 100
}

/**
 * Descuentos demo: solo un puñado de productos, para que el catálogo no se vea
 * artificialmente rebajado. El resto queda sin descuento.
 */
export const DISCOUNT_BY_ID: Record<string, number> = {
  'abstracto-fuego-rojo': 30,
  'dark-aurora-blue': 20,
  'vip-placeholder-05': 25,
  'banner-leyendas-perla': 15,
  'ruby-pass-vip-leyendas': 10,
}

/** Stock alto por defecto; los exclusivos quedan limitados a 50. */
export const DEFAULT_STOCK = 999
export const EXCLUSIVE_STOCK = 50
