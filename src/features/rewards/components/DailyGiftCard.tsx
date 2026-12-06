import { useAuth } from '../../auth/hooks/useAuth'
import { useToast } from '../../../shared/hooks/useToast'
import { Button } from '../../../shared/components/Button'
import { Icon } from '../../../shared/components/Icon'
import { formatDate } from '../../../shared/utils/date'
import { getErrorMessage } from '../../../shared/utils/errors'
import { DAILY_GIFT_CRYSTALS } from '../utils/dailyGift'
import { useDailyGift } from '../hooks/useDailyGift'

export function DailyGiftCard() {
  const { user, refresh } = useAuth()
  const { showToast } = useToast()
  const { status, loading, error, claiming, claim, reload } = useDailyGift(user?.uid)

  if (!user) return null

  const handleClaim = async () => {
    try {
      const result = await claim()
      await refresh()
      showToast(`¡+${result.amount} cristales! Vuelve mañana por más.`)
    } catch (cause) {
      showToast(
        getErrorMessage(cause, 'No pudimos reclamar el regalo diario.'),
        'error',
      )
      reload()
    }
  }

  return (
    <section
      aria-label="Regalo diario"
      className="rounded-card border border-accent-purple/40 bg-gradient-to-br from-[#251238] to-surface p-4"
    >
      <div className="flex flex-wrap items-center gap-3">
        <span
          aria-hidden="true"
          className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-line bg-base/60 text-accent-purple"
        >
          <Icon name="gift" className="h-6 w-6" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-display text-[11px] font-extrabold uppercase tracking-widest text-accent-purple">
            Regalo diario
          </p>
          <p className="mt-0.5 text-sm text-content">
            Reclama <b className="text-accent-gold">{DAILY_GIFT_CRYSTALS} cristales</b>{' '}
            una vez al día.
          </p>
        </div>
        <Button
          variant="gold"
          loading={claiming}
          disabled={loading || !status?.available}
          onClick={handleClaim}
        >
          {loading ? 'Cargando…' : status?.available ? 'Reclamar' : 'Reclamado'}
        </Button>
      </div>

      <p className="mt-2 text-xs text-content-muted" aria-live="polite">
        {loading
          ? 'Consultando disponibilidad…'
          : status?.available
            ? 'Tu regalo de hoy está listo.'
            : status?.nextAvailableAt
              ? `Vuelve el ${formatDate(status.nextAvailableAt)} a las 00:00.`
              : 'Reclama tu regalo para empezar a subir de nivel Elite.'}
      </p>

      {error ? (
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <p role="alert" className="text-xs font-semibold text-accent-red">
            {error}
          </p>
          <Button size="sm" variant="ghost" onClick={reload}>
            Reintentar
          </Button>
        </div>
      ) : null}
    </section>
  )
}
