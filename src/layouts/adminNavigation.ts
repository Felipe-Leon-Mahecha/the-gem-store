export interface AdminNavItem {
  to: string
  label: string
  icon: string
  end?: boolean
}

export const ADMIN_NAV: AdminNavItem[] = [
  { to: '/admin', label: 'Dashboard', icon: '📊', end: true },
  { to: '/admin/products', label: 'Productos', icon: '📦' },
  { to: '/admin/storefront', label: 'Portada', icon: '🏠' },
  { to: '/admin/orders', label: 'Órdenes', icon: '🧾' },
]
