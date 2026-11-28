import { useNavigate } from 'react-router-dom'
import { EmptyState } from '../../../shared/components/EmptyState'
import { Button } from '../../../shared/components/Button'
import { Sheet } from '../../../shared/components/Sheet'
import { useCart } from '../hooks/useCart'
import { CartLineItem } from './CartLineItem'
import { CartSummary } from './CartSummary'

export interface CartDrawerProps {
  open: boolean
  onClose: () => void
}

export function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { items, itemCount } = useCart()
  const navigate = useNavigate()

  return (
    <Sheet
      open={open}
      onClose={onClose}
      title={`Carrito${itemCount ? ` (${itemCount})` : ''}`}
      side="right"
      footer={items.length > 0 ? <CartSummary onCheckout={onClose} /> : undefined}
    >
      {items.length === 0 ? (
        <EmptyState
          icon="🛒"
          title="Tu carrito está vacío"
          description="Agrega algo desde la tienda para empezar."
          action={
            <Button
              variant="secondary"
              onClick={() => {
                onClose()
                navigate('/')
              }}
            >
              Seguir explorando
            </Button>
          }
        />
      ) : (
        <div>
          {items.map((item) => (
            <CartLineItem key={item.id} item={item} />
          ))}
        </div>
      )}
    </Sheet>
  )
}
