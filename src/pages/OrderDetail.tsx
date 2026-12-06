import { Link, useParams } from 'react-router-dom'
import { useAuth } from '../features/auth/hooks/useAuth'
import { useOrder } from '../features/orders/hooks/useOrder'
import { LinkButton } from '../shared/components/LinkButton'
import { EmptyState } from '../shared/components/EmptyState'
import { ErrorMessage } from '../shared/components/ErrorMessage'
import { Icon } from '../shared/components/Icon'
import { Skeleton } from '../shared/components/Skeleton'
import { StatusBadge } from '../shared/components/StatusBadge'
import { formatPrice } from '../shared/utils/currency'
import { formatDateTime } from '../shared/utils/date'

export default function OrderDetail() {
  const { id } = useParams<{ id: string }>()
  const { user, role } = useAuth()
  const { order, loading, error, reload } = useOrder(id)

  if (loading) {
    return (
      <div className="space-y-4" aria-busy="true" aria-label="Cargando orden">
        <Skeleton className="h-6 w-40" />
        <Skeleton className="h-32 w-full rounded-card" />
        <Skeleton className="h-48 w-full rounded-card" />
      </div>
    )
  }

  if (error) {
    return (
      <ErrorMessage
        title="No pudimos cargar la orden"
        message={error}
        onRetry={reload}
      />
    )
  }

  const isOwner = Boolean(order && user && order.userId === user.uid)
  const canView = isOwner || role === 'admin'

  if (!order || !canView) {
    return (
      <EmptyState
        icon={<Icon name="search" className="h-10 w-10" />}
        title="Orden no encontrada"
        description="No existe o no tienes permiso para verla."
        action={
          <LinkButton to="/orders" variant="primary">
            Volver a mis órdenes
          </LinkButton>
        }
      />
    )
  }

  const itemCount = order.items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <div className="space-y-5">
      <Link
        to="/orders"
        className="focus-ring inline-flex items-center gap-1 text-sm font-bold text-content-muted hover:text-accent-cyan"
      >
        ← Volver a mis órdenes
      </Link>

      <div className="rounded-card border border-line bg-surface p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-2xl font-extrabold">Orden {order.id}</h1>
            <p className="text-sm text-content-muted">{formatDateTime(order.createdAt)}</p>
          </div>
          <StatusBadge status={order.status} />
        </div>

        <dl className="mt-4 grid gap-3 border-t border-line pt-4 sm:grid-cols-3">
          <div>
            <dt className="text-xs uppercase tracking-widest text-content-muted">Total</dt>
            <dd className="font-display text-xl font-extrabold text-accent-lime">
              {formatPrice(order.total)}
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-widest text-content-muted">Cristales</dt>
            <dd className="font-display text-xl font-extrabold text-accent-gold">
              +{order.crystalsEarned}
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-widest text-content-muted">Artículos</dt>
            <dd className="font-display text-xl font-extrabold">{itemCount}</dd>
          </div>
        </dl>
      </div>

      <div className="rounded-card border border-line bg-surface p-4 sm:p-5">
        <h2 className="mb-3 font-display text-sm font-extrabold uppercase tracking-widest text-content-muted">
          Productos
        </h2>
        <ul className="divide-y divide-line">
          {order.items.map((item) => (
            <li key={`${order.id}-${item.productId}`} className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
              <div className="min-w-0">
                <p className="truncate font-bold">{item.name}</p>
                <p className="text-sm text-content-muted">
                  {item.quantity} × {formatPrice(item.price)}
                </p>
              </div>
              <span className="whitespace-nowrap font-bold text-accent-lime">
                {formatPrice(item.price * item.quantity)}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <p className="text-xs text-content-muted">
        Pago simulado · esta orden no generó ningún cobro real.
      </p>
    </div>
  )
}
