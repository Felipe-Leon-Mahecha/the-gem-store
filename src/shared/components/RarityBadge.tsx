import type { Rarity } from '../../types/domain'
import { cn } from '../utils/cn'

const CLASSES: Record<Rarity, string> = {
  BASICO: 'border-rarity-basico/50 text-rarity-basico',
  ESPECIAL: 'border-rarity-especial/50 text-rarity-especial',
  EPICA: 'border-rarity-epica/50 text-rarity-epica',
  DEMON: 'border-rarity-demon/50 text-rarity-demon',
  VIP: 'border-rarity-vip/50 text-rarity-vip',
  LEGENDARIO: 'border-rarity-legendario/50 text-rarity-legendario',
  EXCLUSIVO: 'border-rarity-exclusivo/50 text-rarity-exclusivo',
}

export interface RarityBadgeProps {
  rarity: Rarity
  className?: string
}

export function RarityBadge({ rarity, className }: RarityBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-pill border bg-base/40 px-2 py-0.5 font-display text-[10px] font-extrabold uppercase tracking-widest',
        CLASSES[rarity],
        className,
      )}
    >
      {rarity}
    </span>
  )
}
