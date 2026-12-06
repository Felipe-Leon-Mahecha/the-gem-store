import { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useProduct } from '../features/products/hooks/useProduct'
import { useProducts } from '../features/products/hooks/useProducts'
import { useCart } from '../features/cart/hooks/useCart'
import { ProductRail } from '../features/products/components/ProductRail'
import { useToast } from '../shared/hooks/useToast'
import { useIsDesktop } from '../shared/hooks/useMediaQuery'
import { Button } from '../shared/components/Button'
import { LinkButton } from '../shared/components/LinkButton'
import { EmptyState } from '../shared/components/EmptyState'
import { ErrorMessage } from '../shared/components/ErrorMessage'
import { Icon } from '../shared/components/Icon'
import { PriceTag } from '../shared/components/PriceTag'
import { ProductImage } from '../shared/components/ProductImage'
import { RarityBadge } from '../shared/components/RarityBadge'
import { Skeleton } from '../shared/components/Skeleton'
import { CATEGORY_LABELS } from '../shared/utils/product'
import { formatDate } from '../shared/utils/date'

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>()
  const { product, loading, error, reload } = useProduct(id)
  const { products } = useProducts()
  const { addItem } = useCart()
  const { showToast } = useToast()
  const isDesktop = useIsDesktop()

  const related = useMemo(() => {
    if (!product) return []
    return products
      .filter(
        (item) =>
          item.visible && item.id !== product.id && item.category === product.category,
      )
      .slice(0, 4)
  }, [products, product])

  if (loading) {
    return (
      <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr]">
        <Skeleton className="aspect-[16/11] w-full rounded-panel" />
        <div className="space-y-3">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-9 w-3/4" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <Skeleton className="h-12 w-48" />
        </div>
      </div>
    )
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={reload} />
  }

  if (!product) {
    return (
      <EmptyState
        icon={<Icon name="search" className="h-10 w-10" />}
        title="Producto no encontrado"
        description="Puede que ya no esté disponible en la tienda."
        action={
          <LinkButton to="/" variant="primary">
            Volver a la tienda
          </LinkButton>
        }
      />
    )
  }

  const soldOut = product.stock <= 0

  return (
    <div className="space-y-10">
      <Link
        to="/"
        className="focus-ring inline-flex items-center gap-1 text-sm font-bold text-content-muted hover:text-accent-cyan"
      >
        ← Volver a la tienda
      </Link>

      <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr] lg:items-start">
        <ProductImage
          imageUrl={product.imageUrl}
          name={product.name}
          category={product.category}
          rarity={product.rarity}
          priority
          className="aspect-[16/11] w-full rounded-panel border border-line"
        />

        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <RarityBadge rarity={product.rarity} />
            <span className="text-sm font-bold text-content-muted">
              {CATEGORY_LABELS[product.category]}
            </span>
            {product.exclusive ? (
              <span className="rounded-pill bg-accent-pink px-2.5 py-1 font-display text-[10px] font-extrabold uppercase tracking-wider text-[#1a0612]">
                Edición limitada
              </span>
            ) : null}
          </div>

          <h1 className="text-3xl font-extrabold leading-tight">{product.name}</h1>
          <p className="text-content-muted">{product.description}</p>

          <div className="rounded-card border border-line bg-surface p-4">
            <PriceTag
              size="lg"
              price={product.price}
              discountPercent={product.discountPercent}
            />
            <p className="mt-2 text-sm font-bold">
              {soldOut ? (
                <span className="text-accent-red">Agotado por ahora</span>
              ) : product.stock <= 5 ? (
                <span className="text-accent-gold">Últimas {product.stock} unidades</span>
              ) : (
                <span className="text-accent-lime">Disponible · {product.stock} en stock</span>
              )}
            </p>

            <div className="mt-4 flex flex-col gap-2 sm:flex-row">
              <Button
                variant="primary"
                size="lg"
                disabled={soldOut}
                onClick={() => {
                  addItem(product)
                  showToast(`${product.name} agregado al carrito`)
                }}
              >
                {soldOut ? 'Agotado' : 'Agregar al carrito'}
              </Button>
              <Link
                to="/cart"
                className="focus-ring inline-flex min-h-12 items-center justify-center rounded-xl border border-line bg-surface-2 px-5 font-bold hover:border-accent-cyan"
              >
                Ir al carrito
              </Link>
            </div>
          </div>

          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 rounded-card border border-line bg-surface p-4 text-sm">
            <dt className="text-content-muted">Categoría</dt>
            <dd className="font-bold">{CATEGORY_LABELS[product.category]}</dd>
            <dt className="text-content-muted">Rareza</dt>
            <dd className="font-bold">{product.rarity}</dd>
            <dt className="text-content-muted">Stock</dt>
            <dd className="font-bold">{product.stock}</dd>
            {product.startsAt ? (
              <>
                <dt className="text-content-muted">Disponible desde</dt>
                <dd className="font-bold">{formatDate(product.startsAt)}</dd>
              </>
            ) : null}
            {product.expiresAt ? (
              <>
                <dt className="text-content-muted">Disponible hasta</dt>
                <dd className="font-bold">{formatDate(product.expiresAt)}</dd>
              </>
            ) : null}
          </dl>

          <p className="text-xs text-content-muted">
            Pago simulado con dinero real ficticio. No se cobra nada.
          </p>
        </div>
      </div>

      {related.length > 0 ? (
        <ProductRail
          title="Del mismo tipo"
          products={related}
          onAdd={(item) => {
            addItem(item)
            showToast(`${item.name} agregado al carrito`)
          }}
          variant={isDesktop ? 'poster' : 'rail'}
          showArrows={isDesktop}
        />
      ) : null}
    </div>
  )
}
