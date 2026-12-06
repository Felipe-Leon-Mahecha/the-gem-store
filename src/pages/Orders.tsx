import { Link } from 'react-router-dom'
import type { Order } from '../types/domain'
import { useAuth } from '../features/auth/hooks/useAuth'
import { useOrders } from '../features/orders/hooks/useOrders'
import { LinkButton } from '../shared/components/LinkButton'
import { EmptyState } from '../shared/components/EmptyState'
import { ErrorMessage } from '../shared/components/ErrorMessage'
import { Icon } from '../shared/components/Icon'
import { Skeleton } from '../shared/components/Skeleton'
import { StatusBadge } from '../shared/components/StatusBadge'
import { formatPrice } from '../shared/utils/currency'
import { formatDate } from '../shared/utils/date'

function OrderRow({ order }: { order: Order }) {
  const itemCount = order.items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <Link
      to={`/orders/${encodeURIComponent(order.id)}`}
      className="focus-ring block rounded-card border border-line bg-surface p-4 transition hover:border-accent-cyan/60 hover:bg-surface-2"
      aria-label={`Ver orden ${order.id}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="font-display text-lg font-extrabold">{order.id}</p>
          <p className="text-xs text-content-muted">{formatDate(order.createdAt)}</p>
        </div>
        <StatusBadge status={order.status} />
      </div>

      <div className="mt-3 flex flex-wrap items-end justify-between gap-2">
        <p className="min-w-0 truncate text-sm text-content-muted">
          {order.items.map((item) => item.name).join(', ')}
        </p>
        <div className="text-right">
          <p className="font-display font-extrabold text-accent-lime">
            {formatPrice(order.total)}
          </p>
          <p className="text-xs text-content-muted">
            {itemCount} {itemCount === 1 ? 'artículo' : 'artículos'} · +{order.crystalsEarned}{' '}
            <Icon
              name="gem"
              className="inline-block h-3 w-3 align-[-1px] text-accent-gold"
            />
          </p>
        </div>
      </div>
    </Link>
  )
}

export default function Orders() {
  const { user } = useAuth()
  const { orders, loading, error, reload } = useOrders(user?.uid)

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-extrabold">Mis órdenes</h1>
        <p className="text-sm text-content-muted">
          Historial de compras simuladas y cristales ganados.
        </p>
      </div>

      {loading ? (
        <div className="space-y-3" aria-busy="true" aria-label="Cargando órdenes">
          {Array.from({ length: 3 }).map((_, index) => (
            <Skeleton key={index} className="h-28 w-full rounded-card" />
          ))}
        </div>
      ) : error ? (
        <ErrorMessage
          title="No pudimos cargar tus órdenes"
          message={error}
          onRetry={reload}
        />
      ) : orders.length === 0 ? (
        <EmptyState
          icon={<Icon name="receipt" className="h-10 w-10" />}
          title="Todavía no tienes órdenes"
          description="Cuando compres algo, aparecerá aquí con su estado y cristales."
          action={
            <LinkButton to="/" variant="primary">
              Explorar la tienda
            </LinkButton>
          }
        />
      ) : (
        <div className="space-y-3">
          {orders.map((order) => (
            <OrderRow key={order.id} order={order} />
          ))}
        </div>
      )}
    </div>
  )
}
