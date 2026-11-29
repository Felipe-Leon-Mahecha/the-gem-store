import type { ReactNode } from 'react'
import { renderToString } from 'react-dom/server'
import { act, renderHook } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { CartProvider } from '../features/cart/context/CartContext'
import { useCart } from '../features/cart/hooks/useCart'
import { makeCartItem, makeProduct } from './fixtures'

function createWrapper(initialItems = [makeCartItem()]) {
  return function Wrapper({ children }: { children: ReactNode }) {
    return <CartProvider initialItems={initialItems}>{children}</CartProvider>
  }
}

describe('useCart', () => {
  it('expone el total derivado con descuentos aplicados', () => {
    const { result } = renderHook(() => useCart(), {
      wrapper: createWrapper([
        makeCartItem({ price: 10, discountPercent: 50, quantity: 2 }),
      ]),
    })

    expect(result.current.itemCount).toBe(2)
    expect(result.current.subtotal).toBe(10)
    expect(result.current.total).toBe(10)
  })

  it('agrega, actualiza y elimina ítems', () => {
    const { result } = renderHook(() => useCart(), { wrapper: createWrapper([]) })

    act(() => {
      result.current.addItem(makeProduct())
    })
    expect(result.current.items).toHaveLength(1)
    expect(result.current.items[0].quantity).toBe(1)

    act(() => {
      result.current.updateQuantity('product-test', 3)
    })
    expect(result.current.items[0].quantity).toBe(3)

    act(() => {
      result.current.updateQuantity('product-test', 0)
    })
    expect(result.current.items).toHaveLength(0)
  })

  it('elimina y limpia el carrito', () => {
    const { result } = renderHook(() => useCart(), {
      wrapper: createWrapper([
        makeCartItem({ id: 'a' }),
        makeCartItem({ id: 'b' }),
      ]),
    })

    act(() => {
      result.current.removeItem('a')
    })
    expect(result.current.items.map((item) => item.id)).toEqual(['b'])

    act(() => {
      result.current.clearCart()
    })
    expect(result.current.items).toEqual([])
    expect(result.current.total).toBe(0)
  })

  it('lanza un error claro fuera del provider', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => undefined)

    function Broken() {
      useCart()
      return null
    }

    expect(() => renderToString(<Broken />)).toThrow(
      'useCart debe usarse dentro de <CartProvider>.',
    )

    spy.mockRestore()
  })
})
