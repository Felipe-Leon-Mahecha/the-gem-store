import { useRef } from 'react'
import type { Product } from '../../../types/domain'
import { ProductCard, type ProductCardVariant } from '../../../shared/components/ProductCard'
import { cn } from '../../../shared/utils/cn'

export interface ProductRailProps {
  title: string
  products: Product[]
  onAdd: (product: Product) => void
  variant?: ProductCardVariant
  showArrows?: boolean
  className?: string
}

export function ProductRail({
  title,
  products,
  onAdd,
  variant = 'poster',
  showArrows = false,
  className,
}: ProductRailProps) {
  const trackRef = useRef<HTMLDivElement>(null)

  const scrollBy = (direction: 1 | -1) => {
    const track = trackRef.current
    if (!track) return
    track.scrollBy({ left: track.clientWidth * 0.9 * direction, behavior: 'smooth' })
  }

  if (products.length === 0) return null

  return (
    <section className={cn('space-y-3', className)} aria-label={title}>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-lg font-extrabold text-content">{title}</h2>
          <p className="text-sm text-content-muted">
            {products.length} {products.length === 1 ? 'artículo' : 'artículos'}
          </p>
        </div>
        {showArrows ? (
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => scrollBy(-1)}
              aria-label={`Desplazar ${title} a la izquierda`}
              className="focus-ring grid h-10 w-10 place-items-center rounded-full border border-line bg-surface text-xl hover:border-accent-cyan"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={() => scrollBy(1)}
              aria-label={`Desplazar ${title} a la derecha`}
              className="focus-ring grid h-10 w-10 place-items-center rounded-full border border-line bg-surface text-xl hover:border-accent-cyan"
            >
              ›
            </button>
          </div>
        ) : null}
      </div>

      <div
        ref={trackRef}
        className={cn(
          'no-scrollbar snap-rail flex overflow-x-auto pb-2',
          variant === 'rail' ? 'gap-3' : 'gap-5',
        )}
      >
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            variant={variant}
            onAdd={onAdd}
            className={variant === 'rail' ? undefined : 'w-[calc((100%-3.75rem)/4)] shrink-0'}
          />
        ))}
      </div>
    </section>
  )
}
