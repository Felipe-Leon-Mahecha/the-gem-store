import { useCallback, useEffect, useState } from 'react'
import type { Combo } from '../../../types/domain'
import { comboService } from '../../../services'
import { getErrorMessage } from '../../../shared/utils/errors'

interface CombosState {
  requestKey: number
  combos: Combo[]
  error: string | null
}

export function useCombos() {
  const [reloadKey, setReloadKey] = useState(0)
  const [state, setState] = useState<CombosState>({
    requestKey: -1,
    combos: [],
    error: null,
  })

  useEffect(() => {
    let active = true

    comboService
      .list()
      .then((combos) => {
        if (active) setState({ requestKey: reloadKey, combos, error: null })
      })
      .catch((cause: unknown) => {
        if (active) {
          setState({
            requestKey: reloadKey,
            combos: [],
            error: getErrorMessage(cause, 'No pudimos cargar los combos.'),
          })
        }
      })

    return () => {
      active = false
    }
  }, [reloadKey])

  const reload = useCallback(() => setReloadKey((key) => key + 1), [])

  return {
    combos: state.combos,
    loading: state.requestKey !== reloadKey,
    error: state.error,
    reload,
  }
}
