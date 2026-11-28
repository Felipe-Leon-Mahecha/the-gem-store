import { Outlet } from 'react-router-dom'

/**
 * Layout del panel de administración.
 * TODO: sidebar con secciones (productos, órdenes, usuarios) y barra superior.
 */
export default function AdminLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-900 text-slate-100 md:flex-row">
      <aside className="border-b border-slate-700 px-4 py-3 md:w-56 md:border-b-0 md:border-r">
        <span className="text-sm font-semibold uppercase tracking-wide">Admin · The Gem Store</span>
      </aside>

      <main className="flex-1 px-4 py-6">
        <Outlet />
      </main>
    </div>
  )
}
