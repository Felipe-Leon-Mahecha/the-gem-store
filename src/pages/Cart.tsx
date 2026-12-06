import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../features/cart/hooks/useCart'
import { CartLineItem } from '../features/cart/components/CartLineItem'
import { CartSummary } from '../features/cart/components/CartSummary'
import { useIsDesktop } from '../shared/hooks/useMediaQuery'
import { Button } from '../shared/components/Button'
import { EmptyState } from '../shared/components/EmptyState'
import { Icon } from '../shared/components/Icon'

export default function Cart() {
  const { items, itemCount } = useCart()
  const isDesktop = useIsDesktop()
  const navigate = useNavigate()

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl py-6">
        <h1 className="mb-4 text-2xl font-extrabold">Tu carrito</h1>
        <EmptyState
          icon={<Icon name="cart" className="h-10 w-10" />}
          title="Tu carrito está vacío"
          description="Explora la tienda y agrega cosméticos para tu colección."
          action={
            <Button variant="primary" onClick={() => navigate('/')}>
              Ir a la tienda
            </Button>
          }
        />
      </div>
    )
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h1 className="text-2xl font-extrabold">Tu carrito</h1>
          <p className="text-sm text-content-muted">
            {itemCount} {itemCount === 1 ? 'artículo' : 'artículos'} listos para pagar
          </p>
        </div>
        <Link
          to="/"
          className="focus-ring rounded-lg text-sm font-bold text-accent-cyan hover:underline"
        >
          Seguir comprando
        </Link>
      </div>

      <div
        className={
          isDesktop
            ? 'grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px]'
            : 'space-y-4'
        }
      >
        <div className="rounded-card border border-line bg-surface px-4 py-2">
          {items.map((item) => (
            <CartLineItem key={item.id} item={item} />
          ))}
        </div>

        <div className={isDesktop ? 'sticky top-[92px]' : undefined}>
          <div className="rounded-card border border-line bg-surface p-4">
            <h2 className="mb-3 font-display text-sm font-extrabold uppercase tracking-widest text-content-muted">
              Resumen de compra
            </h2>
            <CartSummary />
          </div>
        </div>
      </div>
    </div>
  )
}
