import { Link } from 'react-router-dom'
import { cn } from '../shared/utils/cn'

export interface BrandLogoProps {
  className?: string
  compact?: boolean
}

export function BrandLogo({ className, compact = false }: BrandLogoProps) {
  return (
    <Link
      to="/"
      aria-label="THE GEM Shop, ir a la tienda"
      className={cn('focus-ring flex items-center gap-2.5 rounded-pill', className)}
    >
      <img
        src="/images/icon.png"
        alt=""
        className="h-9 w-9 rounded-full shadow-glow-cyan"
      />
      <span className="text-left font-display text-sm font-extrabold leading-none tracking-wider">
        THE GEM
        {compact ? null : (
          <small className="mt-1 block font-sans text-[10px] font-bold uppercase tracking-[0.32em] text-accent-lime">
            Shop
          </small>
        )}
      </span>
    </Link>
  )
}
