import { useCallback, useEffect, useState } from 'react'
import type { Product, StorefrontConfig } from '../../../types/domain'
import { productService, storefrontService } from '../../../services'
import { getErrorMessage } from '../../../shared/utils/errors'

interface CatalogState {
  requestKey: number
  products: Product[]
  storefront: StorefrontConfig | null
  error: string | null
}

export function useCatalog() {
  const [reloadKey, setReloadKey] = useState(0)
  const [state, setState] = useState<CatalogState>({
    requestKey: -1,
    products: [],
    storefront: null,
    error: null,
  })

  useEffect(() => {
    let active = true

    Promise.all([productService.list(), storefrontService.get()])
      .then(([products, storefront]) => {
        if (!active) return
        setState({ requestKey: reloadKey, products, storefront, error: null })
      })
      .catch((cause: unknown) => {
        if (!active) return
        setState({
          requestKey: reloadKey,
          products: [],
          storefront: null,
          error: getErrorMessage(cause),
        })
      })

    return () => {
      active = false
    }
  }, [reloadKey])

  const reload = useCallback(() => setReloadKey((key) => key + 1), [])
  const loading = state.requestKey !== reloadKey

  return {
    products: state.products,
    storefront: state.storefront,
    loading,
    error: state.error,
    reload,
  }
}
