import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import type { Order, OrderStatus } from '../types/domain'
import { useOrder } from '../features/orders/hooks/useOrder'
import { orderService } from '../services'
import { Button } from '../shared/components/Button'
import { ErrorMessage } from '../shared/components/ErrorMessage'
import { Icon } from '../shared/components/Icon'
import { LinkButton } from '../shared/components/LinkButton'
import { Skeleton } from '../shared/components/Skeleton'
import { ORDER_STATUS_LABELS, StatusBadge } from '../shared/components/StatusBadge'
import { useToast } from '../shared/hooks/useToast'
import { formatPrice } from '../shared/utils/currency'
import { formatDateTime } from '../shared/utils/date'
import { getErrorMessage } from '../shared/utils/errors'

const STATUS_ORDER: OrderStatus[] = ['pending', 'processing', 'completed', 'cancelled']

function OrderStatusEditor({ order, onUpdated }: { order: Order; onUpdated: () => void }) {
  const { showToast } = useToast()
  const [status, setStatus] = useState<OrderStatus>(order.status)
  const [saving, setSaving] = useState(false)

  const handleUpdate = async () => {
    if (status === order.status) return
    setSaving(true)
    try {
      await orderService.updateStatus(order.id, status)
      showToast(`Orden ${order.id} → ${ORDER_STATUS_LABELS[status]}.`)
      onUpdated()
    } catch (cause) {
      showToast(getErrorMessage(cause, 'No pudimos cambiar el estado.'), 'error')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="flex flex-wrap items-end gap-3">
      <label className="flex flex-col gap-1 text-sm font-semibold text-admin-text/70">
        Nuevo estado
        <select
          value={status}
          onChange={(event) => setStatus(event.target.value as OrderStatus)}
          aria-label="Nuevo estado de la orden"
          className="focus-ring min-h-11 rounded-lg border border-admin-line bg-admin-bg px-3 text-sm font-semibold text-admin-text"
        >
          {STATUS_ORDER.map((value) => (
            <option key={value} value={value}>
              {ORDER_STATUS_LABELS[value]}
            </option>
          ))}
        </select>
      </label>
      <Button
        variant="gold"
        loading={saving}
        disabled={status === order.status}
        onClick={handleUpdate}
      >
        Actualizar estado
      </Button>
    </div>
  )
}

export default function AdminOrderDetail() {
  const { id } = useParams<{ id: string }>()
  const { order, loading, error, reload } = useOrder(id)

  if (loading) {
    return (
      <div className="space-y-3" aria-busy="true" aria-label="Cargando orden">
        <Skeleton className="h-8 w-48 rounded-lg" />
        <Skeleton className="h-32 w-full rounded-xl" />
        <Skeleton className="h-52 w-full rounded-xl" />
      </div>
    )
  }

  if (error) {
    return (
      <ErrorMessage title="No pudimos cargar la orden" message={error} onRetry={reload} />
    )
  }

  if (!order) {
    return (
      <div className="rounded-xl border border-dashed border-admin-line bg-admin-1 px-6 py-10 text-center">
        <Icon name="search" className="mx-auto h-8 w-8 text-admin-accent" />
        <p className="mt-2 font-bold text-white">Orden no encontrada</p>
        <LinkButton to="/admin/orders" variant="secondary" className="mt-3">
          Volver a órdenes
        </LinkButton>
      </div>
    )
  }

  const itemCount = order.items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <div className="space-y-4">
      <Link
        to="/admin/orders"
        className="focus-ring inline-flex items-center gap-1 text-sm font-bold text-admin-text/70 hover:text-white"
      >
        ← Volver a órdenes
      </Link>

      <div className="rounded-xl border border-admin-line bg-admin-1 p-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl font-extrabold text-white">
              Orden {order.id}
            </h1>
            <p className="text-sm text-admin-text/60">{formatDateTime(order.createdAt)}</p>
          </div>
          <StatusBadge status={order.status} />
        </div>

        <dl className="mt-4 grid gap-3 border-t border-admin-line pt-4 sm:grid-cols-4">
          <div>
            <dt className="text-xs uppercase tracking-widest text-admin-text/60">Cliente</dt>
            <dd className="truncate font-mono text-sm font-bold text-white">{order.userId}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-widest text-admin-text/60">Total</dt>
            <dd className="font-display text-xl font-extrabold text-accent-lime">
              {formatPrice(order.total)}
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-widest text-admin-text/60">Cristales</dt>
            <dd className="font-display text-xl font-extrabold text-admin-accent">
              +{order.crystalsEarned}
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-widest text-admin-text/60">Artículos</dt>
            <dd className="font-display text-xl font-extrabold text-white">{itemCount}</dd>
          </div>
        </dl>
      </div>

      <div className="rounded-xl border border-admin-line bg-admin-1 p-4">
        <h2 className="font-display text-sm font-extrabold uppercase tracking-widest text-admin-text/60">
          Productos
        </h2>
        <ul className="mt-2 divide-y divide-admin-line">
          {order.items.map((item) => (
            <li
              key={`${order.id}-${item.productId}`}
              className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
            >
              <div className="min-w-0">
                <p className="truncate font-bold text-white">{item.name}</p>
                <p className="text-sm text-admin-text/60">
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

      <div className="rounded-xl border border-admin-line bg-admin-1 p-4">
        <h2 className="mb-3 font-display text-sm font-extrabold uppercase tracking-widest text-admin-text/60">
          Seguimiento
        </h2>
        <OrderStatusEditor key={`${order.id}-${order.status}`} order={order} onUpdated={reload} />
        <p className="mt-3 text-xs text-admin-text/50">
          El cambio se guarda en los datos mock y se refleja en la vista del cliente.
        </p>
      </div>
    </div>
  )
}
