import type { ReactNode } from 'react'
import { cn } from '../../../shared/utils/cn'

export type StatTone = 'gold' | 'cyan' | 'lime' | 'red' | 'purple'

const TONES: Record<StatTone, string> = {
  gold: 'text-admin-accent',
  cyan: 'text-accent-cyan',
  lime: 'text-accent-lime',
  red: 'text-accent-red',
  purple: 'text-accent-purple',
}

export interface StatCardProps {
  label: string
  value: ReactNode
  hint?: string
  icon?: string
  tone?: StatTone
}

export function StatCard({ label, value, hint, icon, tone = 'gold' }: StatCardProps) {
  return (
    <div className="rounded-xl border border-admin-line bg-admin-1 p-4">
      <div className="flex items-start justify-between gap-2">
        <p className="text-xs font-bold uppercase tracking-widest text-admin-text/60">{label}</p>
        {icon ? (
          <span aria-hidden="true" className="text-lg">
            {icon}
          </span>
        ) : null}
      </div>
      <p className={cn('mt-2 font-display text-2xl font-extrabold tabular-nums', TONES[tone])}>
        {value}
      </p>
      {hint ? <p className="mt-1 text-xs text-admin-text/60">{hint}</p> : null}
    </div>
  )
}
