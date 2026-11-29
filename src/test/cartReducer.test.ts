import { describe, expect, it } from 'vitest'
import { cartReducer } from '../features/cart/context/cartReducer'
import { makeCartItem, makeProduct } from './fixtures'

describe('cartReducer', () => {
  it('ADD_ITEM agrega un producto con cantidad 1', () => {
    const next = cartReducer([], { type: 'ADD_ITEM', payload: makeProduct() })

    expect(next).toHaveLength(1)
    expect(next[0]).toMatchObject({ id: 'product-test', quantity: 1 })
  })

  it('ADD_ITEM del mismo producto sube la cantidad sin duplicar', () => {
    const state = [makeCartItem({ quantity: 2 })]

    const next = cartReducer(state, { type: 'ADD_ITEM', payload: makeProduct() })

    expect(next).toHaveLength(1)
    expect(next[0].quantity).toBe(3)
  })

  it('ADD_ITEM no muta el estado original', () => {
    const state = [makeCartItem({ quantity: 1 })]
    const snapshot = structuredClone(state)

    const next = cartReducer(state, { type: 'ADD_ITEM', payload: makeProduct() })

    expect(state).toEqual(snapshot)
    expect(next).not.toBe(state)
    expect(next[0]).not.toBe(state[0])
  })

  it('REMOVE_ITEM elimina el producto indicado', () => {
    const state = [
      makeCartItem({ id: 'a', quantity: 1 }),
      makeCartItem({ id: 'b', quantity: 1 }),
    ]

    const next = cartReducer(state, { type: 'REMOVE_ITEM', payload: 'a' })

    expect(next.map((item) => item.id)).toEqual(['b'])
  })

  it('REMOVE_ITEM de un inexistente no rompe ni muta', () => {
    const state = [makeCartItem({ id: 'a' })]
    const next = cartReducer(state, { type: 'REMOVE_ITEM', payload: 'zzz' })

    expect(next).toEqual(state)
    expect(next).not.toBe(state)
  })

  it('UPDATE_QTY cambia la cantidad', () => {
    const state = [makeCartItem({ id: 'a', quantity: 1 })]

    const next = cartReducer(state, {
      type: 'UPDATE_QTY',
      payload: { id: 'a', quantity: 4 },
    })

    expect(next[0].quantity).toBe(4)
  })

  it('UPDATE_QTY con cantidad menor a 1 elimina el producto', () => {
    const state = [makeCartItem({ id: 'a', quantity: 2 })]

    const next = cartReducer(state, {
      type: 'UPDATE_QTY',
      payload: { id: 'a', quantity: 0 },
    })

    expect(next).toEqual([])
  })

  it('CLEAR_CART vacía el carrito', () => {
    const state = [makeCartItem({ id: 'a' }), makeCartItem({ id: 'b' })]

    expect(cartReducer(state, { type: 'CLEAR_CART' })).toEqual([])
  })

  it('CLEAR_CART sobre un carrito vacío devuelve un arreglo vacío', () => {
    expect(cartReducer([], { type: 'CLEAR_CART' })).toEqual([])
  })
})
