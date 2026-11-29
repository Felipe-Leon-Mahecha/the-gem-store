import { beforeEach, describe, expect, it } from 'vitest'
import {
  DAILY_GIFT_CRYSTALS,
  resolveDailyGift,
  toDayKey,
} from '../features/rewards/utils/dailyGift'
import { mockAuthService, mockRewardService, resetMockDb, setMockLatency } from '../mocks'

beforeEach(() => {
  setMockLatency(0)
  resetMockDb()
})

describe('resolveDailyGift', () => {
  const now = new Date(2026, 10, 29, 15, 0, 0)

  it('está disponible si nunca se reclamó', () => {
    expect(resolveDailyGift(null, now)).toEqual({
      available: true,
      lastClaimedAt: null,
      nextAvailableAt: null,
    })
  })

  it('bloquea un segundo reclamo el mismo día local', () => {
    const status = resolveDailyGift(new Date(2026, 10, 29, 8, 0, 0).toISOString(), now)

    expect(status.available).toBe(false)
    expect(status.nextAvailableAt).toBe(new Date(2026, 10, 30, 0, 0, 0).toISOString())
  })

  it('vuelve a estar disponible al día siguiente', () => {
    const status = resolveDailyGift(new Date(2026, 10, 28, 23, 59, 0).toISOString(), now)

    expect(status.available).toBe(true)
    expect(status.nextAvailableAt).toBeNull()
  })

  it('ignora fechas inválidas y permite reclamar', () => {
    expect(resolveDailyGift('no-es-fecha', now).available).toBe(true)
  })

  it('usa el calendario local para la clave del día', () => {
    expect(toDayKey(new Date(2026, 0, 5, 23, 30))).toBe('2026-01-05')
    expect(toDayKey('fecha-invalida')).toBe('')
  })
})

describe('mockRewardService', () => {
  it('suma 25 cristales y bloquea el segundo reclamo del día', async () => {
    const user = await mockAuthService.login({
      email: 'jugador@thegem.demo',
      password: 'gem123',
    })
    expect(user.crystals).toBe(250)

    const claim = await mockRewardService.claimDailyGift(user.uid)
    expect(claim.amount).toBe(DAILY_GIFT_CRYSTALS)
    expect(claim.user.crystals).toBe(250 + DAILY_GIFT_CRYSTALS)

    const status = await mockRewardService.getDailyGiftStatus(user.uid)
    expect(status.available).toBe(false)

    await expect(mockRewardService.claimDailyGift(user.uid)).rejects.toThrow(
      'Ya reclamaste el regalo de hoy',
    )

    const profile = await mockAuthService.getCurrentUser()
    expect(profile?.crystals).toBe(250 + DAILY_GIFT_CRYSTALS)
  })

  it('falla para un usuario inexistente', async () => {
    await expect(
      mockRewardService.claimDailyGift('user-inexistente'),
    ).rejects.toThrow('No encontramos el perfil del usuario')
  })
})
