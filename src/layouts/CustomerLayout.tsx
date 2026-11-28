import { Outlet } from 'react-router-dom'

/**
 * Layout del cliente (customer).
 * TODO: header con navegación, carrito y menú de usuario.
 */
export default function CustomerLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <header className="border-b border-slate-200 bg-white px-4 py-3">
        <span className="text-lg font-semibold text-slate-900">The Gem Store</span>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6">
        <Outlet />
      </main>

      <footer className="border-t border-slate-200 px-4 py-3 text-center text-xs text-slate-500">
        The Gem Store — layout de cliente
      </footer>
    </div>
  )
}
