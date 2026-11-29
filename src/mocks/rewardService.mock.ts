import type { RewardService } from '../features/rewards/services/rewardService'
import {
  DAILY_GIFT_CRYSTALS,
  resolveDailyGift,
} from '../features/rewards/utils/dailyGift'
import {
  mockDelay,
  readDailyGifts,
  readUsers,
  saveDailyGifts,
  saveUsers,
} from './db'
import { toProfile } from './authService.mock'

/**
 * Regalo diario mock: 25 cristales una vez por día de calendario.
 * TODO: mover el control de reclamos a Firestore al integrar el backend.
 */
export const mockRewardService: RewardService = {
  async getDailyGiftStatus(userId: string) {
    await mockDelay()
    return resolveDailyGift(readDailyGifts()[userId])
  },

  async claimDailyGift(userId: string) {
    await mockDelay()
    const now = new Date()
    const gifts = readDailyGifts()
    const status = resolveDailyGift(gifts[userId], now)

    if (!status.available) {
      throw new Error('Ya reclamaste el regalo de hoy. Vuelve mañana.')
    }

    const users = readUsers()
    const index = users.findIndex((user) => user.uid === userId)
    if (index === -1) throw new Error('No encontramos el perfil del usuario.')

    const claimedAt = now.toISOString()
    const updated = {
      ...users[index],
      crystals: users[index].crystals + DAILY_GIFT_CRYSTALS,
    }

    saveDailyGifts({ ...gifts, [userId]: claimedAt })
    saveUsers(users.map((user, itemIndex) => (itemIndex === index ? updated : user)))

    return {
      amount: DAILY_GIFT_CRYSTALS,
      claimedAt,
      user: toProfile(updated),
    }
  },
}
