import type { CartAction, CartItem } from '../../../types/domain'

/**
 * Reducer puro del carrito. Nunca muta el estado recibido.
 */
export function cartReducer(state: CartItem[], action: CartAction): CartItem[] {
  switch (action.type) {
    case 'ADD_ITEM': {
      const exists = state.some((item) => item.id === action.payload.id)
      if (exists) {
        return state.map((item) =>
          item.id === action.payload.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        )
      }
      return [...state, { ...action.payload, quantity: 1 }]
    }

    case 'REMOVE_ITEM':
      return state.filter((item) => item.id !== action.payload)

    case 'UPDATE_QTY': {
      const { id, quantity } = action.payload
      if (quantity < 1) return state.filter((item) => item.id !== id)
      return state.map((item) => (item.id === id ? { ...item, quantity } : item))
    }

    case 'CLEAR_CART':
      return []

    default:
      return state
  }
}
