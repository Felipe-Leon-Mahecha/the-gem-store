import type { UserProfile } from '../../../types/domain'
import type { DailyGiftStatus } from '../utils/dailyGift'

export interface DailyGiftClaim {
  amount: number
  claimedAt: string
  user: UserProfile
}

export interface RewardService {
  getDailyGiftStatus(userId: string): Promise<DailyGiftStatus>
  /** Reclama el regalo del día; falla si ya se reclamó hoy. */
  claimDailyGift(userId: string): Promise<DailyGiftClaim>
}
