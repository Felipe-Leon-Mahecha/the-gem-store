import { createContext, useMemo, useReducer, type ReactNode } from 'react'
import type { CartItem, Product } from '../../../types/domain'
import { getFinalPrice } from '../../../shared/utils/product'
import { cartReducer } from './cartReducer'

export interface CartContextValue {
  items: CartItem[]
  itemCount: number
  subtotal: number
  total: number
  addItem: (product: Product) => void
  removeItem: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
}

export const CartContext = createContext<CartContextValue | null>(null)

interface CartProviderProps {
  children: ReactNode
  initialItems?: CartItem[]
}

export function CartProvider({ children, initialItems = [] }: CartProviderProps) {
  const [items, dispatch] = useReducer(cartReducer, initialItems)

  const value = useMemo<CartContextValue>(() => {
    const subtotal = items.reduce(
      (sum, item) => sum + getFinalPrice(item) * item.quantity,
      0,
    )

    return {
      items,
      itemCount: items.reduce((sum, item) => sum + item.quantity, 0),
      subtotal,
      total: subtotal,
      addItem: (product) => dispatch({ type: 'ADD_ITEM', payload: product }),
      removeItem: (productId) =>
        dispatch({ type: 'REMOVE_ITEM', payload: productId }),
      updateQuantity: (productId, quantity) =>
        dispatch({ type: 'UPDATE_QTY', payload: { id: productId, quantity } }),
      clearCart: () => dispatch({ type: 'CLEAR_CART' }),
    }
  }, [items])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
