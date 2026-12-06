import { useState } from 'react'
import type { ProductCategory, Rarity } from '../../types/domain'
import { getCategoryMeta } from '../../features/products/categories'
import { cn } from '../utils/cn'
import { CATEGORY_ICON } from '../utils/product'
import { Icon } from './Icon'

const FALLBACK_BG: Record<Rarity, string> = {
  BASICO: 'from-rarity-basico/25 via-surface-2 to-base',
  ESPECIAL: 'from-rarity-especial/25 via-surface-2 to-base',
  EPICA: 'from-rarity-epica/25 via-surface-2 to-base',
  DEMON: 'from-rarity-demon/25 via-surface-2 to-base',
  VIP: 'from-rarity-vip/25 via-surface-2 to-base',
  LEGENDARIO: 'from-rarity-legendario/25 via-surface-2 to-base',
  EXCLUSIVO: 'from-rarity-exclusivo/25 via-surface-2 to-base',
}

const ASPECT_BY_CATEGORY: Record<ProductCategory, string> = {
  banner: 'aspect-video',
  pass: 'aspect-video',
}

export interface ProductImageProps {
  imageUrl?: string
  /** Versión 640 px para tarjetas. Si falta, se usa imageUrl. */
  thumbnailUrl?: string
  name: string
  category: ProductCategory
  rarity: Rarity
  className?: string
  imgClassName?: string
  /** true en el destacado/detalle para cargar de inmediato. */
  priority?: boolean
  sizes?: string
}

export function ProductImage({
  imageUrl,
  thumbnailUrl,
  name,
  category,
  rarity,
  className,
  imgClassName,
  priority = false,
  sizes = '(min-width: 1024px) 320px, 45vw',
}: ProductImageProps) {
  const meta = getCategoryMeta(category)
  const [loadState, setLoadState] = useState<{
    url: string | null
    status: 'loading' | 'loaded' | 'failed'
  }>({ url: null, status: 'loading' })

  const isCurrent = Boolean(imageUrl) && loadState.url === imageUrl
  const loaded = isCurrent && loadState.status === 'loaded'
  const failed = isCurrent && loadState.status === 'failed'
  const showImage = Boolean(imageUrl) && !failed
  const hasCustomAspect =
    className?.includes('aspect-') ||
    className?.includes(' h-') ||
    className?.startsWith('h-')
  const hasCustomFit = imgClassName?.includes('object-')

  const source = priority ? imageUrl : (thumbnailUrl ?? imageUrl)
  const srcSet =
    imageUrl && thumbnailUrl && thumbnailUrl !== imageUrl
      ? `${thumbnailUrl} 640w, ${imageUrl} 1280w`
      : undefined

  return (
    <div
      className={cn(
        'relative flex items-center justify-center overflow-hidden bg-gradient-to-br ring-1 ring-white/10',
        FALLBACK_BG[rarity],
        !hasCustomAspect && ASPECT_BY_CATEGORY[category],
        className,
      )}
    >
      {showImage ? (
        <>
          {!loaded ? (
            <span
              aria-hidden="true"
              className="absolute inset-0 animate-pulse bg-surface-3/80"
            />
          ) : null}
          <img
            src={source}
            srcSet={srcSet}
            sizes={srcSet ? sizes : undefined}
            alt={name}
            width={640}
            height={meta.imageAspect === 'square' ? 640 : 360}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            onLoad={() => setLoadState({ url: imageUrl ?? null, status: 'loaded' })}
            onError={() => setLoadState({ url: imageUrl ?? null, status: 'failed' })}
            className={cn(
              'relative h-full w-full transition-opacity duration-300',
              !hasCustomFit &&
                (meta.imageFit === 'contain' ? 'object-contain p-2' : 'object-cover'),
              loaded ? 'opacity-100' : 'opacity-0',
              imgClassName,
            )}
          />
        </>
      ) : (
        <Icon
          name={CATEGORY_ICON[category]}
          className="text-5xl text-accent-cyan/80 drop-shadow-[0_0_12px_rgba(83,227,237,0.4)]"
        />
      )}
    </div>
  )
}
