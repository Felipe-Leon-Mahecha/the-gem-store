import type { Product } from '../types/domain'
import { usePaginatedProducts } from '../features/products/hooks/usePaginatedProducts'
import { useCart } from '../features/cart/hooks/useCart'
import { useToast } from '../shared/hooks/useToast'
import { Button } from '../shared/components/Button'
import { EmptyState } from '../shared/components/EmptyState'
import { ErrorMessage } from '../shared/components/ErrorMessage'
import { Icon } from '../shared/components/Icon'
import { ProductCard } from '../shared/components/ProductCard'
import { SkeletonCard } from '../shared/components/Skeleton'

const PAGE_SIZE = 12

export default function Premium() {
  const { products, loading, loadingMore, error, nextCursor, loadMore, reload } =
    usePaginatedProducts({
      exclusiveOnly: true,
      visibleOnly: true,
      pageSize: PAGE_SIZE,
    })
  const { addItem } = useCart()
  const { showToast } = useToast()

  const handleAdd = (product: Product) => {
    addItem(product)
    showToast(`${product.name} agregado al carrito`)
  }

  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-panel border border-accent-pink/30 bg-gradient-to-br from-[#2a1022] via-surface to-[#1a1030] p-6 shadow-[0_0_40px_rgba(244,95,166,0.18)] sm:p-8">
        <span className="font-display text-[11px] font-extrabold uppercase tracking-[0.24em] text-accent-pink">
          THE GEM Premium
        </span>
        <h1 className="mt-2 max-w-2xl text-3xl font-extrabold leading-tight sm:text-4xl">
          Banners VIP y ediciones exclusivas
        </h1>
        <p className="mt-2 max-w-xl text-content-muted">
          La selección premium reúne los artículos de rareza VIP y los exclusivos
          de la Temporada Leyendas. Stock limitado y arte original del juego.
        </p>
        <div className="mt-5 flex flex-wrap gap-2 text-xs font-bold">
          <span className="rounded-pill border border-rarity-vip/50 bg-base/40 px-3 py-1 text-rarity-vip">
            VIP
          </span>
          <span className="rounded-pill border border-rarity-exclusivo/50 bg-base/40 px-3 py-1 text-rarity-exclusivo">
            Exclusivo
          </span>
          <span className="rounded-pill border border-rarity-legendario/50 bg-base/40 px-3 py-1 text-rarity-legendario">
            Leyendas
          </span>
        </div>
      </section>

      {error ? (
        <ErrorMessage message={error} onRetry={reload} />
      ) : loading && products.length === 0 ? (
        <div className="grid grid-cols-2 gap-5 lg:grid-cols-3 2xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <SkeletonCard key={index} />
          ))}
        </div>
      ) : products.length === 0 ? (
        <EmptyState
          icon={<Icon name="gem" className="h-10 w-10" />}
          title="Sin productos premium"
          description="Todavía no hay artículos VIP o exclusivos disponibles."
          action={
            <Button variant="primary" onClick={reload}>
              Reintentar
            </Button>
          }
        />
      ) : (
        <>
          <div className="flex items-end justify-between gap-2">
            <div>
              <h2 className="text-xl font-extrabold">Colección Premium</h2>
              <p className="text-sm text-content-muted">
                {products.length} {products.length === 1 ? 'artículo' : 'artículos'}
                {nextCursor ? ' · hay más disponibles' : ''}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-5 lg:grid-cols-3 2xl:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} onAdd={handleAdd} />
            ))}
          </div>

          <div className="flex flex-col items-center gap-2">
            {nextCursor ? (
              <Button
                variant="secondary"
                loading={loadingMore}
                onClick={() => void loadMore()}
              >
                Cargar más premium
              </Button>
            ) : (
              <p className="text-xs text-content-muted">
                Has visto toda la colección premium.
              </p>
            )}
          </div>
        </>
      )}
    </div>
  )
}
