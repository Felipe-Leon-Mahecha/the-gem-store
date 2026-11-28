import { useCallback, useEffect, useState } from 'react'
import type { Product } from '../../../types/domain'
import { productService } from '../../../services'
import { getErrorMessage } from '../../../shared/utils/errors'

interface ProductState {
  requestKey: string | null
  product: Product | null
  error: string | null
}

export function useProduct(id: string | undefined) {
  const [reloadKey, setReloadKey] = useState(0)
  const [state, setState] = useState<ProductState>({
    requestKey: null,
    product: null,
    error: null,
  })

  const requestKey = id ? `${id}:${reloadKey}` : null

  useEffect(() => {
    if (!id) return
    let active = true

    productService
      .getById(id)
      .then((data) => {
        if (!active) return
        setState({ requestKey: `${id}:${reloadKey}`, product: data, error: null })
      })
      .catch((cause: unknown) => {
        if (!active) return
        setState({
          requestKey: `${id}:${reloadKey}`,
          product: null,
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
    product: loading ? null : state.product,
    loading,
    error: loading ? null : state.error,
    reload,
  }
}
