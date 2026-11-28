import { Spinner } from './Spinner'

export interface PageLoaderProps {
  label?: string
}

export function PageLoader({ label = 'Cargando…' }: PageLoaderProps) {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-3">
      <Spinner size="lg" label={label} />
      <p className="text-sm text-content-muted">{label}</p>
    </div>
  )
}
