import { Link } from 'react-router-dom'
import type { Product, Rarity } from '../../types/domain'
import { cn } from '../utils/cn'
import { CATEGORY_LABELS } from '../utils/product'
import { Button } from './Button'
import { PriceTag } from './PriceTag'
import { ProductImage } from './ProductImage'
import { RarityBadge } from './RarityBadge'

const RARITY_BORDER: Record<Rarity, string> = {
  BASICO: 'border-rarity-basico/40 border-b-rarity-basico',
  ESPECIAL: 'border-rarity-especial/40 border-b-rarity-especial',
  EPICA: 'border-rarity-epica/40 border-b-rarity-epica',
  DEMON: 'border-rarity-demon/40 border-b-rarity-demon',
  VIP: 'border-rarity-vip/40 border-b-rarity-vip',
  LEGENDARIO: 'border-rarity-legendario/40 border-b-rarity-legendario',
  EXCLUSIVO: 'border-rarity-exclusivo/40 border-b-rarity-exclusivo',
}

export type ProductCardVariant = 'poster' | 'rail' | 'list'

export interface ProductCardProps {
  product: Product
  variant?: ProductCardVariant
  onAdd: (product: Product) => void
  className?: string
}

export function ProductCard({
  product,
  variant = 'poster',
  onAdd,
  className,
}: ProductCardProps) {
  const soldOut = product.stock <= 0
  const discount = product.discountPercent ?? 0

  const addButton = (
    <Button
      size="sm"
      variant="primary"
      disabled={soldOut}
      onClick={() => onAdd(product)}
      aria-label={`Agregar ${product.name} al carrito`}
    >
      {soldOut ? 'Agotado' : 'Agregar'}
    </Button>
  )

  const discountBadge =
    discount > 0 ? (
      <span className="absolute left-3 top-3 z-10 rounded-pill bg-accent-lime px-2.5 py-1 font-display text-xs font-extrabold text-[#0a1400]">
        -{discount}%
      </span>
    ) : null

  if (variant === 'poster') {
    return (
      <article
        className={cn(
          'group relative overflow-hidden rounded-card border border-b-[5px] bg-surface text-content transition hover:-translate-y-0.5',
          RARITY_BORDER[product.rarity],
          className,
        )}
      >
        <Link
          to={`/product/${product.id}`}
          aria-label={`Ver detalle de ${product.name}`}
          className="focus-ring block"
        >
          <ProductImage
            imageUrl={product.imageUrl}
            thumbnailUrl={product.thumbnailUrl}
            name={product.name}
            category={product.category}
            rarity={product.rarity}
            className="aspect-[4/5] w-full"
          />
        </Link>
        {discountBadge}
        {product.exclusive ? (
          <span className="absolute right-3 top-3 z-10 rounded-pill bg-accent-pink px-2.5 py-1 font-display text-[10px] font-extrabold uppercase tracking-wider text-[#1a0612]">
            Exclusivo
          </span>
        ) : null}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-base via-base/85 to-transparent px-4 pb-4 pt-16">
          <RarityBadge rarity={product.rarity} />
          <h3 className="mt-1.5 line-clamp-2 text-lg font-bold leading-tight text-content">
            {product.name}
          </h3>
          <p className="mt-0.5 text-xs text-content-muted">
            {CATEGORY_LABELS[product.category]}
            {product.stock > 0 && product.stock <= 5 ? ` · quedan ${product.stock}` : ''}
          </p>
          <div className="pointer-events-auto mt-2 flex items-end justify-between gap-2">
            <PriceTag
              price={product.price}
              discountPercent={product.discountPercent}
              className="rounded-md bg-base/70 px-1.5 py-0.5"
            />
            {addButton}
          </div>
        </div>
      </article>
    )
  }

  if (variant === 'list') {
    return (
      <article
        className={cn(
          'grid grid-cols-[104px_1fr] overflow-hidden rounded-card border border-b-[4px] bg-surface text-content',
          RARITY_BORDER[product.rarity],
          className,
        )}
      >
        <Link
          to={`/product/${product.id}`}
          aria-label={`Ver detalle de ${product.name}`}
          className="focus-ring relative block"
        >
          <ProductImage
            imageUrl={product.imageUrl}
            thumbnailUrl={product.thumbnailUrl}
            name={product.name}
            category={product.category}
            rarity={product.rarity}
            className="h-full min-h-[104px] w-full"
          />
          {discountBadge}
        </Link>
        <div className="flex min-w-0 flex-col gap-1 p-3">
          <div className="flex items-center gap-2">
            <RarityBadge rarity={product.rarity} />
            <span className="text-xs text-content-muted">{CATEGORY_LABELS[product.category]}</span>
          </div>
          <h3 className="truncate font-bold text-content">{product.name}</h3>
          <div className="mt-auto flex items-center justify-between gap-2">
            <PriceTag
              size="sm"
              price={product.price}
              discountPercent={product.discountPercent}
              className="rounded-md bg-base/70 px-1.5 py-0.5"
            />
            {addButton}
          </div>
        </div>
      </article>
    )
  }

  return (
    <article
      className={cn(
        'w-[78%] shrink-0 snap-start overflow-hidden rounded-card border border-b-[4px] bg-surface text-content',
        RARITY_BORDER[product.rarity],
        className,
      )}
    >
      <Link
        to={`/product/${product.id}`}
        aria-label={`Ver detalle de ${product.name}`}
        className="focus-ring relative block"
      >
        <ProductImage
          imageUrl={product.imageUrl}
          thumbnailUrl={product.thumbnailUrl}
          name={product.name}
          category={product.category}
          rarity={product.rarity}
          className="aspect-video w-full"
        />
        {discountBadge}
      </Link>
      <div className="space-y-1 p-3">
        <div className="flex items-center justify-between gap-2">
          <RarityBadge rarity={product.rarity} />
          <span className="text-xs text-content-muted">{CATEGORY_LABELS[product.category]}</span>
        </div>
        <h3 className="truncate font-bold text-content">{product.name}</h3>
        <div className="flex items-center justify-between gap-2">
          <PriceTag
            size="sm"
            price={product.price}
            discountPercent={product.discountPercent}
            className="rounded-md bg-base/70 px-1.5 py-0.5"
          />
          {addButton}
        </div>
      </div>
    </article>
  )
}
