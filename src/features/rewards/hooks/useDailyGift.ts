import { useCallback, useEffect, useState } from 'react'
import { rewardService } from '../../../services'
import { getErrorMessage } from '../../../shared/utils/errors'
import type { DailyGiftStatus } from '../utils/dailyGift'
import type { DailyGiftClaim } from '../services/rewardService'

interface DailyGiftState {
  requestKey: number
  status: DailyGiftStatus | null
  error: string | null
}

export function useDailyGift(userId: string | undefined) {
  const [reloadKey, setReloadKey] = useState(0)
  const [claiming, setClaiming] = useState(false)
  const [state, setState] = useState<DailyGiftState>({
    requestKey: -1,
    status: null,
    error: null,
  })

  useEffect(() => {
    if (!userId) return

    let active = true
    rewardService
      .getDailyGiftStatus(userId)
      .then((status) => {
        if (active) setState({ requestKey: reloadKey, status, error: null })
      })
      .catch((cause: unknown) => {
        if (active) {
          setState({
            requestKey: reloadKey,
            status: null,
            error: getErrorMessage(cause, 'No pudimos consultar el regalo diario.'),
          })
        }
      })

    return () => {
      active = false
    }
  }, [userId, reloadKey])

  const reload = useCallback(() => setReloadKey((key) => key + 1), [])

  const claim = useCallback(async (): Promise<DailyGiftClaim> => {
    if (!userId) {
      throw new Error('Necesitas iniciar sesión para reclamar el regalo diario.')
    }
    setClaiming(true)
    try {
      const result = await rewardService.claimDailyGift(userId)
      setReloadKey((key) => key + 1)
      return result
    } finally {
      setClaiming(false)
    }
  }, [userId])

  return {
    status: state.status,
    loading: Boolean(userId) && state.requestKey !== reloadKey,
    error: state.error,
    claiming,
    claim,
    reload,
  }
}
