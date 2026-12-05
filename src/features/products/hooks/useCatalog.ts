import { useCallback, useEffect, useState } from 'react'
import type {
  ProductCategory,
  Rarity,
  StorefrontConfig,
} from '../../../types/domain'
import type { ProductSort } from '../services/productService'
import { storefrontService } from '../../../services'
import { getErrorMessage } from '../../../shared/utils/errors'
import { usePaginatedProducts } from './usePaginatedProducts'

export interface UseCatalogParams {
  category?: ProductCategory
  search?: string
  rarity?: Rarity
  sort?: ProductSort
  pageSize?: number
}

export function useCatalog({
  category,
  search,
  rarity,
  sort,
  pageSize = 12,
}: UseCatalogParams = {}) {
  const paginated = usePaginatedProducts({
    category,
    search,
    rarity,
    sort,
    pageSize,
    visibleOnly: true,
  })

  const [storefrontKey, setStorefrontKey] = useState(0)
  const [storefrontState, setStorefrontState] = useState<{
    requestKey: number
    config: StorefrontConfig | null
    error: string | null
  }>({ requestKey: -1, config: null, error: null })

  useEffect(() => {
    let active = true

    storefrontService
      .get()
      .then((config) => {
        if (!active) return
        setStorefrontState({ requestKey: storefrontKey, config, error: null })
      })
      .catch((cause: unknown) => {
        if (!active) return
        setStorefrontState({
          requestKey: storefrontKey,
          config: null,
          error: getErrorMessage(cause, 'No pudimos cargar la portada.'),
        })
      })

    return () => {
      active = false
    }
  }, [storefrontKey])

  const storefront = storefrontState.config
  const storefrontLoading = storefrontState.requestKey !== storefrontKey
  const storefrontError = storefrontState.error

  const { reload: reloadProducts } = paginated

  const reload = useCallback(() => {
    setStorefrontKey((key) => key + 1)
    reloadProducts()
  }, [reloadProducts])

  return {
    products: paginated.products,
    storefront,
    loading: paginated.loading || storefrontLoading,
    loadingMore: paginated.loadingMore,
    error: paginated.error ?? storefrontError,
    nextCursor: paginated.nextCursor,
    loadMore: paginated.loadMore,
    reload,
  }
}
