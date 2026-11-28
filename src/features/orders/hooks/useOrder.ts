import { useCallback, useEffect, useState } from 'react'
import type { Order } from '../../../types/domain'
import { orderService } from '../../../services'
import { getErrorMessage } from '../../../shared/utils/errors'

interface OrderState {
  requestKey: string | null
  order: Order | null
  error: string | null
}

export function useOrder(id: string | undefined) {
  const [reloadKey, setReloadKey] = useState(0)
  const [state, setState] = useState<OrderState>({
    requestKey: null,
    order: null,
    error: null,
  })

  const requestKey = id ? `${id}:${reloadKey}` : null

  useEffect(() => {
    if (!id) return
    let active = true

    orderService
      .getById(id)
      .then((order) => {
        if (!active) return
        setState({ requestKey: `${id}:${reloadKey}`, order, error: null })
      })
      .catch((cause: unknown) => {
        if (!active) return
        setState({
          requestKey: `${id}:${reloadKey}`,
          order: null,
          error: getErrorMessage(cause),
        })
      })

    return () => {
      active = false
    }
  }, [id, reloadKey])

  const reload = useCallback(() => setReloadKey((key) => key + 1), [])
  const loading = requestKey !== null && state.requestKey !== requestKey

  return {
    order: loading ? null : state.order,
    loading,
    error: loading ? null : state.error,
    reload,
  }
}
