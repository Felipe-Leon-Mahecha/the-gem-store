import type {
  Combo,
  Order,
  Product,
  StorefrontConfig,
  UserProfile,
} from '../types/domain'

/**
 * Datos semilla de la capa mock.
 * Los precios son dinero real simulado (USD por defecto), no moneda del juego.
 */

export interface StoredUser extends UserProfile {
  /** Solo en el mock. TODO: eliminar al integrar Firebase Auth. */
  password: string
}

export type StoredOrder = Omit<Order, 'createdAt'> & { createdAt: string }

export const seedUsers: StoredUser[] = [
  {
    uid: 'user-customer',
    email: 'jugador@thegem.demo',
    displayName: 'Jugador',
    role: 'customer',
    crystals: 250,
    password: 'gem123',
  },
  {
    uid: 'user-admin',
    email: 'admin@thegem.demo',
    displayName: 'Admin',
    role: 'admin',
    crystals: 480,
    password: 'admin123',
  },
  {
    uid: 'user-other',
    email: 'nova@thegem.demo',
    displayName: 'Nova',
    role: 'customer',
    crystals: 120,
    password: 'nova123',
  },
]

const BANNER_DESC = 'Banner coleccionable para lucir en tu perfil de THE GEM.'
const TRAIL_DESC = 'Estela luminosa que sigue tu movimiento en partida.'
const PASS_DESC = 'Acceso a la fila Elite del camino de niveles del mes.'
const CHEST_DESC = 'Cofre con cosméticos sorpresa para tu colección.'

export const seedProducts: Product[] = [
  {
    id: 'speed-color-blue',
    name: 'Speed Color Blue',
    description: BANNER_DESC,
    price: 2.99,
    category: 'banner',
    rarity: 'BASICO',
    imageUrl: '/images/Speed_Color_Blue.png',
    stock: 25,
    exclusive: false,
    visible: true,
  },
  {
    id: 'dark-aurora-blue',
    name: 'Dark Aurora Blue',
    description: BANNER_DESC,
    price: 4.99,
    discountPercent: 20,
    category: 'banner',
    rarity: 'EPICA',
    imageUrl: '/images/Dark_Aurora_Blue.png',
    stock: 12,
    exclusive: false,
    visible: true,
  },
  {
    id: 'plush-pro',
    name: 'Plush Pro!!!',
    description: BANNER_DESC,
    price: 5.99,
    category: 'banner',
    rarity: 'VIP',
    imageUrl: '/images/Plush_Pro!!.png',
    stock: 8,
    exclusive: false,
    visible: true,
  },
  {
    id: 'perla-leyendas',
    name: 'Perla de Leyendas',
    description: BANNER_DESC,
    price: 9.99,
    discountPercent: 15,
    category: 'banner',
    rarity: 'LEGENDARIO',
    imageUrl: '/images/banner_leyendas_perla.png',
    stock: 10,
    exclusive: false,
    startsAt: '2026-11-01T00:00:00.000Z',
    visible: true,
  },
  {
    id: 'rosaceo-leyendas',
    name: 'Rosáceo de Leyendas',
    description: BANNER_DESC,
    price: 9.99,
    category: 'banner',
    rarity: 'LEGENDARIO',
    imageUrl: '/images/banner_leyendas_rosaceo.png',
    stock: 10,
    exclusive: false,
    visible: true,
  },
  {
    id: 'exclusivo-leyendas',
    name: 'Exclusivo de Leyendas',
    description: BANNER_DESC,
    price: 12.99,
    category: 'banner',
    rarity: 'EXCLUSIVO',
    imageUrl: '/images/banner_leyendas_exclusivo.png',
    stock: 3,
    exclusive: true,
    expiresAt: '2027-01-31T23:59:59.000Z',
    visible: true,
  },
  {
    id: 'ruby-pass-leyendas',
    name: 'Ruby Pass Leyendas',
    description: PASS_DESC,
    price: 7.99,
    category: 'pass',
    rarity: 'VIP',
    imageUrl: '/images/banner_rubypass_vip_leyendas.png',
    stock: 40,
    exclusive: false,
    visible: true,
  },
  {
    id: 'trail-neon-lima',
    name: 'Trail Neón Lima',
    description: TRAIL_DESC,
    price: 3.49,
    category: 'trail',
    rarity: 'ESPECIAL',
    imageUrl: '',
    stock: 30,
    exclusive: false,
    visible: true,
  },
  {
    id: 'trail-cian-fantasma',
    name: 'Trail Cian Fantasma',
    description: TRAIL_DESC,
    price: 3.49,
    category: 'trail',
    rarity: 'EPICA',
    imageUrl: '',
    stock: 20,
    exclusive: false,
    visible: true,
  },
  {
    id: 'cofre-nocturno',
    name: 'Cofre Nocturno',
    description: CHEST_DESC,
    price: 1.99,
    category: 'chest',
    rarity: 'ESPECIAL',
    imageUrl: '',
    stock: 15,
    exclusive: false,
    visible: true,
  },
  {
    id: 'trail-rubi-carmesi',
    name: 'Trail Rubí Carmesí',
    description: TRAIL_DESC,
    price: 3.99,
    category: 'trail',
    rarity: 'DEMON',
    imageUrl: '',
    stock: 18,
    exclusive: false,
    visible: true,
  },
  {
    id: 'cofre-leyendas',
    name: 'Cofre de Leyendas',
    description: CHEST_DESC,
    price: 5.99,
    discountPercent: 10,
    category: 'chest',
    rarity: 'LEGENDARIO',
    imageUrl: '',
    stock: 9,
    exclusive: false,
    visible: true,
  },
]

export const seedCombos: Combo[] = [
  {
    id: 'combo-leyendas',
    name: 'Combo Leyendas',
    description: 'Los tres banners de la Temporada Leyendas en un solo pack.',
    productIds: ['perla-leyendas', 'rosaceo-leyendas', 'exclusivo-leyendas'],
    price: 28.99,
  },
  {
    id: 'combo-iniciacion',
    name: 'Combo Iniciación',
    description: 'Un banner clásico, un trail y un banner épico para empezar.',
    productIds: ['speed-color-blue', 'dark-aurora-blue', 'trail-neon-lima'],
    price: 8.99,
  },
  {
    id: 'combo-cofres',
    name: 'Combo Cofres',
    description: 'Dos cofres y un trail carmesí para variar tu colección.',
    productIds: ['cofre-nocturno', 'cofre-leyendas', 'trail-rubi-carmesi'],
    price: 9.99,
  },
  {
    id: 'combo-vip',
    name: 'Combo VIP',
    description: 'Plush Pro y el Ruby Pass Leyendas con precio de pack.',
    productIds: ['plush-pro', 'ruby-pass-leyendas'],
    price: 11.99,
  },
]

export const seedStorefront: StorefrontConfig = {
  seasonTitle: 'Temporada Leyendas',
  showPromos: true,
  featuredProductId: 'perla-leyendas',
  sections: [
    {
      id: 'sec-leyendas',
      title: 'Banners de Leyendas',
      productIds: ['perla-leyendas', 'rosaceo-leyendas', 'exclusivo-leyendas', 'ruby-pass-leyendas'],
      visibleCount: 4,
    },
    {
      id: 'sec-clasicos',
      title: 'Banners clásicos',
      productIds: ['speed-color-blue', 'dark-aurora-blue', 'plush-pro'],
      visibleCount: 3,
    },
    {
      id: 'sec-trails',
      title: 'Trails y cofres',
      productIds: ['trail-neon-lima', 'trail-cian-fantasma', 'trail-rubi-carmesi', 'cofre-nocturno', 'cofre-leyendas'],
      visibleCount: 4,
    },
    {
      id: 'sec-nuevos',
      title: 'Recién llegados',
      productIds: ['trail-rubi-carmesi', 'cofre-leyendas', 'plush-pro'],
      visibleCount: 3,
    },
  ],
}

export const seedOrders: StoredOrder[] = [
  {
    id: '#1042',
    userId: 'user-customer',
    items: [
      {
        productId: 'dark-aurora-blue',
        name: 'Dark Aurora Blue',
        price: 3.99,
        quantity: 1,
      },
    ],
    total: 3.99,
    status: 'completed',
    createdAt: '2026-11-02T15:20:00.000Z',
    crystalsEarned: 39,
  },
  {
    id: '#1043',
    userId: 'user-customer',
    items: [
      {
        productId: 'cofre-nocturno',
        name: 'Cofre Nocturno',
        price: 1.99,
        quantity: 1,
      },
    ],
    total: 1.99,
    status: 'processing',
    createdAt: '2026-11-14T10:05:00.000Z',
    crystalsEarned: 19,
  },
  {
    id: '#1044',
    userId: 'user-customer',
    items: [
      {
        productId: 'trail-cian-fantasma',
        name: 'Trail Cian Fantasma',
        price: 3.49,
        quantity: 1,
      },
    ],
    total: 3.49,
    status: 'pending',
    createdAt: '2026-11-21T18:40:00.000Z',
    crystalsEarned: 34,
  },
  {
    id: '#1045',
    userId: 'user-customer',
    items: [
      {
        productId: 'plush-pro',
        name: 'Plush Pro!!!',
        price: 5.99,
        quantity: 1,
      },
    ],
    total: 5.99,
    status: 'cancelled',
    createdAt: '2026-11-23T09:12:00.000Z',
    crystalsEarned: 0,
  },
  {
    id: '#1046',
    userId: 'user-other',
    items: [
      {
        productId: 'perla-leyendas',
        name: 'Perla de Leyendas',
        price: 8.49,
        quantity: 1,
      },
    ],
    total: 8.49,
    status: 'completed',
    createdAt: '2026-11-25T12:30:00.000Z',
    crystalsEarned: 84,
  },
  {
    id: '#1047',
    userId: 'user-other',
    items: [
      {
        productId: 'ruby-pass-leyendas',
        name: 'Ruby Pass Leyendas',
        price: 7.99,
        quantity: 2,
      },
    ],
    total: 15.98,
    status: 'completed',
    createdAt: '2026-11-26T20:00:00.000Z',
    crystalsEarned: 159,
  },
]
