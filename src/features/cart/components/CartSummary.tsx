import { useNavigate } from 'react-router-dom'
import { calcCrystals } from '../../orders/utils/crystals'
import { formatPrice } from '../../../shared/utils/currency'
import { Button } from '../../../shared/components/Button'
import { useCart } from '../hooks/useCart'

export interface CartSummaryProps {
  onCheckout?: () => void
}

export function CartSummary({ onCheckout }: CartSummaryProps) {
  const { itemCount, subtotal, total } = useCart()
  const navigate = useNavigate()
  const crystals = calcCrystals(total)

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm text-content-muted">
        <span>Subtotal ({itemCount} {itemCount === 1 ? 'artículo' : 'artículos'})</span>
        <span>{formatPrice(subtotal)}</span>
      </div>
      <div className="flex items-center justify-between border-t border-line pt-2">
        <span className="font-bold text-content">Total</span>
        <span className="font-display text-2xl font-extrabold text-accent-lime">
          {formatPrice(total)}
        </span>
      </div>
      <p className="text-xs text-content-muted">
        Ganarás <span className="font-bold text-accent-gold">{crystals} cristales</span> con esta compra.
      </p>
      <Button
        variant="primary"
        fullWidth
        size="lg"
        disabled={itemCount === 0}
        onClick={() => {
          onCheckout?.()
          navigate('/checkout')
        }}
      >
        Proceder con el pago
      </Button>
      <p className="text-center text-xs text-content-muted">
        Pago simulado · no se cobra nada
      </p>
    </div>
  )
}
