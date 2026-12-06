import type { Combo, Product } from '../../../types/domain'
import { Button } from '../../../shared/components/Button'
import { PriceTag } from '../../../shared/components/PriceTag'
import { ProductImage } from '../../../shared/components/ProductImage'
import { Icon } from '../../../shared/components/Icon'
import { formatPrice } from '../../../shared/utils/currency'
import {
  comboDiscountPercent,
  comboRegularPrice,
  resolveComboProducts,
} from '../utils/combo'

export interface ComboCardProps {
  combo: Combo
  products: Product[]
  onAdd: (combo: Combo) => void
  className?: string
}

export function ComboCard({ combo, products, onAdd, className }: ComboCardProps) {
  const included = resolveComboProducts(combo, products)
  const regular = comboRegularPrice(combo, products)
  const discount = comboDiscountPercent(combo, products)
  const savings = Math.round((regular - combo.price) * 100) / 100

  return (
    <article
      className={`flex w-[290px] shrink-0 flex-col rounded-card border border-accent-purple/40 bg-gradient-to-br from-[#251238] to-surface p-3 ${className ?? ''}`}
    >
      <div className="flex items-center gap-2">
        <div className="flex -space-x-3" aria-hidden="true">
          {included.slice(0, 3).map((product) => (
            <ProductImage
              key={product.id}
              imageUrl={product.imageUrl}
              thumbnailUrl={product.thumbnailUrl}
              name={product.name}
              category={product.category}
              rarity={product.rarity}
              imgClassName="object-contain"
              className="h-14 w-14 rounded-lg border-2 border-surface"
            />
          ))}
        </div>
        {discount > 0 ? (
          <span className="ml-auto rounded-pill bg-accent-purple px-2 py-0.5 font-display text-[10px] font-extrabold uppercase tracking-wider text-[#15062a]">
            -{discount}%
          </span>
        ) : null}
      </div>

      <h3 className="mt-2 font-display text-lg font-extrabold text-content">
        {combo.name}
      </h3>
      <p className="line-clamp-2 text-xs text-content-muted">{combo.description}</p>
      <p className="mt-1 text-xs text-content-muted">
        Incluye {included.length} {included.length === 1 ? 'artículo' : 'artículos'}:
      </p>
      <ul className="mt-0.5 space-y-0.5 text-xs text-content">
        {included.slice(0, 3).map((product) => (
          <li key={product.id} className="flex items-center gap-1.5">
            <Icon name="sparkle" className="h-3 w-3 text-accent-purple" />
            <span className="truncate">{product.name}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto flex items-end justify-between gap-2 pt-3">
        <div>
          <PriceTag price={combo.price} size="sm" />
          {savings > 0 ? (
            <p className="text-[11px] text-content-muted">
              Ahorras {formatPrice(savings)} vs. {formatPrice(regular)}
            </p>
          ) : null}
        </div>
        <Button size="sm" variant="primary" onClick={() => onAdd(combo)}>
          Agregar combo
        </Button>
      </div>
    </article>
  )
}
