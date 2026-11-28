import { useState } from 'react'
import type { ProductCategory, Rarity } from '../../types/domain'
import { cn } from '../utils/cn'
import { CATEGORY_EMOJI } from '../utils/product'

const FALLBACK_BG: Record<Rarity, string> = {
  BASICO: 'from-rarity-basico/25 via-surface-2 to-base',
  ESPECIAL: 'from-rarity-especial/25 via-surface-2 to-base',
  EPICA: 'from-rarity-epica/25 via-surface-2 to-base',
  DEMON: 'from-rarity-demon/25 via-surface-2 to-base',
  VIP: 'from-rarity-vip/25 via-surface-2 to-base',
  LEGENDARIO: 'from-rarity-legendario/25 via-surface-2 to-base',
  EXCLUSIVO: 'from-rarity-exclusivo/25 via-surface-2 to-base',
}

export interface ProductImageProps {
  imageUrl?: string
  name: string
  category: ProductCategory
  rarity: Rarity
  className?: string
  imgClassName?: string
}

export function ProductImage({
  imageUrl,
  name,
  category,
  rarity,
  className,
  imgClassName,
}: ProductImageProps) {
  const [failedUrl, setFailedUrl] = useState<string | null>(null)
  const showImage = Boolean(imageUrl) && failedUrl !== imageUrl

  return (
    <div
      className={cn(
        'relative flex items-center justify-center overflow-hidden bg-gradient-to-br',
        FALLBACK_BG[rarity],
        className,
      )}
    >
      {showImage ? (
        <img
          src={imageUrl}
          alt={name}
          loading="lazy"
          onError={() => setFailedUrl(imageUrl ?? null)}
          className={cn('h-full w-full object-cover', imgClassName)}
        />
      ) : (
        <span aria-hidden="true" className="text-5xl drop-shadow-[0_0_12px_rgba(83,227,237,0.4)]">
          {CATEGORY_EMOJI[category]}
        </span>
      )}
    </div>
  )
}
