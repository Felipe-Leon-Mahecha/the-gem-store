import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { BrandLogo } from './BrandLogo'

export interface AuthShellProps {
  title: string
  subtitle: string
  children: ReactNode
  footer?: ReactNode
}

/** Shell de pantallas de autenticación (fuera de la tienda). */
export function AuthShell({ title, subtitle, children, footer }: AuthShellProps) {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(600px_400px_at_15%_0%,rgba(83,227,237,0.18),transparent_60%),radial-gradient(500px_400px_at_100%_100%,rgba(174,123,255,0.16),transparent_60%)]"
      />
      <div className="relative w-full max-w-md">
        <div className="mb-6 flex flex-col items-center gap-3 text-center">
          <BrandLogo />
          <div>
            <h1 className="text-2xl font-extrabold text-content">{title}</h1>
            <p className="mt-1 text-sm text-content-muted">{subtitle}</p>
          </div>
        </div>

        <div className="rounded-panel border border-line bg-surface/95 p-5 shadow-card backdrop-blur-xl sm:p-7">
          {children}
        </div>

        {footer ? <div className="mt-4 text-center text-sm text-content-muted">{footer}</div> : null}

        <p className="mt-6 text-center text-xs text-content-muted">
          <Link to="/" className="focus-ring rounded font-bold text-accent-cyan hover:underline">
            ← Volver a la tienda
          </Link>
        </p>
      </div>
    </div>
  )
}
