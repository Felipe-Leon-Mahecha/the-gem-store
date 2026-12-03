import type { FlashOfferService } from '../features/promos/services/flashOfferService'
import { mockDelay } from './db'

function endOfToday(): string {
  const end = new Date()
  end.setHours(23, 59, 59, 999)
  return end.toISOString()
}

/**
 * Oferta relámpago mock: termina a medianoche local.
 * TODO: programar ofertas reales desde Firestore/panel admin.
 */
export const mockFlashOfferService: FlashOfferService = {
  async getActive() {
    await mockDelay()
    return {
      id: 'flash-dark-aurora',
      productId: 'dark-aurora-blue',
      discountPercent: 35,
      endsAt: endOfToday(),
    }
  },
}
