import { useCallback, useEffect, useState } from 'react'
import type { StorefrontConfig } from '../../../types/domain'
import { storefrontService } from '../../../services'
import { getErrorMessage } from '../../../shared/utils/errors'

interface StorefrontState {
  requestKey: number
  config: StorefrontConfig | null
  error: string | null
}

export function useStorefront() {
  const [reloadKey, setReloadKey] = useState(0)
  const [state, setState] = useState<StorefrontState>({
    requestKey: -1,
    config: null,
    error: null,
  })

  useEffect(() => {
    let active = true

    storefrontService
      .get()
      .then((config) => {
        if (!active) return
        setState({ requestKey: reloadKey, config, error: null })
      })
      .catch((cause: unknown) => {
        if (!active) return
        setState({
          requestKey: reloadKey,
          config: null,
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
    config: state.config,
    loading,
    error: state.error,
    reload,
    /** Cambia solo cuando se recarga; sirve como `key` del editor. */
    version: state.requestKey,
  }
}
