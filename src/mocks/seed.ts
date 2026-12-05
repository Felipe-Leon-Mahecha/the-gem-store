import type {
  Combo,
  Order,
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

export { seedProducts } from './seed/products'

export const seedCombos: Combo[] = [
  {
    id: 'combo-leyendas',
    name: 'Combo Leyendas',
    description: 'Los tres banners premium de la Temporada Leyendas en un pack.',
    productIds: [
      'banner-leyendas-perla',
      'banner-leyendas-rosaceo',
      'banner-leyendas-exclusivo',
    ],
    price: 26.99,
  },
  {
    id: 'combo-premium',
    name: 'Combo Premium',
    description: 'Tres banners de la tienda VIP con precio de pack.',
    productIds: ['dracula-edition', 'jack-o-lantern', 'el-dragon-chino-vip'],
    price: 17.99,
  },
  {
    id: 'combo-especiales',
    name: 'Combo Especiales',
    description: 'Tres banners especiales de la tienda normal.',
    productIds: ['abstracto-fuego-rojo', 'abstracto-lineas-yellow', 'neon-grid-motion'],
    price: 7.49,
  },
  {
    id: 'combo-pases',
    name: 'Combo Pases',
    description: 'Ruby Pass free y VIP de la Temporada Leyendas juntos.',
    productIds: ['ruby-pass-free-leyendas', 'ruby-pass-vip-leyendas'],
    price: 22.99,
  },
]

export const seedStorefront: StorefrontConfig = {
  seasonTitle: 'Temporada Leyendas',
  showPromos: true,
  featuredProductId: 'banner-leyendas-perla',
  sections: [
    {
      id: 'sec-leyendas',
      title: 'Temporada Leyendas',
      productIds: [
        'banner-leyendas-perla',
        'banner-leyendas-rosaceo',
        'banner-leyendas-exclusivo',
        'banner-leyendas-campeones',
        'banner-leyendas-racha-ganadora',
        'ruby-pass-vip-leyendas',
        'ruby-pass-free-leyendas',
      ],
      visibleCount: 7,
    },
    {
      id: 'sec-premium',
      title: 'Premium VIP',
      productIds: [
        'dracula-edition',
        'jack-o-lantern',
        'el-dragon-chino-vip',
        'un-poco-de-hielo-vip',
        'la-playa-relajante-vip',
        'vip-placeholder-01',
        'vip-placeholder-02',
        'vip-placeholder-03',
        'vip-placeholder-04',
        'vip-placeholder-05',
        'vip-placeholder-06',
        'vip-placeholder-07',
        'vip-placeholder-08',
        'vip-placeholder-09',
        'vip-placeholder-10',
        'nuevo-placeholder-04',
        'nuevo-placeholder-05',
      ],
      visibleCount: 10,
    },
    {
      id: 'sec-especiales',
      title: 'Especiales y épicos',
      productIds: [
        'abstracto-fuego-rojo',
        'abstracto-lineas-yellow',
        'abstracto-rayos-az-rd',
        'abstracto-rayos-morados',
        'abstracto-rayos-rojos',
        'dark-lineas-blue',
        'dark-lineas-cian',
        'dark-ondas-blue',
        'neon-grid-motion',
        'ondas-blue',
        'speed-color-red-animado',
        'dark-lineas-or-bck',
        'dark-aurora-blue',
        'dark-ondas-praz',
        'speed-color-yellow-animado',
      ],
      visibleCount: 10,
    },
    {
      id: 'sec-demon',
      title: 'Demon',
      productIds: [
        'el-dragon-chino',
        'un-poco-de-nieve',
        'vacaciones-en-la-playa',
      ],
      visibleCount: 3,
    },
    {
      id: 'sec-basicos',
      title: 'Básicos',
      productIds: [
        'speed-color-green',
        'speed-color-gold',
        'speed-color-gray',
        'speed-color-blue',
        'speed-color-oranje',
        'speed-color-red',
        'speed-color-rgb',
        'speed-color-black',
        'normal-placeholder-01',
        'normal-placeholder-02',
        'normal-placeholder-03',
        'normal-placeholder-04',
        'normal-placeholder-05',
        'normal-placeholder-06',
      ],
      visibleCount: 10,
    },
    {
      id: 'sec-nuevos',
      title: 'Recién llegados',
      productIds: [
        'nuevo-placeholder-01',
        'nuevo-placeholder-02',
        'nuevo-placeholder-03',
        'nuevo-placeholder-04',
        'nuevo-placeholder-05',
      ],
      visibleCount: 5,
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
        name: 'Siente el poder!',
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
        productId: 'speed-color-blue',
        name: 'Speed Color Blue',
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
        productId: 'dark-lineas-cian',
        name: 'Lineas cian',
        price: 2.99,
        quantity: 1,
      },
    ],
    total: 2.99,
    status: 'pending',
    createdAt: '2026-11-21T18:40:00.000Z',
    crystalsEarned: 29,
  },
  {
    id: '#1045',
    userId: 'user-customer',
    items: [
      {
        productId: 'vip-placeholder-01',
        name: 'Plush Plus!!!',
        price: 6.99,
        quantity: 1,
      },
    ],
    total: 6.99,
    status: 'cancelled',
    createdAt: '2026-11-23T09:12:00.000Z',
    crystalsEarned: 0,
  },
  {
    id: '#1046',
    userId: 'user-other',
    items: [
      {
        productId: 'banner-leyendas-perla',
        name: 'Perla de Leyendas',
        price: 7.64,
        quantity: 1,
      },
    ],
    total: 7.64,
    status: 'completed',
    createdAt: '2026-11-25T12:30:00.000Z',
    crystalsEarned: 76,
  },
  {
    id: '#1047',
    userId: 'user-other',
    items: [
      {
        productId: 'ruby-pass-vip-leyendas',
        name: 'Ruby Pass VIP de Leyendas',
        price: 15.29,
        quantity: 2,
      },
    ],
    total: 30.58,
    status: 'completed',
    createdAt: '2026-11-26T20:00:00.000Z',
    crystalsEarned: 305,
  },
]
