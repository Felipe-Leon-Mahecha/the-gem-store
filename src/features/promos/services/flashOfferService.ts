import type { FlashOffer } from '../../../types/domain'

export interface FlashOfferService {
  /** Oferta relámpago vigente, o null si no hay ninguna activa. */
  getActive(): Promise<FlashOffer | null>
}
