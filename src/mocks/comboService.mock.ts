import type { ComboService } from '../features/combos/services/comboService'
import { mockDelay, readCombos } from './db'

/** Combos mock guardados en localStorage (semilla: 4 packs). */
export const mockComboService: ComboService = {
  async list() {
    await mockDelay()
    return readCombos()
  },
}
