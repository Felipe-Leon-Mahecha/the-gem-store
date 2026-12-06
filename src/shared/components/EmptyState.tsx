import type { ReactNode } from 'react'
import { cn } from '../utils/cn'
import { Icon } from './Icon'

export interface EmptyStateProps {
  title: string
  description?: string
  icon?: ReactNode
  action?: ReactNode
  className?: string
}

export function EmptyState({
  title,
  description,
  icon = <Icon name="gem" className="h-10 w-10" />,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center gap-2 rounded-card border border-dashed border-line-2 bg-surface px-6 py-10 text-center',
        className,
      )}
    >
      <span className="text-4xl leading-none text-accent-cyan">{icon}</span>
      <p className="text-lg font-bold text-content">{title}</p>
      {description ? (
        <p className="max-w-md text-sm text-content-muted">{description}</p>
      ) : null}
      {action ? <div className="mt-3">{action}</div> : null}
    </div>
  )
}
