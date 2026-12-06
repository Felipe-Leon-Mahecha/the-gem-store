import type { IconName } from '../shared/components/Icon'

export interface AdminNavItem {
  to: string
  label: string
  icon: IconName
  end?: boolean
}

export const ADMIN_NAV: AdminNavItem[] = [
  { to: '/admin', label: 'Dashboard', icon: 'chart', end: true },
  { to: '/admin/products', label: 'Productos', icon: 'box' },
  { to: '/admin/storefront', label: 'Portada', icon: 'home' },
  { to: '/admin/orders', label: 'Órdenes', icon: 'receipt' },
]
