import type { AuthService } from '../features/auth/services/authService'
import type { ProductService } from '../features/products/services/productService'
import type { StorefrontService } from '../features/products/services/storefrontService'
import type { OrderService } from '../features/orders/services/orderService'
import type { RewardService } from '../features/rewards/services/rewardService'
import type { FlashOfferService } from '../features/promos/services/flashOfferService'
import type { ComboService } from '../features/combos/services/comboService'
import {
  mockAuthService,
  mockComboService,
  mockFlashOfferService,
  mockOrderService,
  mockProductService,
  mockRewardService,
  mockStorefrontService,
} from '../mocks'

/**
 * Punto único de composición de servicios.
 * Al integrar Firebase/S3 solo cambian estas implementaciones,
 * no los componentes ni los hooks.
 */
export const authService: AuthService = mockAuthService
export const productService: ProductService = mockProductService
export const storefrontService: StorefrontService = mockStorefrontService
export const orderService: OrderService = mockOrderService
export const rewardService: RewardService = mockRewardService
export const flashOfferService: FlashOfferService = mockFlashOfferService
export const comboService: ComboService = mockComboService
