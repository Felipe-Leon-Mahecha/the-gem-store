import { useCallback, useEffect, useState } from 'react'
import type { FlashOffer } from '../../../types/domain'
import { flashOfferService } from '../../../services'
import { getErrorMessage } from '../../../shared/utils/errors'

interface FlashOfferState {
  requestKey: number
  offer: FlashOffer | null
  error: string | null
}

export function useFlashOffer() {
  const [reloadKey, setReloadKey] = useState(0)
  const [state, setState] = useState<FlashOfferState>({
    requestKey: -1,
    offer: null,
    error: null,
  })

  useEffect(() => {
    let active = true

    flashOfferService
      .getActive()
      .then((offer) => {
        if (active) setState({ requestKey: reloadKey, offer, error: null })
      })
      .catch((cause: unknown) => {
        if (active) {
          setState({
            requestKey: reloadKey,
            offer: null,
            error: getErrorMessage(cause, 'No pudimos cargar la oferta relámpago.'),
          })
        }
      })

    return () => {
      active = false
    }
  }, [reloadKey])

  const reload = useCallback(() => setReloadKey((key) => key + 1), [])

  return {
    offer: state.offer,
    loading: state.requestKey !== reloadKey,
    error: state.error,
    reload,
  }
}
