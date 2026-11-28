import type { StorefrontConfig } from '../../../types/domain'

export interface StorefrontService {
  get(): Promise<StorefrontConfig>
  update(config: StorefrontConfig): Promise<StorefrontConfig>
}
