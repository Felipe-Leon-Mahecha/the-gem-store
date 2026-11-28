import type { OrderStatus } from '../../types/domain'
import { cn } from '../utils/cn'

const CLASSES: Record<OrderStatus, string> = {
  pending: 'bg-accent-gold text-[#0a0f1a]',
  processing: 'bg-accent-cyan text-[#00171a]',
  completed: 'bg-accent-lime text-[#0a1400]',
  cancelled: 'bg-accent-red text-[#1a0004]',
}

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  pending: 'Pendiente',
  processing: 'En proceso',
  completed: 'Completada',
  cancelled: 'Cancelada',
}

export interface StatusBadgeProps {
  status: OrderStatus
  className?: string
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-pill px-2.5 py-1 font-display text-[10px] font-extrabold uppercase tracking-wider',
        CLASSES[status],
        className,
      )}
    >
      {ORDER_STATUS_LABELS[status]}
    </span>
  )
}
