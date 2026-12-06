import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import type { Order, OrderStatus } from '../types/domain'
import { AdminPageHeader } from '../features/admin/components/AdminPageHeader'
import { useOrders } from '../features/orders/hooks/useOrders'
import { orderService } from '../services'
import { ErrorMessage } from '../shared/components/ErrorMessage'
import { Icon } from '../shared/components/Icon'
import { LinkButton } from '../shared/components/LinkButton'
import { Skeleton } from '../shared/components/Skeleton'
import { ORDER_STATUS_LABELS, StatusBadge } from '../shared/components/StatusBadge'
import { useToast } from '../shared/hooks/useToast'
import { formatPrice } from '../shared/utils/currency'
import { formatDate } from '../shared/utils/date'
import { getErrorMessage } from '../shared/utils/errors'

type StatusFilter = OrderStatus | 'all'

const STATUS_ORDER: OrderStatus[] = ['pending', 'processing', 'completed', 'cancelled']

export default function AdminOrders() {
  const { orders, loading, error, reload } = useOrders()
  const { showToast } = useToast()
  const [filter, setFilter] = useState<StatusFilter>('all')
  const [busyId, setBusyId] = useState<string | null>(null)

  const counts = useMemo(() => {
    const result: Record<StatusFilter, number> = {
      all: orders.length,
      pending: 0,
      processing: 0,
      completed: 0,
      cancelled: 0,
    }
    orders.forEach((order) => {
      result[order.status] += 1
    })
    return result
  }, [orders])

  const filtered = useMemo(
    () => (filter === 'all' ? orders : orders.filter((order) => order.status === filter)),
    [orders, filter],
  )

  const handleStatus = async (order: Order, status: OrderStatus) => {
    if (status === order.status) return
    setBusyId(order.id)
    try {
      await orderService.updateStatus(order.id, status)
      showToast(`Orden ${order.id} → ${ORDER_STATUS_LABELS[status]}.`)
      reload()
    } catch (cause) {
      showToast(getErrorMessage(cause, 'No pudimos cambiar el estado.'), 'error')
    } finally {
      setBusyId(null)
    }
  }

  return (
    <div>
      <AdminPageHeader
        title="Órdenes"
        description="Filtra por estado, revisa el detalle y actualiza el seguimiento."
      />

      <div className="mb-4 flex flex-wrap gap-1.5" role="group" aria-label="Filtrar órdenes por estado">
        {(['all', ...STATUS_ORDER] as StatusFilter[]).map((value) => {
          const active = filter === value
          const label = value === 'all' ? 'Todas' : ORDER_STATUS_LABELS[value]
          return (
            <button
              key={value}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(value)}
              className={
                active
                  ? 'focus-ring min-h-11 rounded-pill border border-admin-accent bg-admin-accent px-3 text-sm font-bold text-[#231500]'
                  : 'focus-ring min-h-11 rounded-pill border border-admin-line bg-admin-1 px-3 text-sm font-bold text-admin-text/80 hover:border-admin-accent hover:text-white'
              }
            >
              {label} ({counts[value]})
            </button>
          )
        })}
      </div>

      {loading ? (
        <div className="space-y-2" aria-busy="true" aria-label="Cargando órdenes">
          {Array.from({ length: 4 }).map((_, index) => (
            <Skeleton key={index} className="h-24 w-full rounded-xl" />
          ))}
        </div>
      ) : error ? (
        <ErrorMessage title="No pudimos cargar las órdenes" message={error} onRetry={reload} />
      ) : filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-admin-line bg-admin-1 px-6 py-10 text-center">
          <Icon name="receipt" className="mx-auto h-8 w-8 text-admin-accent" />
          <p className="mt-2 font-bold text-white">Sin órdenes en este estado</p>
          <p className="mt-1 text-sm text-admin-text/60">
            Cambia el filtro para ver otras órdenes.
          </p>
        </div>
      ) : (
        <ul className="space-y-2">
          {filtered.map((order) => {
            const itemCount = order.items.reduce((sum, item) => sum + item.quantity, 0)
            const busy = busyId === order.id
            return (
              <li
                key={order.id}
                className="rounded-xl border border-admin-line bg-admin-1 p-3"
              >
                <div className="flex flex-wrap items-center gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Link
                        to={`/admin/orders/${encodeURIComponent(order.id)}`}
                        className="focus-ring rounded font-display text-lg font-extrabold text-white hover:text-admin-accent"
                      >
                        {order.id}
                      </Link>
                      <StatusBadge status={order.status} />
                    </div>
                    <p className="text-xs text-admin-text/60">
                      {formatDate(order.createdAt)} · {itemCount}{' '}
                      {itemCount === 1 ? 'artículo' : 'artículos'} · cliente{' '}
                      {order.userId}
                    </p>
                    <p className="mt-0.5 truncate text-sm text-admin-text/70">
                      {order.items.map((item) => item.name).join(', ')}
                    </p>
                  </div>

                  <p className="font-display text-lg font-extrabold text-accent-lime">
                    {formatPrice(order.total)}
                  </p>

                  <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-admin-text/60">
                    Estado
                    <select
                      value={order.status}
                      disabled={busy}
                      aria-label={`Cambiar estado de la orden ${order.id}`}
                      onChange={(event) =>
                        handleStatus(order, event.target.value as OrderStatus)
                      }
                      className="focus-ring min-h-11 rounded-lg border border-admin-line bg-admin-bg px-2 text-sm font-semibold text-admin-text disabled:opacity-50"
                    >
                      {STATUS_ORDER.map((status) => (
                        <option key={status} value={status}>
                          {ORDER_STATUS_LABELS[status]}
                        </option>
                      ))}
                    </select>
                  </label>

                  <LinkButton
                    to={`/admin/orders/${encodeURIComponent(order.id)}`}
                    variant="secondary"
                  >
                    Ver detalle
                  </LinkButton>
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
