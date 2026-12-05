import type { Product, ProductCategory, Rarity } from '../../types/domain'
import {
  DEFAULT_STOCK,
  DISCOUNT_BY_ID,
  EXCLUSIVE_STOCK,
  demoPrice,
} from './pricing'

/**
 * Catálogo curado con arte real de THE GEM (Godot).
 *
 * Fuente de nombres, rarezas y fechas:
 *   assets/Imagenes/Banners/banners.catalog.js
 * Arte convertido con scripts/import-assets.mjs.
 *
 * No hay arte de skins, trails, cofres, marcos, emotes ni potenciadores en el
 * repositorio del juego; por eso la tienda solo vende banners y pases.
 */

const LEYENDAS_START = '2026-07-01T00:00:00.000Z'
const LEYENDAS_END = '2027-02-28T23:59:59.000Z'
const NUEVOS_START = '2026-07-08T00:00:00.000Z'

interface SeedProductInput {
  id: string
  name: string
  rarity: Rarity
  category: ProductCategory
  description?: string
  exclusive?: boolean
  startsAt?: string
  expiresAt?: string
}

function defaultDescription(
  category: ProductCategory,
  rarity: Rarity,
): string {
  if (category === 'pass') {
    return 'Pase de temporada de THE GEM con recompensas para tu colección.'
  }
  if (rarity === 'VIP') {
    return 'Banner exclusivo de la tienda VIP de THE GEM.'
  }
  if (rarity === 'LEGENDARIO' || rarity === 'EXCLUSIVO') {
    return 'Banner premium de la Temporada Leyendas de THE GEM.'
  }
  return 'Banner coleccionable de THE GEM para personalizar tu perfil.'
}

function makeProduct(input: SeedProductInput): Product {
  const exclusive =
    input.exclusive ?? (input.rarity === 'VIP' || input.rarity === 'EXCLUSIVO')
  const discount = DISCOUNT_BY_ID[input.id]
  const base = `/images/products/${input.category}/${input.id}`

  return {
    id: input.id,
    name: input.name,
    description:
      input.description ?? defaultDescription(input.category, input.rarity),
    price: demoPrice(input.rarity, input.category),
    ...(discount ? { discountPercent: discount } : {}),
    category: input.category,
    rarity: input.rarity,
    imageUrl: `${base}.webp`,
    thumbnailUrl: `${base}-card.webp`,
    stock: exclusive ? EXCLUSIVE_STOCK : DEFAULT_STOCK,
    exclusive,
    startsAt: input.startsAt,
    expiresAt: input.expiresAt,
    visible: true,
  }
}

const seasonal = {
  startsAt: LEYENDAS_START,
  expiresAt: LEYENDAS_END,
}

const recienLlegado = {
  startsAt: NUEVOS_START,
}

export const seedProducts: Product[] = [
  // Temporada Leyendas y pases (primero para que la portada cargue completa).
  makeProduct({
    id: 'banner-leyendas-perla',
    name: 'Perla de Leyendas',
    rarity: 'LEGENDARIO',
    category: 'banner',
    ...seasonal,
  }),
  makeProduct({
    id: 'banner-leyendas-rosaceo',
    name: 'Rosáceo de Leyendas',
    rarity: 'LEGENDARIO',
    category: 'banner',
    ...seasonal,
  }),
  makeProduct({
    id: 'banner-leyendas-exclusivo',
    name: 'Exclusivo de Leyendas',
    rarity: 'EXCLUSIVO',
    category: 'banner',
    ...seasonal,
  }),
  makeProduct({
    id: 'banner-leyendas-campeones',
    name: 'Campeones de Leyendas',
    rarity: 'DEMON',
    category: 'banner',
    description: 'Banner de recompensa de la Temporada Leyendas.',
    ...seasonal,
  }),
  makeProduct({
    id: 'banner-leyendas-racha-ganadora',
    name: 'Racha Ganadora de Leyendas',
    rarity: 'DEMON',
    category: 'banner',
    description: 'Banner de recompensa de la Temporada Leyendas.',
    ...seasonal,
  }),
  makeProduct({
    id: 'ruby-pass-vip-leyendas',
    name: 'Ruby Pass VIP de Leyendas',
    rarity: 'EXCLUSIVO',
    category: 'pass',
    description: 'Pase premium de la Temporada Leyendas con recompensas exclusivas.',
    ...seasonal,
  }),
  makeProduct({
    id: 'ruby-pass-free-leyendas',
    name: 'Ruby Pass Free de Leyendas',
    rarity: 'VIP',
    category: 'pass',
    description: 'Pase gratuito de la Temporada Leyendas.',
    ...seasonal,
  }),

  // Tienda VIP.
  makeProduct({
    id: 'dracula-edition',
    name: 'El Dracula',
    rarity: 'VIP',
    category: 'banner',
  }),
  makeProduct({
    id: 'jack-o-lantern',
    name: 'Jack o lantern',
    rarity: 'VIP',
    category: 'banner',
  }),
  makeProduct({
    id: 'el-dragon-chino-vip',
    name: 'El Super Dragon Chino',
    rarity: 'VIP',
    category: 'banner',
  }),
  makeProduct({
    id: 'un-poco-de-hielo-vip',
    name: 'Un poco de hielo',
    rarity: 'VIP',
    category: 'banner',
  }),
  makeProduct({
    id: 'la-playa-relajante-vip',
    name: 'La playa es relajante',
    rarity: 'VIP',
    category: 'banner',
  }),
  makeProduct({
    id: 'vip-placeholder-01',
    name: 'Plush Plus!!!',
    rarity: 'VIP',
    category: 'banner',
  }),
  makeProduct({
    id: 'vip-placeholder-02',
    name: 'Creatividad pura',
    rarity: 'VIP',
    category: 'banner',
  }),
  makeProduct({
    id: 'vip-placeholder-03',
    name: 'El flow de china',
    rarity: 'VIP',
    category: 'banner',
  }),
  makeProduct({
    id: 'vip-placeholder-04',
    name: 'Lo mas pro que hubo',
    rarity: 'VIP',
    category: 'banner',
  }),
  makeProduct({
    id: 'vip-placeholder-05',
    name: 'Estilo tipico',
    rarity: 'VIP',
    category: 'banner',
  }),
  makeProduct({
    id: 'vip-placeholder-06',
    name: 'Siente el poder!',
    rarity: 'VIP',
    category: 'banner',
  }),
  makeProduct({
    id: 'vip-placeholder-07',
    name: 'Para un amante de los autos',
    rarity: 'VIP',
    category: 'banner',
  }),
  makeProduct({
    id: 'vip-placeholder-08',
    name: 'Algun dia asi terminare',
    rarity: 'VIP',
    category: 'banner',
  }),
  makeProduct({
    id: 'vip-placeholder-09',
    name: 'Desde las raices...',
    rarity: 'VIP',
    category: 'banner',
  }),
  makeProduct({
    id: 'vip-placeholder-10',
    name: 'Un sujeto peligroso',
    rarity: 'VIP',
    category: 'banner',
  }),
  makeProduct({
    id: 'nuevo-placeholder-04',
    name: 'Tomate tu tiempo',
    rarity: 'VIP',
    category: 'banner',
    ...recienLlegado,
  }),
  makeProduct({
    id: 'nuevo-placeholder-05',
    name: 'Un pueblo tranquilo',
    rarity: 'VIP',
    category: 'banner',
    ...recienLlegado,
  }),

  // Especiales y épicos.
  makeProduct({
    id: 'speed-color-red-animado',
    name: 'Speed Color Red Animado',
    rarity: 'ESPECIAL',
    category: 'banner',
  }),
  makeProduct({
    id: 'abstracto-fuego-rojo',
    name: 'Estas que ardes',
    rarity: 'ESPECIAL',
    category: 'banner',
  }),
  makeProduct({
    id: 'abstracto-lineas-yellow',
    name: 'Un toque sofisticado',
    rarity: 'ESPECIAL',
    category: 'banner',
  }),
  makeProduct({
    id: 'abstracto-rayos-az-rd',
    name: 'Para alguien especial',
    rarity: 'ESPECIAL',
    category: 'banner',
  }),
  makeProduct({
    id: 'abstracto-rayos-morados',
    name: 'Algo dark para alguien dark',
    rarity: 'ESPECIAL',
    category: 'banner',
  }),
  makeProduct({
    id: 'abstracto-rayos-rojos',
    name: 'Para alguien mas especial',
    rarity: 'ESPECIAL',
    category: 'banner',
  }),
  makeProduct({
    id: 'dark-lineas-blue',
    name: 'Un tono relajante verdad?',
    rarity: 'ESPECIAL',
    category: 'banner',
  }),
  makeProduct({
    id: 'dark-lineas-cian',
    name: 'Lineas cian',
    rarity: 'ESPECIAL',
    category: 'banner',
  }),
  makeProduct({
    id: 'dark-ondas-blue',
    name: 'Muchas ondas!!',
    rarity: 'ESPECIAL',
    category: 'banner',
  }),
  makeProduct({
    id: 'neon-grid-motion',
    name: 'Simple pero elegante',
    rarity: 'ESPECIAL',
    category: 'banner',
  }),
  makeProduct({
    id: 'ondas-blue',
    name: 'Un tono relajante v2',
    rarity: 'ESPECIAL',
    category: 'banner',
  }),
  makeProduct({
    id: 'dark-lineas-or-bck',
    name: 'Tienes calor?',
    rarity: 'EPICA',
    category: 'banner',
  }),
  makeProduct({
    id: 'dark-aurora-blue',
    name: 'Siente el poder!',
    rarity: 'EPICA',
    category: 'banner',
  }),
  makeProduct({
    id: 'dark-ondas-praz',
    name: 'Calma, que aun no inicia...',
    rarity: 'EPICA',
    category: 'banner',
  }),
  makeProduct({
    id: 'speed-color-yellow-animado',
    name: 'Te vez cool con este',
    rarity: 'EPICA',
    category: 'banner',
  }),

  // Demon.
  makeProduct({
    id: 'el-dragon-chino',
    name: 'El Dragon Chino',
    rarity: 'DEMON',
    category: 'banner',
  }),
  makeProduct({
    id: 'un-poco-de-nieve',
    name: 'Un poco de nieve?',
    rarity: 'DEMON',
    category: 'banner',
  }),
  makeProduct({
    id: 'vacaciones-en-la-playa',
    name: 'Vacaciones en la playa',
    rarity: 'DEMON',
    category: 'banner',
  }),

  // Básicos.
  makeProduct({
    id: 'speed-color-green',
    name: 'Speed Color Green',
    rarity: 'BASICO',
    category: 'banner',
  }),
  makeProduct({
    id: 'speed-color-gold',
    name: 'Speed Color Gold',
    rarity: 'BASICO',
    category: 'banner',
  }),
  makeProduct({
    id: 'speed-color-gray',
    name: 'Speed Color Gray',
    rarity: 'BASICO',
    category: 'banner',
  }),
  makeProduct({
    id: 'speed-color-blue',
    name: 'Speed Color Blue',
    rarity: 'BASICO',
    category: 'banner',
  }),
  makeProduct({
    id: 'speed-color-oranje',
    name: 'Speed Color Oranje',
    rarity: 'BASICO',
    category: 'banner',
  }),
  makeProduct({
    id: 'speed-color-red',
    name: 'Speed Color Red',
    rarity: 'BASICO',
    category: 'banner',
  }),
  makeProduct({
    id: 'speed-color-rgb',
    name: 'Speed Color Rgb',
    rarity: 'BASICO',
    category: 'banner',
  }),
  makeProduct({
    id: 'speed-color-black',
    name: 'Speed Color Black',
    rarity: 'BASICO',
    category: 'banner',
  }),
  makeProduct({
    id: 'normal-placeholder-01',
    name: 'Estilo gamer I',
    rarity: 'BASICO',
    category: 'banner',
  }),
  makeProduct({
    id: 'normal-placeholder-02',
    name: 'Plano cartografico',
    rarity: 'BASICO',
    category: 'banner',
  }),
  makeProduct({
    id: 'normal-placeholder-03',
    name: 'Modo casual',
    rarity: 'BASICO',
    category: 'banner',
  }),
  makeProduct({
    id: 'normal-placeholder-04',
    name: 'Puntos y mas puntos',
    rarity: 'BASICO',
    category: 'banner',
  }),
  makeProduct({
    id: 'normal-placeholder-05',
    name: 'Pro gamer I',
    rarity: 'BASICO',
    category: 'banner',
  }),
  makeProduct({
    id: 'normal-placeholder-06',
    name: 'Pro gamer II',
    rarity: 'BASICO',
    category: 'banner',
  }),

  // Recién llegados.
  makeProduct({
    id: 'nuevo-placeholder-01',
    name: 'Paisaje chino',
    rarity: 'BASICO',
    category: 'banner',
    ...recienLlegado,
  }),
  makeProduct({
    id: 'nuevo-placeholder-02',
    name: 'Ciudad de tokio',
    rarity: 'BASICO',
    category: 'banner',
    ...recienLlegado,
  }),
  makeProduct({
    id: 'nuevo-placeholder-03',
    name: 'Una noche oscura',
    rarity: 'BASICO',
    category: 'banner',
    ...recienLlegado,
  }),
]
