import type { Product, ProductCategory, Rarity } from '../../../types/domain'
import type { ProductInput } from '../services/productService'
import type { FieldErrors } from '../../../shared/utils/validators'

export interface ProductFormValues {
  name: string
  description: string
  price: string
  discountPercent: string
  category: ProductCategory
  rarity: Rarity
  stock: string
  exclusive: boolean
  visible: boolean
  imageUrl: string
  startsAt: string
  expiresAt: string
}

export const EMPTY_PRODUCT_FORM: ProductFormValues = {
  name: '',
  description: '',
  price: '',
  discountPercent: '0',
  category: 'banner',
  rarity: 'BASICO',
  stock: '10',
  exclusive: false,
  visible: true,
  imageUrl: '',
  startsAt: '',
  expiresAt: '',
}

function toDateInput(value?: string): string {
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  return date.toISOString().slice(0, 10)
}

export function productToForm(product: Product): ProductFormValues {
  return {
    name: product.name,
    description: product.description,
    price: String(product.price),
    discountPercent: String(product.discountPercent ?? 0),
    category: product.category,
    rarity: product.rarity,
    stock: String(product.stock),
    exclusive: product.exclusive,
    visible: product.visible,
    imageUrl: product.imageUrl,
    startsAt: toDateInput(product.startsAt),
    expiresAt: toDateInput(product.expiresAt),
  }
}

export function validateProductForm(
  values: ProductFormValues,
): FieldErrors<keyof ProductFormValues> {
  const errors: FieldErrors<keyof ProductFormValues> = {}

  if (!values.name.trim()) errors.name = 'El nombre es obligatorio.'
  else if (values.name.trim().length < 3) errors.name = 'Usa al menos 3 caracteres.'

  if (!values.description.trim()) errors.description = 'La descripción es obligatoria.'
  else if (values.description.trim().length < 10)
    errors.description = 'Describe el producto con al menos 10 caracteres.'

  const price = Number(values.price)
  if (!values.price.trim()) errors.price = 'El precio es obligatorio.'
  else if (!Number.isFinite(price) || price <= 0)
    errors.price = 'Ingresa un precio mayor que 0.'

  const discount = Number(values.discountPercent)
  if (values.discountPercent.trim() === '') errors.discountPercent = 'Usa 0 si no hay descuento.'
  else if (!Number.isFinite(discount) || discount < 0 || discount > 100)
    errors.discountPercent = 'El descuento debe estar entre 0 y 100.'

  const stock = Number(values.stock)
  if (!values.stock.trim()) errors.stock = 'El stock es obligatorio.'
  else if (!Number.isInteger(stock) || stock < 0)
    errors.stock = 'El stock debe ser un entero mayor o igual a 0.'

  if (values.startsAt && values.expiresAt && values.startsAt > values.expiresAt) {
    errors.expiresAt = 'La fecha final debe ser posterior a la inicial.'
  }

  return errors
}

export function toProductInput(values: ProductFormValues): ProductInput {
  return {
    name: values.name.trim(),
    description: values.description.trim(),
    price: Number(values.price),
    discountPercent: Number(values.discountPercent),
    category: values.category,
    rarity: values.rarity,
    stock: Number(values.stock),
    exclusive: values.exclusive,
    visible: values.visible,
    imageUrl: values.imageUrl,
    startsAt: values.startsAt ? `${values.startsAt}T00:00:00.000Z` : undefined,
    expiresAt: values.expiresAt ? `${values.expiresAt}T23:59:59.000Z` : undefined,
  }
}
