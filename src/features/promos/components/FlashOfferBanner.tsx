import type { FlashOffer, Product } from '../../../types/domain'
import { useCountdown } from '../../../shared/hooks/useCountdown'
import { Button } from '../../../shared/components/Button'
import { PriceTag } from '../../../shared/components/PriceTag'
import { ProductImage } from '../../../shared/components/ProductImage'
import { Icon } from '../../../shared/components/Icon'

export interface FlashOfferBannerProps {
  offer: FlashOffer
  product: Product
  onAdd: (product: Product) => void
}

export function FlashOfferBanner({ offer, product, onAdd }: FlashOfferBannerProps) {
  const { label, expired } = useCountdown(offer.endsAt)

  return (
    <section
      aria-label="Oferta relámpago"
      className="relative overflow-hidden rounded-card border border-accent-red/40 bg-gradient-to-r from-[#3a0f18] via-surface to-[#2a2210] p-4"
    >
      <div className="grid gap-3 sm:grid-cols-[88px_minmax(0,1fr)_auto] sm:items-center">
        <ProductImage
          imageUrl={product.imageUrl}
          thumbnailUrl={product.thumbnailUrl}
          name={product.name}
          category={product.category}
          rarity={product.rarity}
          imgClassName="object-contain"
          className="h-20 w-20 rounded-xl sm:h-[88px] sm:w-[88px]"
        />

        <div className="min-w-0">
          <p className="flex items-center gap-1.5 font-display text-[10px] font-extrabold uppercase tracking-[0.18em] text-accent-red">
            <Icon name="bolt" className="h-3.5 w-3.5" />
            Oferta relámpago
          </p>
          <h2 className="mt-0.5 truncate text-lg font-extrabold text-content">
            {product.name}
          </h2>
          <p className="text-sm text-content-muted">
            <b className="text-accent-red">-{offer.discountPercent}%</b> solo por hoy.
          </p>
          <p className="mt-1 flex items-center gap-2 text-xs text-content-muted">
            <span>Termina en</span>
            <span
              role="timer"
              aria-label={`Tiempo restante de la oferta: ${label}`}
              className="rounded-md border border-accent-red/40 bg-base/60 px-2 py-0.5 font-mono text-sm font-bold tabular-nums text-accent-gold"
            >
              {label}
            </span>
          </p>
        </div>

        <div className="flex items-center justify-between gap-3 sm:flex-col sm:items-end">
          <PriceTag
            price={product.price}
            discountPercent={offer.discountPercent}
            size="md"
          />
          <Button
            variant="primary"
            size="sm"
            disabled={expired}
            onClick={() => onAdd({ ...product, discountPercent: offer.discountPercent })}
          >
            {expired ? 'Oferta finalizada' : 'Agregar oferta'}
          </Button>
        </div>
      </div>
    </section>
  )
}
