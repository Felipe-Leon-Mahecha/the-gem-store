import type { Combo } from '../../../types/domain'

export interface ComboService {
  list(): Promise<Combo[]>
}
