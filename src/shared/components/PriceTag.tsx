import { cn } from '../utils/cn'
import { formatPrice } from '../utils/currency'
import { getFinalPrice } from '../utils/product'

export type PriceSize = 'sm' | 'md' | 'lg'

const SIZES: Record<PriceSize, string> = {
  sm: 'text-base',
  md: 'text-xl',
  lg: 'text-3xl',
}

export interface PriceTagProps {
  price: number
  discountPercent?: number
  size?: PriceSize
  className?: string
}

export function PriceTag({
  price,
  discountPercent,
  size = 'md',
  className,
}: PriceTagProps) {
  const hasDiscount = Boolean(discountPercent && discountPercent > 0)
  const finalPrice = getFinalPrice({ price, discountPercent })

  return (
    <span className={cn('inline-flex items-baseline gap-2', className)}>
      <span
        className={cn(
          'font-display font-extrabold text-accent-lime drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]',
          SIZES[size],
        )}
      >
        {formatPrice(finalPrice)}
      </span>
      {hasDiscount ? (
        <s className="text-sm font-semibold text-content-muted">{formatPrice(price)}</s>
      ) : null}
    </span>
  )
}
