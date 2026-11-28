import { useCallback, useEffect, useState } from 'react'
import type { Order } from '../../../types/domain'
import { orderService } from '../../../services'
import { getErrorMessage } from '../../../shared/utils/errors'

interface OrdersState {
  requestKey: string
  orders: Order[]
  error: string | null
}

/**
 * `userId` definido -> órdenes del cliente.
 * `userId` undefined -> todas las órdenes (admin).
 */
export function useOrders(userId?: string) {
  const [reloadKey, setReloadKey] = useState(0)
  const [state, setState] = useState<OrdersState>({
    requestKey: '',
    orders: [],
    error: null,
  })

  const requestKey = `${userId ?? 'all'}:${reloadKey}`

  useEffect(() => {
    let active = true
    const key = `${userId ?? 'all'}:${reloadKey}`
    const request = userId
      ? orderService.listByUser(userId)
      : orderService.listAll()

    request
      .then((orders) => {
        if (!active) return
        setState({ requestKey: key, orders, error: null })
      })
      .catch((cause: unknown) => {
        if (!active) return
        setState({ requestKey: key, orders: [], error: getErrorMessage(cause) })
      })

    return () => {
      active = false
    }
  }, [userId, reloadKey])

  const reload = useCallback(() => setReloadKey((key) => key + 1), [])
  const loading = state.requestKey !== requestKey

  return { orders: state.orders, loading, error: state.error, reload }
}
