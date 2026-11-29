import { describe, expect, it } from 'vitest'
import {
  formatCardNumber,
  formatExpiry,
  hasErrors,
  isValidCardNumber,
  isValidCvc,
  isValidEmail,
  isValidExpiry,
  validateCheckout,
  validateLogin,
  validateRegister,
} from '../shared/utils/validators'

describe('validadores de autenticación', () => {
  it('isValidEmail acepta emails válidos y rechaza inválidos', () => {
    expect(isValidEmail('jugador@thegem.demo')).toBe(true)
    expect(isValidEmail('sin-arroba.demo')).toBe(false)
    expect(isValidEmail('a@b')).toBe(false)
  })

  it('validateLogin marca email y contraseña obligatorios', () => {
    const errors = validateLogin({ email: '', password: '' })

    expect(errors.email).toBe('El email es obligatorio.')
    expect(errors.password).toBe('La contraseña es obligatoria.')
  })

  it('validateLogin acepta credenciales con formato correcto', () => {
    expect(
      validateLogin({ email: 'jugador@thegem.demo', password: 'gem123' }),
    ).toEqual({})
  })

  it('validateRegister valida nombre, email, contraseña y confirmación', () => {
    const errors = validateRegister({
      displayName: 'A',
      email: 'mal-email',
      password: '123',
      confirmPassword: '456',
    })

    expect(errors.displayName).toBeDefined()
    expect(errors.email).toBeDefined()
    expect(errors.password).toBeDefined()
    expect(errors.confirmPassword).toBe('Las contraseñas no coinciden.')
  })

  it('validateRegister acepta un registro válido', () => {
    expect(
      validateRegister({
        displayName: 'Nova',
        email: 'nova@thegem.demo',
        password: 'gem123',
        confirmPassword: 'gem123',
      }),
    ).toEqual({})
  })
})

describe('validadores de tarjeta ficticia', () => {
  it('valida el algoritmo de Luhn con 16 dígitos', () => {
    expect(isValidCardNumber('4242 4242 4242 4242')).toBe(true)
    expect(isValidCardNumber('4242 4242 4242 4241')).toBe(false)
    expect(isValidCardNumber('4242')).toBe(false)
  })

  it('formatea el número en grupos de cuatro', () => {
    expect(formatCardNumber('4242424242424242')).toBe('4242 4242 4242 4242')
    expect(formatCardNumber('4242-4242')).toBe('4242 4242')
  })

  it('formatea el vencimiento como MM/AA', () => {
    expect(formatExpiry('1230')).toBe('12/30')
    expect(formatExpiry('1')).toBe('1')
  })

  it('acepta vencimientos futuros y rechaza inválidos o pasados', () => {
    expect(isValidExpiry('12/30')).toBe(true)
    expect(isValidExpiry('13/30')).toBe(false)
    expect(isValidExpiry('01/20')).toBe(false)
  })

  it('valida el CVC de 3 o 4 dígitos', () => {
    expect(isValidCvc('123')).toBe(true)
    expect(isValidCvc('1234')).toBe(true)
    expect(isValidCvc('12')).toBe(false)
    expect(isValidCvc('abc')).toBe(false)
  })
})

describe('validateCheckout', () => {
  const validValues = {
    name: 'Felipe León',
    email: 'jugador@thegem.demo',
    cardNumber: '4242 4242 4242 4242',
    expiry: '12/30',
    cvc: '123',
  }

  it('no devuelve errores con datos válidos', () => {
    expect(validateCheckout(validValues)).toEqual({})
    expect(hasErrors(validateCheckout(validValues))).toBe(false)
  })

  it('marca cada campo inválido con su mensaje', () => {
    const errors = validateCheckout({
      name: 'F',
      email: 'nope',
      cardNumber: '1234',
      expiry: '99/99',
      cvc: '1',
    })

    expect(errors.name).toBeDefined()
    expect(errors.email).toBeDefined()
    expect(errors.cardNumber).toBeDefined()
    expect(errors.expiry).toBeDefined()
    expect(errors.cvc).toBeDefined()
    expect(hasErrors(errors)).toBe(true)
  })
})
