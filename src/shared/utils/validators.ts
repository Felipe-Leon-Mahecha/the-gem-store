export type FieldErrors<K extends string> = Partial<Record<K, string>>

export interface LoginValues {
  email: string
  password: string
}

export interface RegisterValues {
  displayName: string
  email: string
  password: string
  confirmPassword: string
}

export interface CheckoutValues {
  name: string
  email: string
  cardNumber: string
  expiry: string
  cvc: string
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function isValidEmail(value: string): boolean {
  return EMAIL_PATTERN.test(value.trim())
}

export function onlyDigits(value: string): string {
  return value.replace(/\D/g, '')
}

export function formatCardNumber(value: string): string {
  const digits = onlyDigits(value).slice(0, 16)
  return digits.replace(/(.{4})/g, '$1 ').trim()
}

export function formatExpiry(value: string): string {
  const digits = onlyDigits(value).slice(0, 4)
  if (digits.length <= 2) return digits
  return `${digits.slice(0, 2)}/${digits.slice(2)}`
}

/** Valida una tarjeta ficticia de 16 dígitos con el algoritmo de Luhn. */
export function isValidCardNumber(value: string): boolean {
  const digits = onlyDigits(value)
  if (digits.length !== 16) return false

  let sum = 0
  for (let index = 0; index < digits.length; index += 1) {
    let digit = Number(digits[digits.length - 1 - index])
    if (index % 2 === 1) {
      digit *= 2
      if (digit > 9) digit -= 9
    }
    sum += digit
  }
  return sum % 10 === 0
}

/** Formato MM/AA y fecha posterior al mes actual. */
export function isValidExpiry(value: string): boolean {
  const match = /^(0[1-9]|1[0-2])\/(\d{2})$/.exec(value.trim())
  if (!match) return false

  const month = Number(match[1])
  const year = 2000 + Number(match[2])
  const now = new Date()
  const expiry = new Date(year, month, 1)
  return expiry > new Date(now.getFullYear(), now.getMonth(), 1)
}

export function isValidCvc(value: string): boolean {
  return /^\d{3,4}$/.test(value.trim())
}

export function validateLogin(values: LoginValues): FieldErrors<keyof LoginValues> {
  const errors: FieldErrors<keyof LoginValues> = {}
  if (!values.email.trim()) errors.email = 'El email es obligatorio.'
  else if (!isValidEmail(values.email)) errors.email = 'Escribe un email válido.'
  if (!values.password) errors.password = 'La contraseña es obligatoria.'
  return errors
}

export function validateRegister(
  values: RegisterValues,
): FieldErrors<keyof RegisterValues> {
  const errors: FieldErrors<keyof RegisterValues> = {}

  if (!values.displayName.trim()) errors.displayName = 'El nombre es obligatorio.'
  else if (values.displayName.trim().length < 2)
    errors.displayName = 'Usa al menos 2 caracteres.'

  if (!values.email.trim()) errors.email = 'El email es obligatorio.'
  else if (!isValidEmail(values.email)) errors.email = 'Escribe un email válido.'

  if (!values.password) errors.password = 'La contraseña es obligatoria.'
  else if (values.password.length < 6)
    errors.password = 'La contraseña debe tener mínimo 6 caracteres.'

  if (!values.confirmPassword)
    errors.confirmPassword = 'Confirma tu contraseña.'
  else if (values.confirmPassword !== values.password)
    errors.confirmPassword = 'Las contraseñas no coinciden.'

  return errors
}

export function validateCheckout(
  values: CheckoutValues,
): FieldErrors<keyof CheckoutValues> {
  const errors: FieldErrors<keyof CheckoutValues> = {}

  if (!values.name.trim()) errors.name = 'El nombre es obligatorio.'
  else if (values.name.trim().length < 3) errors.name = 'Escribe tu nombre completo.'

  if (!values.email.trim()) errors.email = 'El email es obligatorio.'
  else if (!isValidEmail(values.email)) errors.email = 'Escribe un email válido.'

  if (!values.cardNumber.trim()) errors.cardNumber = 'El número de tarjeta es obligatorio.'
  else if (!isValidCardNumber(values.cardNumber))
    errors.cardNumber = 'Usa 16 dígitos válidos (ej. 4242 4242 4242 4242).'

  if (!values.expiry.trim()) errors.expiry = 'El vencimiento es obligatorio.'
  else if (!isValidExpiry(values.expiry))
    errors.expiry = 'Formato MM/AA con fecha vigente.'

  if (!values.cvc.trim()) errors.cvc = 'El CVC es obligatorio.'
  else if (!isValidCvc(values.cvc)) errors.cvc = 'El CVC debe tener 3 o 4 dígitos.'

  return errors
}

export function hasErrors<K extends string>(errors: FieldErrors<K>): boolean {
  return Object.keys(errors).length > 0
}
