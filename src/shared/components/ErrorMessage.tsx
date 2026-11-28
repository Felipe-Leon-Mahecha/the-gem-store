import { Button } from './Button'
import { cn } from '../utils/cn'

export interface ErrorMessageProps {
  title?: string
  message?: string
  onRetry?: () => void
  retryLabel?: string
  className?: string
}

export function ErrorMessage({
  title = 'No pudimos cargar la tienda',
  message = 'Revisa tu conexión e inténtalo otra vez. Si sigue igual, vuelve en unos minutos.',
  onRetry,
  retryLabel = 'Reintentar',
  className,
}: ErrorMessageProps) {
  return (
    <div
      role="alert"
      className={cn(
        'rounded-card border border-accent-red/60 bg-gradient-to-br from-[#2a1016] to-surface px-6 py-8',
        className,
      )}
    >
      <h2 className="text-lg font-extrabold text-accent-red">{title}</h2>
      <p className="mt-2 text-sm text-content-muted">{message}</p>
      {onRetry ? (
        <Button variant="primary" className="mt-4" onClick={onRetry}>
          {retryLabel}
        </Button>
      ) : null}
    </div>
  )
}
