import { useState } from 'react'
import type { Product, ProductCategory, Rarity } from '../types/domain'
import { usePaginatedProducts } from '../features/products/hooks/usePaginatedProducts'
import { useProducts } from '../features/products/hooks/useProducts'
import type { ProductInput } from '../features/products/services/productService'
import { productService } from '../services'
import { AdminPageHeader } from '../features/admin/components/AdminPageHeader'
import { ProductFormModal } from '../features/admin/components/ProductFormModal'
import { Button } from '../shared/components/Button'
import { ConfirmDialog } from '../shared/components/ConfirmDialog'
import { ErrorMessage } from '../shared/components/ErrorMessage'
import { Icon } from '../shared/components/Icon'
import { Input } from '../shared/components/Input'
import { PriceTag } from '../shared/components/PriceTag'
import { ProductImage } from '../shared/components/ProductImage'
import { Select } from '../shared/components/Select'
import { Skeleton } from '../shared/components/Skeleton'
import { useDebounce } from '../shared/hooks/useDebounce'
import { useToast } from '../shared/hooks/useToast'
import { moveItem } from '../shared/utils/array'
import { CATEGORY_LABELS, RARITIES } from '../shared/utils/product'
import { getErrorMessage } from '../shared/utils/errors'

type CategoryFilter = ProductCategory | 'all'
type RarityFilter = Rarity | 'all'

const PAGE_SIZE = 12

export default function AdminProducts() {
  const [search, setSearch] = useState('')
  const debouncedSearch = useDebounce(search, 300)
  const [category, setCategory] = useState<CategoryFilter>('all')
  const [rarity, setRarity] = useState<RarityFilter>('all')

  // Lista paginada para la tabla (filtros y búsqueda los resuelve el servicio).
  const {
    products,
    loading,
    loadingMore,
    error,
    nextCursor,
    loadMore,
    reload,
  } = usePaginatedProducts({
    search: debouncedSearch.trim() || undefined,
    category: category === 'all' ? undefined : category,
    rarity: rarity === 'all' ? undefined : rarity,
    pageSize: PAGE_SIZE,
  })
  // Lista completa para el contador y para reordenar el catálogo real.
  const { products: allProducts, reload: reloadAll } = useProducts()

  const { showToast } = useToast()

  const [editing, setEditing] = useState<{ product: Product | null } | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null)
  const [deleting, setDeleting] = useState(false)
  const [rowBusy, setRowBusy] = useState<string | null>(null)

  const refresh = () => {
    reload()
    reloadAll()
  }

  const hasFilters =
    debouncedSearch.trim().length > 0 || category !== 'all' || rarity !== 'all'

  const clearFilters = () => {
    setSearch('')
    setCategory('all')
    setRarity('all')
  }

  const handleSave = async (input: ProductInput) => {
    if (editing?.product) {
      await productService.update(editing.product.id, input)
      showToast('Producto actualizado.')
    } else {
      await productService.create(input)
      showToast('Producto creado.')
    }
    setEditing(null)
    refresh()
  }

  const handleToggle = async (product: Product) => {
    setRowBusy(product.id)
    try {
      await productService.update(product.id, { visible: !product.visible })
      showToast(
        product.visible
          ? `“${product.name}” quedó oculto en la tienda.`
          : `“${product.name}” ya es visible.`,
      )
      refresh()
    } catch (cause) {
      showToast(getErrorMessage(cause, 'No pudimos cambiar la visibilidad.'), 'error')
    } finally {
      setRowBusy(null)
    }
  }

  const handleMove = async (product: Product, direction: -1 | 1) => {
    // Reordena sobre el catálogo completo, no solo sobre la página cargada.
    const index = allProducts.findIndex((item) => item.id === product.id)
    const target = index + direction
    if (index < 0 || target < 0 || target >= allProducts.length) return

    setRowBusy(product.id)
    try {
      await productService.reorder(
        moveItem(allProducts.map((item) => item.id), index, target),
      )
      showToast('Orden del catálogo actualizado.')
      refresh()
    } catch (cause) {
      showToast(getErrorMessage(cause, 'No pudimos reordenar.'), 'error')
    } finally {
      setRowBusy(null)
    }
  }

  const confirmDelete = async () => {
    if (!deleteTarget) return
    setDeleting(true)
    try {
      await productService.remove(deleteTarget.id)
      showToast(`“${deleteTarget.name}” eliminado.`)
      setDeleteTarget(null)
      refresh()
    } catch (cause) {
      showToast(getErrorMessage(cause, 'No pudimos eliminar el producto.'), 'error')
    } finally {
      setDeleting(false)
    }
  }

  return (
    <div>
      <AdminPageHeader
        title="Productos"
        description="Crea, edita, oculta y ordena los cosméticos de la tienda."
        action={
          <Button variant="gold" onClick={() => setEditing({ product: null })}>
            + Nuevo producto
          </Button>
        }
      />

      <div className="mb-4 flex flex-wrap items-end gap-2 rounded-xl border border-admin-line bg-admin-1 p-3">
        <Input
          aria-label="Buscar productos"
          placeholder="Buscar por nombre…"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          wrapperClassName="w-full sm:w-64"
        />
        <Select
          aria-label="Filtrar por categoría"
          value={category}
          onChange={(event) => setCategory(event.target.value as CategoryFilter)}
          wrapperClassName="w-40"
        >
          <option value="all">Todas las categorías</option>
          {(Object.keys(CATEGORY_LABELS) as ProductCategory[]).map((value) => (
            <option key={value} value={value}>
              {CATEGORY_LABELS[value]}
            </option>
          ))}
        </Select>
        <Select
          aria-label="Filtrar por rareza"
          value={rarity}
          onChange={(event) => setRarity(event.target.value as RarityFilter)}
          wrapperClassName="w-40"
        >
          <option value="all">Todas las rarezas</option>
          {RARITIES.map((value) => (
            <option key={value} value={value}>
              {value}
            </option>
          ))}
        </Select>
        {hasFilters ? (
          <Button variant="ghost" onClick={clearFilters}>
            Limpiar filtros
          </Button>
        ) : null}
        <span className="ml-auto text-sm text-admin-text/60">
          Mostrando {products.length} de {allProducts.length}
        </span>
      </div>

      {loading && products.length === 0 ? (
        <div className="space-y-2" aria-busy="true" aria-label="Cargando productos">
          {Array.from({ length: 4 }).map((_, index) => (
            <Skeleton key={index} className="h-24 w-full rounded-xl" />
          ))}
        </div>
      ) : error ? (
        <ErrorMessage title="No pudimos cargar el catálogo" message={error} onRetry={reload} />
      ) : products.length === 0 ? (
        <div className="rounded-xl border border-dashed border-admin-line bg-admin-1 px-6 py-10 text-center">
          <Icon name="box" className="mx-auto h-8 w-8 text-admin-accent" />
          <p className="mt-2 font-bold text-white">
            {allProducts.length === 0 ? 'Aún no hay productos' : 'Sin resultados'}
          </p>
          <p className="mt-1 text-sm text-admin-text/60">
            {allProducts.length === 0
              ? 'Crea el primero con el botón “Nuevo producto”.'
              : 'Prueba otra búsqueda o limpia los filtros.'}
          </p>
          {hasFilters ? (
            <Button variant="ghost" className="mt-3" onClick={clearFilters}>
              Limpiar filtros
            </Button>
          ) : null}
        </div>
      ) : (
        <>
          <ul className="space-y-2">
            {products.map((product) => {
              const busy = rowBusy === product.id
              return (
                <li
                  key={product.id}
                  className="rounded-xl border border-admin-line bg-admin-1 p-3"
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <ProductImage
                      imageUrl={product.imageUrl}
                      thumbnailUrl={product.thumbnailUrl}
                      name={product.name}
                      category={product.category}
                      rarity={product.rarity}
                      imgClassName="object-contain"
                      className="h-16 w-16 shrink-0 rounded-lg"
                    />

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="truncate font-bold text-white">{product.name}</p>
                        {product.exclusive ? (
                          <span className="rounded-pill bg-accent-pink px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#1a0612]">
                            Exclusivo
                          </span>
                        ) : null}
                        <span
                          className={
                            product.visible
                              ? 'rounded-pill bg-accent-lime/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-accent-lime'
                              : 'rounded-pill bg-admin-2 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-admin-text/60'
                          }
                        >
                          {product.visible ? 'Visible' : 'Oculto'}
                        </span>
                      </div>
                      <p className="text-xs text-admin-text/60">
                        {CATEGORY_LABELS[product.category]} · {product.rarity} · stock{' '}
                        {product.stock}
                      </p>
                      <PriceTag
                        size="sm"
                        price={product.price}
                        discountPercent={product.discountPercent}
                        className="mt-1"
                      />
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleMove(product, -1)}
                        disabled={busy || hasFilters}
                        aria-label={`Subir ${product.name}`}
                        title={hasFilters ? 'Quita los filtros para reordenar' : 'Subir'}
                        className="focus-ring grid h-11 w-11 place-items-center rounded-lg border border-admin-line text-lg text-admin-text/80 hover:border-admin-accent hover:text-white disabled:opacity-35"
                      >
                        ↑
                      </button>
                      <button
                        type="button"
                        onClick={() => handleMove(product, 1)}
                        disabled={busy || hasFilters}
                        aria-label={`Bajar ${product.name}`}
                        title={hasFilters ? 'Quita los filtros para reordenar' : 'Bajar'}
                        className="focus-ring grid h-11 w-11 place-items-center rounded-lg border border-admin-line text-lg text-admin-text/80 hover:border-admin-accent hover:text-white disabled:opacity-35"
                      >
                        ↓
                      </button>
                      <Button
                        size="md"
                        variant="secondary"
                        disabled={busy}
                        onClick={() => setEditing({ product })}
                      >
                        Editar
                      </Button>
                      <Button
                        size="md"
                        variant="ghost"
                        loading={busy}
                        onClick={() => handleToggle(product)}
                      >
                        {product.visible ? 'Ocultar' : 'Mostrar'}
                      </Button>
                      <Button
                        size="md"
                        variant="danger"
                        disabled={busy}
                        onClick={() => setDeleteTarget(product)}
                      >
                        Borrar
                      </Button>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>

          <div className="mt-4 flex flex-col items-center gap-2">
            {nextCursor ? (
              <Button
                variant="secondary"
                loading={loadingMore}
                onClick={() => void loadMore()}
              >
                Cargar más productos
              </Button>
            ) : (
              <p className="text-xs text-admin-text/60">
                Has visto todos los productos de esta vista.
              </p>
            )}
          </div>
        </>
      )}

      {editing ? (
        <ProductFormModal
          product={editing.product}
          onClose={() => setEditing(null)}
          onSubmit={handleSave}
        />
      ) : null}

      <ConfirmDialog
        open={deleteTarget !== null}
        title="Eliminar producto"
        description={
          deleteTarget
            ? `¿Seguro que quieres eliminar “${deleteTarget.name}”? También se quitará de la portada.`
            : ''
        }
        confirmLabel="Eliminar"
        danger
        loading={deleting}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  )
}
