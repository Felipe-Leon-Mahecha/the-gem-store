import type { StorefrontService } from '../features/products/services/storefrontService'
import type { StorefrontConfig } from '../types/domain'
import { mockDelay, readStorefront, saveStorefront } from './db'

export const mockStorefrontService: StorefrontService = {
  async get(): Promise<StorefrontConfig> {
    await mockDelay()
    return readStorefront()
  },

  async update(config: StorefrontConfig): Promise<StorefrontConfig> {
    await mockDelay()
    saveStorefront(config)
    return config
  },
}
