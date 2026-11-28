import { Link } from 'react-router-dom'
import { Button } from '../shared/components/Button'

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-3 px-4 text-center">
      <p className="font-display text-7xl font-extrabold text-accent-cyan">404</p>
      <h1 className="text-2xl font-extrabold">Esta página no existe</h1>
      <p className="max-w-md text-content-muted">
        El enlace puede estar roto o el producto ya no está disponible.
      </p>
      <Link to="/" className="mt-2">
        <Button variant="primary" size="lg">
          Volver a la tienda
        </Button>
      </Link>
    </div>
  )
}
