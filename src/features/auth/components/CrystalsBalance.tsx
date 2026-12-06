import { Icon } from '../../../shared/components/Icon'
import { cn } from '../../../shared/utils/cn'

export interface CrystalsBalanceProps {
  value: number
  className?: string
}

/** Saldo de cristales (puntos de fidelidad, no moneda del juego). */
export function CrystalsBalance({ value, className }: CrystalsBalanceProps) {
  return (
    <span
      title="Cristales"
      className={cn(
        'inline-flex items-center gap-1.5 whitespace-nowrap rounded-pill border border-accent-gold/40 bg-surface px-3 py-1.5 text-sm font-bold text-content',
        className,
      )}
    >
      <Icon name="gem" className="h-3.5 w-3.5 text-accent-gold" />
      {value.toLocaleString('es-CO')}
      <span className="sr-only">cristales</span>
    </span>
  )
}
