import type { ProductCategory } from '../../types/domain'
import type { IconName } from '../../shared/components/Icon'

export interface ProductCategoryMeta {
  id: ProductCategory
  label: string
  /** Nombre corto para formularios y filtros. */
  singular: string
  icon: IconName
  order: number
  /** Cómo debe encajar el arte dentro de la tarjeta. */
  imageFit: 'cover' | 'contain'
  /** Proporción recomendada para el arte de esta categoría. */
  imageAspect: 'video' | 'square'
}

/**
 * Única fuente de verdad de las categorías de producto.
 * Solo se listan categorías con arte real importado desde THE GEM.
 */
export const PRODUCT_CATEGORIES: ProductCategoryMeta[] = [
  {
    id: 'banner',
    label: 'Banners',
    singular: 'Banner',
    icon: 'banner',
    order: 1,
    imageFit: 'cover',
    imageAspect: 'video',
  },
  {
    id: 'pass',
    label: 'Pases',
    singular: 'Pase',
    icon: 'ticket',
    order: 2,
    imageFit: 'cover',
    imageAspect: 'video',
  },
]

export const CATEGORY_LABELS: Record<ProductCategory, string> = {
  banner: 'Banners',
  pass: 'Pases',
}

export const CATEGORY_SINGULAR: Record<ProductCategory, string> = {
  banner: 'Banner',
  pass: 'Pase',
}

export const CATEGORY_ICON: Record<ProductCategory, IconName> = {
  banner: 'banner',
  pass: 'ticket',
}

export const CATEGORY_ORDER: ProductCategory[] = PRODUCT_CATEGORIES.map(
  (category) => category.id,
)

export function getCategoryMeta(category: ProductCategory): ProductCategoryMeta {
  return (
    PRODUCT_CATEGORIES.find((item) => item.id === category) ?? PRODUCT_CATEGORIES[0]
  )
}

export function isProductCategory(value: string): value is ProductCategory {
  return PRODUCT_CATEGORIES.some((category) => category.id === value)
}
