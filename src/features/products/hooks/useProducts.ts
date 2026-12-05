import { useCallback, useEffect, useState } from 'react'
import type { Product } from '../../../types/domain'
import { productService } from '../../../services'
import { getErrorMessage } from '../../../shared/utils/errors'

interface ProductsState {
  requestKey: number
  products: Product[]
  error: string | null
}

export function useProducts() {
  const [reloadKey, setReloadKey] = useState(0)
  const [state, setState] = useState<ProductsState>({
    requestKey: -1,
    products: [],
    error: null,
  })

  useEffect(() => {
    let active = true

    productService
      .list()
      .then((page) => {
        if (!active) return
        setState({ requestKey: reloadKey, products: page.items, error: null })
      })
      .catch((cause: unknown) => {
        if (!active) return
        setState({
          requestKey: reloadKey,
          products: [],
          error: getErrorMessage(cause),
        })
      })

    return () => {
      active = false
    }
  }, [reloadKey])

  const reload = useCallback(() => setReloadKey((key) => key + 1), [])
  const loading = state.requestKey !== reloadKey

  return { products: state.products, loading, error: state.error, reload }
}
