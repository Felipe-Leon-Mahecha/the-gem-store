import type { CartItem } from '../../../types/domain'
import { formatPrice } from '../../../shared/utils/currency'
import { getFinalPrice } from '../../../shared/utils/product'
import { ProductImage } from '../../../shared/components/ProductImage'
import { QuantityStepper } from '../../../shared/components/QuantityStepper'
import { RarityBadge } from '../../../shared/components/RarityBadge'
import { useCart } from '../hooks/useCart'

export interface CartLineItemProps {
  item: CartItem
}

export function CartLineItem({ item }: CartLineItemProps) {
  const { updateQuantity, removeItem } = useCart()
  const unitPrice = getFinalPrice(item)

  return (
    <div className="grid grid-cols-[64px_1fr] gap-3 border-b border-line py-3 last:border-b-0">
      <ProductImage
        imageUrl={item.imageUrl}
        thumbnailUrl={item.thumbnailUrl}
        name={item.name}
        category={item.category}
        rarity={item.rarity}
        imgClassName="object-contain"
        className="h-16 w-16 rounded-xl"
      />
      <div className="min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <RarityBadge rarity={item.rarity} />
            <p className="truncate font-bold text-content">{item.name}</p>
            <p className="text-sm text-content-muted">
              {formatPrice(unitPrice)} c/u
            </p>
          </div>
          <p className="whitespace-nowrap font-display font-bold text-accent-lime">
            {formatPrice(unitPrice * item.quantity)}
          </p>
        </div>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
          <QuantityStepper
            value={item.quantity}
            max={item.stock > 0 ? item.stock : undefined}
            onChange={(quantity) => updateQuantity(item.id, quantity)}
            label={`Cantidad de ${item.name}`}
          />
          <button
            type="button"
            onClick={() => removeItem(item.id)}
            className="focus-ring rounded-lg px-2 py-2 text-sm font-bold text-accent-red hover:bg-accent-red/10"
            aria-label={`Quitar ${item.name} del carrito`}
          >
            Quitar
          </button>
        </div>
      </div>
    </div>
  )
}
