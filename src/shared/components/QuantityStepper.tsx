import { cn } from '../utils/cn'

export interface QuantityStepperProps {
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
  label?: string
  className?: string
}

export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max,
  label = 'Cantidad',
  className,
}: QuantityStepperProps) {
  const canDecrease = value > min
  const canIncrease = max === undefined || value < max

  return (
    <div
      role="group"
      aria-label={label}
      className={cn('inline-flex items-center gap-1', className)}
    >
      <button
        type="button"
        aria-label="Quitar una unidad"
        disabled={!canDecrease}
        onClick={() => onChange(value - 1)}
        className="focus-ring flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-surface-2 text-lg font-bold text-content disabled:opacity-40"
      >
        −
      </button>
      <span
        aria-live="polite"
        className="min-w-8 text-center font-display text-base font-bold text-content"
      >
        {value}
      </span>
      <button
        type="button"
        aria-label="Agregar una unidad"
        disabled={!canIncrease}
        onClick={() => onChange(value + 1)}
        className="focus-ring flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-surface-2 text-lg font-bold text-content disabled:opacity-40"
      >
        +
      </button>
    </div>
  )
}
