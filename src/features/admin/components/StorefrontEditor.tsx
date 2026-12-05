import { useState } from 'react'
import type { Product, StorefrontConfig, StorefrontSection } from '../../../types/domain'
import { storefrontService } from '../../../services'
import { Button } from '../../../shared/components/Button'
import { ConfirmDialog } from '../../../shared/components/ConfirmDialog'
import { Input } from '../../../shared/components/Input'
import { ProductImage } from '../../../shared/components/ProductImage'
import { Select } from '../../../shared/components/Select'
import { useToast } from '../../../shared/hooks/useToast'
import { moveItem } from '../../../shared/utils/array'
import { getErrorMessage } from '../../../shared/utils/errors'

export interface StorefrontEditorProps {
  initialConfig: StorefrontConfig
  products: Product[]
}

export function StorefrontEditor({ initialConfig, products }: StorefrontEditorProps) {
  const { showToast } = useToast()
  const [draft, setDraft] = useState<StorefrontConfig>(initialConfig)
  const [baseline, setBaseline] = useState<StorefrontConfig>(initialConfig)
  const [dirty, setDirty] = useState(false)
  const [saving, setSaving] = useState(false)
  const [formError, setFormError] = useState<string | null>(null)
  const [sectionToDelete, setSectionToDelete] = useState<StorefrontSection | null>(null)

  const productById = new Map(products.map((product) => [product.id, product]))
  const visibleProducts = products.filter((product) => product.visible)

  const mutate = (updater: (current: StorefrontConfig) => StorefrontConfig) => {
    setDraft((current) => updater(current))
    setDirty(true)
  }

  const updateSection = (sectionId: string, patch: Partial<StorefrontSection>) => {
    mutate((current) => ({
      ...current,
      sections: current.sections.map((section) =>
        section.id === sectionId ? { ...section, ...patch } : section,
      ),
    }))
  }

  const addSection = () => {
    const section: StorefrontSection = {
      id: `sec-${Date.now().toString(36)}`,
      title: 'Nueva sección',
      productIds: [],
      visibleCount: 4,
    }
    mutate((current) => ({ ...current, sections: [...current.sections, section] }))
  }

  const removeSection = (sectionId: string) => {
    mutate((current) => ({
      ...current,
      sections: current.sections.filter((section) => section.id !== sectionId),
    }))
  }

  const moveSection = (index: number, direction: -1 | 1) => {
    mutate((current) => ({
      ...current,
      sections: moveItem(current.sections, index, index + direction),
    }))
  }

  const addProduct = (sectionId: string, productId: string) => {
    if (!productId) return
    mutate((current) => ({
      ...current,
      sections: current.sections.map((section) =>
        section.id === sectionId && !section.productIds.includes(productId)
          ? { ...section, productIds: [...section.productIds, productId] }
          : section,
      ),
    }))
  }

  const removeProduct = (sectionId: string, productId: string) => {
    mutate((current) => ({
      ...current,
      sections: current.sections.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              productIds: section.productIds.filter((id) => id !== productId),
            }
          : section,
      ),
    }))
  }

  const moveProduct = (sectionId: string, index: number, direction: -1 | 1) => {
    mutate((current) => ({
      ...current,
      sections: current.sections.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              productIds: moveItem(section.productIds, index, index + direction),
            }
          : section,
      ),
    }))
  }

  const handleSave = async () => {
    if (!draft.seasonTitle.trim()) {
      setFormError('El título de temporada es obligatorio.')
      return
    }
    if (draft.sections.some((section) => !section.title.trim())) {
      setFormError('Todas las secciones necesitan un título.')
      return
    }

    setSaving(true)
    setFormError(null)
    try {
      const saved = await storefrontService.update({
        ...draft,
        seasonTitle: draft.seasonTitle.trim(),
        sections: draft.sections.map((section) => ({
          ...section,
          title: section.title.trim(),
          visibleCount: Math.max(1, Math.round(section.visibleCount)),
        })),
      })
      setDraft(saved)
      setBaseline(saved)
      setDirty(false)
      showToast('Portada actualizada. Los cambios ya se ven en la tienda.')
    } catch (cause) {
      setFormError(getErrorMessage(cause, 'No pudimos guardar la portada.'))
    } finally {
      setSaving(false)
    }
  }

  const discard = () => {
    setDraft(baseline)
    setDirty(false)
    setFormError(null)
  }

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-admin-line bg-admin-1 p-4">
        <h2 className="font-display text-sm font-extrabold uppercase tracking-widest text-admin-text/60">
          Ajustes generales
        </h2>
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          <Input
            label="Título de temporada"
            value={draft.seasonTitle}
            onChange={(event) =>
              mutate((current) => ({ ...current, seasonTitle: event.target.value }))
            }
            placeholder="Temporada Leyendas"
          />
          <Select
            label="Producto destacado"
            value={draft.featuredProductId}
            onChange={(event) =>
              mutate((current) => ({ ...current, featuredProductId: event.target.value }))
            }
          >
            <option value="">Automático (primer producto)</option>
            {visibleProducts.map((product) => (
              <option key={product.id} value={product.id}>
                {product.name}
              </option>
            ))}
          </Select>
        </div>

        <label className="mt-3 flex min-h-11 w-fit cursor-pointer items-center gap-2 rounded-xl border border-admin-line bg-admin-bg px-3 text-sm font-semibold text-admin-text">
          <input
            type="checkbox"
            checked={draft.showPromos}
            onChange={(event) =>
              mutate((current) => ({ ...current, showPromos: event.target.checked }))
            }
            className="h-4 w-4 accent-[#FFB62E]"
          />
          Mostrar promociones en la portada
        </label>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="font-display text-sm font-extrabold uppercase tracking-widest text-admin-text/60">
            Secciones y carruseles
          </h2>
          <p className="text-xs text-admin-text/60">
            El orden aquí es el orden en que aparecen en la tienda.
          </p>
        </div>
        <Button variant="secondary" onClick={addSection}>
          + Nueva sección
        </Button>
      </div>

      {draft.sections.length === 0 ? (
        <div className="rounded-xl border border-dashed border-admin-line bg-admin-1 px-6 py-8 text-center text-sm text-admin-text/60">
          No hay secciones. Crea una para armar la portada.
        </div>
      ) : (
        <ul className="space-y-3">
          {draft.sections.map((section, sectionIndex) => {
            const available = visibleProducts.filter(
              (product) => !section.productIds.includes(product.id),
            )

            return (
              <li
                key={section.id}
                className="rounded-xl border border-admin-line bg-admin-1 p-4"
              >
                <div className="flex flex-wrap items-end gap-2">
                  <Input
                    label={`Sección ${sectionIndex + 1}`}
                    value={section.title}
                    onChange={(event) =>
                      updateSection(section.id, { title: event.target.value })
                    }
                    wrapperClassName="min-w-[220px] flex-1"
                  />
                  <Input
                    label="Mostrar"
                    type="number"
                    min="1"
                    max="12"
                    step="1"
                    value={String(section.visibleCount)}
                    onChange={(event) =>
                      updateSection(section.id, {
                        visibleCount: Math.max(1, Number(event.target.value) || 1),
                      })
                    }
                    wrapperClassName="w-24"
                  />
                  <div className="flex gap-1.5 pb-0.5">
                    <button
                      type="button"
                      onClick={() => moveSection(sectionIndex, -1)}
                      disabled={sectionIndex === 0}
                      aria-label={`Subir sección ${section.title}`}
                      className="focus-ring grid h-11 w-11 place-items-center rounded-lg border border-admin-line text-lg text-admin-text/80 hover:border-admin-accent hover:text-white disabled:opacity-35"
                    >
                      ↑
                    </button>
                    <button
                      type="button"
                      onClick={() => moveSection(sectionIndex, 1)}
                      disabled={sectionIndex === draft.sections.length - 1}
                      aria-label={`Bajar sección ${section.title}`}
                      className="focus-ring grid h-11 w-11 place-items-center rounded-lg border border-admin-line text-lg text-admin-text/80 hover:border-admin-accent hover:text-white disabled:opacity-35"
                    >
                      ↓
                    </button>
                    <Button
                      variant="danger"
                      onClick={() => setSectionToDelete(section)}
                    >
                      Borrar
                    </Button>
                  </div>
                </div>

                <div className="mt-3">
                  {section.productIds.length === 0 ? (
                    <p className="rounded-lg border border-dashed border-admin-line px-3 py-3 text-sm text-admin-text/60">
                      Esta sección está vacía. Agrega productos abajo.
                    </p>
                  ) : (
                    <ul className="divide-y divide-admin-line rounded-lg border border-admin-line">
                      {section.productIds.map((productId, productIndex) => {
                        const product = productById.get(productId)
                        return (
                          <li
                            key={productId}
                            className="flex flex-wrap items-center gap-2 px-2 py-1.5"
                          >
                            <ProductImage
                              imageUrl={product?.imageUrl}
                              thumbnailUrl={product?.thumbnailUrl}
                              name={product?.name ?? productId}
                              category={product?.category ?? 'banner'}
                              rarity={product?.rarity ?? 'BASICO'}
                              imgClassName="object-contain"
                              className="h-10 w-10 shrink-0 rounded-md"
                            />
                            <span className="min-w-0 flex-1 truncate text-sm font-bold text-white">
                              {product?.name ?? productId}
                              {product && !product.visible ? (
                                <em className="ml-1 text-xs font-normal text-accent-red">
                                  (oculto)
                                </em>
                              ) : null}
                            </span>
                            <button
                              type="button"
                              onClick={() => moveProduct(section.id, productIndex, -1)}
                              disabled={productIndex === 0}
                              aria-label={`Subir ${product?.name ?? productId} en ${section.title}`}
                              className="focus-ring grid h-11 w-11 place-items-center rounded-lg border border-admin-line text-admin-text/80 hover:border-admin-accent hover:text-white disabled:opacity-35"
                            >
                              ↑
                            </button>
                            <button
                              type="button"
                              onClick={() => moveProduct(section.id, productIndex, 1)}
                              disabled={productIndex === section.productIds.length - 1}
                              aria-label={`Bajar ${product?.name ?? productId} en ${section.title}`}
                              className="focus-ring grid h-11 w-11 place-items-center rounded-lg border border-admin-line text-admin-text/80 hover:border-admin-accent hover:text-white disabled:opacity-35"
                            >
                              ↓
                            </button>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => removeProduct(section.id, productId)}
                              aria-label={`Quitar ${product?.name ?? productId} de ${section.title}`}
                            >
                              Quitar
                            </Button>
                          </li>
                        )
                      })}
                    </ul>
                  )}

                  <Select
                    aria-label={`Agregar producto a ${section.title}`}
                    value=""
                    disabled={available.length === 0}
                    onChange={(event) => addProduct(section.id, event.target.value)}
                    wrapperClassName="mt-2 max-w-sm"
                  >
                    <option value="">
                      {available.length === 0
                        ? 'No quedan productos disponibles'
                        : 'Agregar producto…'}
                    </option>
                    {available.map((product) => (
                      <option key={product.id} value={product.id}>
                        {product.name}
                      </option>
                    ))}
                  </Select>
                </div>
              </li>
            )
          })}
        </ul>
      )}

      {formError ? (
        <p role="alert" className="rounded-lg border border-accent-red/50 bg-accent-red/10 px-3 py-2 text-sm font-semibold text-accent-red">
          {formError}
        </p>
      ) : null}

      <div className="sticky bottom-0 flex flex-wrap items-center justify-end gap-2 rounded-xl border border-admin-line bg-admin-1/95 p-3 backdrop-blur">
        {dirty ? (
          <span className="mr-auto text-xs font-bold uppercase tracking-widest text-admin-accent">
            Cambios sin guardar
          </span>
        ) : (
          <span className="mr-auto text-xs text-admin-text/50">Todo guardado</span>
        )}
        <Button variant="ghost" onClick={discard} disabled={!dirty || saving}>
          Descartar
        </Button>
        <Button variant="gold" loading={saving} disabled={!dirty} onClick={handleSave}>
          Guardar portada
        </Button>
      </div>

      <ConfirmDialog
        open={sectionToDelete !== null}
        title="Eliminar sección"
        description={
          sectionToDelete
            ? `¿Eliminar “${sectionToDelete.title}” de la portada? Los productos seguirán en el catálogo.`
            : ''
        }
        confirmLabel="Eliminar"
        danger
        onConfirm={() => {
          if (sectionToDelete) removeSection(sectionToDelete.id)
          setSectionToDelete(null)
        }}
        onCancel={() => setSectionToDelete(null)}
      />
    </div>
  )
}
