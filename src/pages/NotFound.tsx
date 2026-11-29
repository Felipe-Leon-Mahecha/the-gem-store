import { LinkButton } from '../shared/components/LinkButton'

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-3 px-4 text-center">
      <p className="font-display text-7xl font-extrabold text-accent-cyan">404</p>
      <h1 className="text-2xl font-extrabold">Esta página no existe</h1>
      <p className="max-w-md text-content-muted">
        El enlace puede estar roto o el producto ya no está disponible.
      </p>
      <LinkButton to="/" variant="primary" size="lg" className="mt-2">
        Volver a la tienda
      </LinkButton>
    </div>
  )
}
