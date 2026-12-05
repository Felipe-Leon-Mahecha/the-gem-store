import { useState, type ChangeEvent, type FormEvent } from 'react'
import type { Product, ProductCategory, Rarity } from '../../../types/domain'
import type { ProductInput } from '../../products/services/productService'
import { uploadProductImage } from '../../products/utils/uploadProductImage'
import {
  EMPTY_PRODUCT_FORM,
  productToForm,
  toProductInput,
  validateProductForm,
  type ProductFormValues,
} from '../../products/utils/productForm'
import { Button } from '../../../shared/components/Button'
import { Input } from '../../../shared/components/Input'
import { Modal } from '../../../shared/components/Modal'
import { ProductImage } from '../../../shared/components/ProductImage'
import { Select } from '../../../shared/components/Select'
import { Textarea } from '../../../shared/components/Textarea'
import { getErrorMessage } from '../../../shared/utils/errors'
import { CATEGORY_LABELS, RARITIES } from '../../../shared/utils/product'
import { hasErrors, type FieldErrors } from '../../../shared/utils/validators'

export interface ProductFormModalProps {
  /** `null` = crear producto. */
  product: Product | null
  onClose: () => void
  onSubmit: (input: ProductInput) => Promise<void>
}

export function ProductFormModal({ product, onClose, onSubmit }: ProductFormModalProps) {
  const [values, setValues] = useState<ProductFormValues>(() =>
    product ? productToForm(product) : EMPTY_PRODUCT_FORM,
  )
  const [errors, setErrors] = useState<FieldErrors<keyof ProductFormValues>>({})
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [imageError, setImageError] = useState<string | null>(null)
  const [imageLoading, setImageLoading] = useState(false)
  const [saving, setSaving] = useState(false)

  function setField<K extends keyof ProductFormValues>(
    field: K,
    value: ProductFormValues[K],
  ) {
    setValues((current) => ({ ...current, [field]: value }))
    setErrors((current) => {
      if (!current[field]) return current
      const next = { ...current }
      delete next[field]
      return next
    })
  }

  const handleFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return

    setImageLoading(true)
    setImageError(null)
    try {
      const url = await uploadProductImage(file)
      setField('imageUrl', url)
    } catch (cause) {
      setImageError(getErrorMessage(cause, 'No pudimos cargar la imagen.'))
    } finally {
      setImageLoading(false)
    }
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors = validateProductForm(values)
    setErrors(nextErrors)
    if (hasErrors(nextErrors)) return

    setSaving(true)
    setSubmitError(null)
    try {
      await onSubmit(toProductInput(values))
    } catch (cause) {
      setSubmitError(getErrorMessage(cause, 'No pudimos guardar el producto.'))
    } finally {
      setSaving(false)
    }
  }

  return (
    <Modal
      open
      onClose={onClose}
      title={product ? 'Editar producto' : 'Nuevo producto'}
      size="lg"
      footer={
        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Button variant="ghost" onClick={onClose} disabled={saving}>
            Cancelar
          </Button>
          <Button
            type="submit"
            form="product-form"
            variant="gold"
            loading={saving}
            disabled={imageLoading}
          >
            {product ? 'Guardar cambios' : 'Crear producto'}
          </Button>
        </div>
      }
    >
      <form id="product-form" onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2">
          <Input
            label="Nombre"
            value={values.name}
            error={errors.name}
            onChange={(event) => setField('name', event.target.value)}
            placeholder="Ej. Banner Aurora"
          />
          <Input
            label="Precio (USD)"
            type="number"
            min="0"
            step="0.01"
            inputMode="decimal"
            value={values.price}
            error={errors.price}
            onChange={(event) => setField('price', event.target.value)}
            placeholder="9.99"
          />
        </div>

        <Textarea
          label="Descripción"
          value={values.description}
          error={errors.description}
          onChange={(event) => setField('description', event.target.value)}
          placeholder="Describe el cosmético para la tienda…"
        />

        <div className="grid gap-3 sm:grid-cols-2">
          <Select
            label="Categoría"
            value={values.category}
            onChange={(event) =>
              setField('category', event.target.value as ProductCategory)
            }
          >
            {(Object.keys(CATEGORY_LABELS) as ProductCategory[]).map((category) => (
              <option key={category} value={category}>
                {CATEGORY_LABELS[category]}
              </option>
            ))}
          </Select>

          <Select
            label="Rareza"
            value={values.rarity}
            onChange={(event) => setField('rarity', event.target.value as Rarity)}
          >
            {RARITIES.map((rarity) => (
              <option key={rarity} value={rarity}>
                {rarity}
              </option>
            ))}
          </Select>

          <Input
            label="Descuento (%)"
            type="number"
            min="0"
            max="100"
            step="1"
            inputMode="numeric"
            value={values.discountPercent}
            error={errors.discountPercent}
            onChange={(event) => setField('discountPercent', event.target.value)}
          />

          <Input
            label="Stock"
            type="number"
            min="0"
            step="1"
            inputMode="numeric"
            value={values.stock}
            error={errors.stock}
            onChange={(event) => setField('stock', event.target.value)}
          />

          <Input
            label="Disponible desde"
            type="date"
            value={values.startsAt}
            onChange={(event) => setField('startsAt', event.target.value)}
            hint="Opcional"
          />

          <Input
            label="Disponible hasta"
            type="date"
            value={values.expiresAt}
            error={errors.expiresAt}
            onChange={(event) => setField('expiresAt', event.target.value)}
            hint="Opcional"
          />
        </div>

        <div className="flex flex-wrap gap-4">
          <label className="flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border border-line bg-base px-3 text-sm font-semibold">
            <input
              type="checkbox"
              checked={values.exclusive}
              onChange={(event) => setField('exclusive', event.target.checked)}
              className="h-4 w-4 accent-[#FFB62E]"
            />
            Exclusivo
          </label>
          <label className="flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border border-line bg-base px-3 text-sm font-semibold">
            <input
              type="checkbox"
              checked={values.visible}
              onChange={(event) => setField('visible', event.target.checked)}
              className="h-4 w-4 accent-[#FFB62E]"
            />
            Visible en la tienda
          </label>
        </div>

        <fieldset className="rounded-xl border border-line bg-base p-3">
          <legend className="px-1 text-sm font-semibold text-content-muted">Imagen</legend>
          <div className="flex flex-wrap items-center gap-3">
            <ProductImage
              imageUrl={values.imageUrl}
              name={values.name || 'Producto'}
              category={values.category}
              rarity={values.rarity}
              className="h-24 w-24 shrink-0 rounded-xl border border-line"
            />
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <label className="focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent-cyan inline-flex min-h-11 cursor-pointer items-center rounded-xl border border-line bg-surface-2 px-4 text-sm font-bold hover:border-accent-cyan">
                  {imageLoading ? 'Cargando…' : 'Elegir imagen'}
                  <input
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    disabled={imageLoading}
                    onChange={handleFile}
                  />
                </label>
                {values.imageUrl ? (
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => setField('imageUrl', '')}
                  >
                    Quitar
                  </Button>
                ) : null}
              </div>
              <p className="text-xs text-content-muted">
                PNG, JPG o WebP · máx. 2 MB. Sin imagen se usa el degradado por rareza.
              </p>
              {imageError ? (
                <p role="alert" className="text-sm font-semibold text-accent-red">
                  {imageError}
                </p>
              ) : null}
            </div>
          </div>
        </fieldset>

        {submitError ? (
          <p role="alert" className="rounded-lg border border-accent-red/50 bg-accent-red/10 px-3 py-2 text-sm font-semibold text-accent-red">
            {submitError}
          </p>
        ) : null}
      </form>
    </Modal>
  )
}
