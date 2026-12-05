import { useCallback, useEffect, useRef, useState } from 'react'
import type { Product, ProductCategory, Rarity } from '../../../types/domain'
import type { ProductSort } from '../services/productService'
import { productService } from '../../../services'
import { getErrorMessage } from '../../../shared/utils/errors'

export interface UsePaginatedProductsParams {
  category?: ProductCategory
  search?: string
  rarity?: Rarity
  sort?: ProductSort
  pageSize?: number
  visibleOnly?: boolean
  exclusiveOnly?: boolean
}

interface PaginatedState {
  requestKey: number
  products: Product[]
  nextCursor: string | null
  error: string | null
}

/**
 * Lista paginada por cursor. Cada cambio de filtro reinicia desde la primera
 * página; `loadMore` avanza con el cursor entregado por el servicio.
 */
export function usePaginatedProducts({
  category,
  search,
  rarity,
  sort,
  pageSize = 12,
  visibleOnly,
  exclusiveOnly,
}: UsePaginatedProductsParams = {}) {
  const [reloadKey, setReloadKey] = useState(0)
  const [loadingMore, setLoadingMore] = useState(false)
  const [state, setState] = useState<PaginatedState>({
    requestKey: -1,
    products: [],
    nextCursor: null,
    error: null,
  })
  const requestKeyRef = useRef(0)

  useEffect(() => {
    let active = true
    requestKeyRef.current = reloadKey

    productService
      .list({ category, search, rarity, sort, pageSize, visibleOnly, exclusiveOnly })
      .then((page) => {
        if (!active) return
        setLoadingMore(false)
        setState({
          requestKey: reloadKey,
          products: page.items,
          nextCursor: page.nextCursor,
          error: null,
        })
      })
      .catch((cause: unknown) => {
        if (!active) return
        setLoadingMore(false)
        setState({
          requestKey: reloadKey,
          products: [],
          nextCursor: null,
          error: getErrorMessage(cause, 'No pudimos cargar los productos.'),
        })
      })

    return () => {
      active = false
    }
  }, [reloadKey, category, search, rarity, sort, pageSize, visibleOnly, exclusiveOnly])

  const loadMore = useCallback(async () => {
    const cursor = state.nextCursor
    if (!cursor || loadingMore) return

    const requestKey = requestKeyRef.current
    setLoadingMore(true)
    try {
      const page = await productService.list({
        category,
        search,
        rarity,
        sort,
        pageSize,
        cursor,
        visibleOnly,
        exclusiveOnly,
      })
      if (requestKeyRef.current !== requestKey) return
      setState((current) => ({
        ...current,
        products: [...current.products, ...page.items],
        nextCursor: page.nextCursor,
      }))
    } catch (cause: unknown) {
      if (requestKeyRef.current !== requestKey) return
      setState((current) => ({
        ...current,
        error: getErrorMessage(cause, 'No pudimos cargar más productos.'),
      }))
    } finally {
      if (requestKeyRef.current === requestKey) setLoadingMore(false)
    }
  }, [
    state.nextCursor,
    loadingMore,
    category,
    search,
    rarity,
    sort,
    pageSize,
    visibleOnly,
    exclusiveOnly,
  ])

  const reload = useCallback(() => setReloadKey((key) => key + 1), [])

  return {
    products: state.products,
    nextCursor: state.nextCursor,
    loading: state.requestKey !== reloadKey,
    loadingMore,
    error: state.error,
    loadMore,
    reload,
  }
}
