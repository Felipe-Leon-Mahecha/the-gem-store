import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import type { OrderStatus } from '../types/domain'
import { AdminPageHeader } from '../features/admin/components/AdminPageHeader'
import { StatCard } from '../features/admin/components/StatCard'
import { useOrders } from '../features/orders/hooks/useOrders'
import { useProducts } from '../features/products/hooks/useProducts'
import { ErrorMessage } from '../shared/components/ErrorMessage'
import { LinkButton } from '../shared/components/LinkButton'
import { ProductImage } from '../shared/components/ProductImage'
import { Skeleton } from '../shared/components/Skeleton'
import { ORDER_STATUS_LABELS, StatusBadge } from '../shared/components/StatusBadge'
import { formatPrice } from '../shared/utils/currency'
import { formatDate } from '../shared/utils/date'

const STATUS_ORDER: OrderStatus[] = ['pending', 'processing', 'completed', 'cancelled']

const STATUS_TONE: Record<OrderStatus, string> = {
  pending: 'text-accent-gold',
  processing: 'text-accent-cyan',
  completed: 'text-accent-lime',
  cancelled: 'text-accent-red',
}

export default function AdminDashboard() {
  const { orders, loading, error, reload } = useOrders()
  const {
    products,
    loading: productsLoading,
    error: productsError,
    reload: reloadProducts,
  } = useProducts()

  const summary = useMemo(() => {
    const billable = orders.filter((order) => order.status !== 'cancelled')
    const totalSales = billable.reduce((sum, order) => sum + order.total, 0)
    const crystals = billable.reduce((sum, order) => sum + order.crystalsEarned, 0)

    const byStatus: Record<OrderStatus, number> = {
      pending: 0,
      processing: 0,
      completed: 0,
      cancelled: 0,
    }
    orders.forEach((order) => {
      byStatus[order.status] += 1
    })

    const perProduct = new Map<string, { name: string; units: number; revenue: number }>()
    billable.forEach((order) => {
      order.items.forEach((item) => {
        const current = perProduct.get(item.productId) ?? {
          name: item.name,
          units: 0,
          revenue: 0,
        }
        current.units += item.quantity
        current.revenue += item.price * item.quantity
        perProduct.set(item.productId, current)
      })
    })

    const topProducts = [...perProduct.entries()]
      .sort((a, b) => b[1].units - a[1].units)
      .slice(0, 5)

    return {
      totalSales,
      crystals,
      byStatus,
      topProducts,
      latest: orders.slice(0, 6),
    }
  }, [orders])

  const productById = useMemo(
    () => new Map(products.map((product) => [product.id, product])),
    [products],
  )

  const retry = () => {
    reload()
    reloadProducts()
  }

  if (loading || productsLoading) {
    return (
      <div aria-busy="true" aria-label="Cargando dashboard">
        <Skeleton className="mb-5 h-10 w-64 rounded-lg" />
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <Skeleton key={index} className="h-28 rounded-xl" />
          ))}
        </div>
        <div className="mt-4 grid gap-4 xl:grid-cols-2">
          <Skeleton className="h-64 rounded-xl" />
          <Skeleton className="h-64 rounded-xl" />
        </div>
      </div>
    )
  }

  if (error || productsError) {
    return (
      <ErrorMessage
        title="No pudimos cargar el dashboard"
        message={error ?? productsError ?? ''}
        onRetry={retry}
      />
    )
  }

  return (
    <div>
      <AdminPageHeader
        title="Dashboard"
        description="Resumen de ventas, órdenes y productos más vendidos."
        action={
          <>
            <LinkButton to="/admin/products" variant="gold">
              Gestionar productos
            </LinkButton>
            <LinkButton to="/admin/orders" variant="secondary">
              Ver órdenes
            </LinkButton>
          </>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Ventas totales"
          value={formatPrice(summary.totalSales)}
          hint="Órdenes no canceladas"
          icon="money"
          tone="lime"
        />
        <StatCard
          label="Órdenes"
          value={orders.length}
          hint={`${summary.byStatus.pending} pendientes`}
          icon="receipt"
          tone="cyan"
        />
        <StatCard
          label="Pendientes"
          value={summary.byStatus.pending}
          hint="Requieren seguimiento"
          icon="clock"
          tone="gold"
        />
        <StatCard
          label="Cristales otorgados"
          value={summary.crystals.toLocaleString('es-CO')}
          hint="Fidelidad de clientes"
          icon="sparkle"
          tone="purple"
        />
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <section className="rounded-xl border border-admin-line bg-admin-1 p-4" aria-label="Órdenes por estado">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-sm font-extrabold uppercase tracking-widest text-admin-text/60">
              Órdenes por estado
            </h2>
            <Link to="/admin/orders" className="focus-ring rounded text-xs font-bold text-admin-accent hover:underline">
              Gestionar →
            </Link>
          </div>
          <ul className="mt-3 grid grid-cols-2 gap-2">
            {STATUS_ORDER.map((status) => (
              <li
                key={status}
                className="rounded-lg border border-admin-line bg-admin-bg px-3 py-2.5"
              >
                <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-admin-text/60">
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 shrink-0 rounded-full bg-current ${STATUS_TONE[status]}`}
                  />
                  {ORDER_STATUS_LABELS[status]}
                </span>
                <p className={`mt-1 font-display text-2xl font-extrabold tabular-nums ${STATUS_TONE[status]}`}>
                  {summary.byStatus[status]}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-xl border border-admin-line bg-admin-1 p-4" aria-label="Productos más vendidos">
          <h2 className="font-display text-sm font-extrabold uppercase tracking-widest text-admin-text/60">
            Más vendidos
          </h2>
          {summary.topProducts.length === 0 ? (
            <p className="mt-4 text-sm text-admin-text/60">
              Aún no hay ventas registradas.
            </p>
          ) : (
            <ol className="mt-3 space-y-2">
              {summary.topProducts.map(([productId, stats], index) => {
                const product = productById.get(productId)
                return (
                  <li key={productId} className="flex items-center gap-3">
                    <span className="w-4 text-center font-display text-sm font-extrabold text-admin-accent">
                      {index + 1}
                    </span>
                    <ProductImage
                      imageUrl={product?.imageUrl}
                      thumbnailUrl={product?.thumbnailUrl}
                      name={product?.name ?? stats.name}
                      category={product?.category ?? 'banner'}
                      rarity={product?.rarity ?? 'BASICO'}
                      imgClassName="object-contain"
                      className="h-10 w-10 shrink-0 rounded-md"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold text-white">{stats.name}</p>
                      <p className="text-xs text-admin-text/60">
                        {stats.units} {stats.units === 1 ? 'unidad' : 'unidades'}
                      </p>
                    </div>
                    <span className="whitespace-nowrap text-sm font-bold text-accent-lime">
                      {formatPrice(stats.revenue)}
                    </span>
                  </li>
                )
              })}
            </ol>
          )}
        </section>
      </div>

      <section className="mt-4 rounded-xl border border-admin-line bg-admin-1 p-4" aria-label="Últimas órdenes">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display text-sm font-extrabold uppercase tracking-widest text-admin-text/60">
            Últimas órdenes
          </h2>
          <Link to="/admin/orders" className="focus-ring rounded text-xs font-bold text-admin-accent hover:underline">
            Ver todas →
          </Link>
        </div>

        {summary.latest.length === 0 ? (
          <p className="mt-4 text-sm text-admin-text/60">Todavía no hay órdenes.</p>
        ) : (
          <ul className="mt-3 divide-y divide-admin-line">
            {summary.latest.map((order) => (
              <li key={order.id}>
                <Link
                  to={`/admin/orders/${encodeURIComponent(order.id)}`}
                  className="focus-ring flex flex-wrap items-center gap-3 rounded-lg px-1 py-2.5 hover:bg-admin-2"
                >
                  <span className="font-display font-extrabold text-white">{order.id}</span>
                  <span className="text-xs text-admin-text/60">{formatDate(order.createdAt)}</span>
                  <StatusBadge status={order.status} />
                  <span className="ml-auto font-display font-extrabold text-accent-lime">
                    {formatPrice(order.total)}
                  </span>
                  <span aria-hidden="true" className="text-admin-text/50">→</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
