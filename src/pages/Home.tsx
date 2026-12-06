import { useMemo, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import type { Combo, Product, ProductCategory, Rarity } from '../types/domain'
import { useCatalog } from '../features/products/hooks/useCatalog'
import { useProducts } from '../features/products/hooks/useProducts'
import { useProduct } from '../features/products/hooks/useProduct'
import type { ProductSort } from '../features/products/services/productService'
import { ProductRail } from '../features/products/components/ProductRail'
import { useCart } from '../features/cart/hooks/useCart'
import { ComboCard } from '../features/combos/components/ComboCard'
import { useCombos } from '../features/combos/hooks/useCombos'
import { comboToProduct } from '../features/combos/utils/combo'
import { FlashOfferBanner } from '../features/promos/components/FlashOfferBanner'
import { useFlashOffer } from '../features/promos/hooks/useFlashOffer'
import { useToast } from '../shared/hooks/useToast'
import { useIsDesktop } from '../shared/hooks/useMediaQuery'
import { Button } from '../shared/components/Button'
import { EmptyState } from '../shared/components/EmptyState'
import { ErrorMessage } from '../shared/components/ErrorMessage'
import { Icon, type IconName } from '../shared/components/Icon'
import { PriceTag } from '../shared/components/PriceTag'
import { ProductCard } from '../shared/components/ProductCard'
import { ProductImage } from '../shared/components/ProductImage'
import { RarityBadge } from '../shared/components/RarityBadge'
import { Select } from '../shared/components/Select'
import { Skeleton, SkeletonCard } from '../shared/components/Skeleton'
import { cn } from '../shared/utils/cn'
import { RARITIES } from '../shared/utils/product'
import { CATEGORY_OPTIONS } from '../shared/utils/product'

type CategoryFilter = ProductCategory | 'all'
type RarityFilter = Rarity | 'all'
type SortOption = ProductSort

const PAGE_SIZE = 12

const CATEGORY_FILTERS: Array<{
  value: CategoryFilter
  label: string
  icon: IconName
}> = [{ value: 'all', label: 'Todo', icon: 'sparkle' }, ...CATEGORY_OPTIONS]

const RARITY_CHIP: Record<Rarity, string> = {
  BASICO: 'border-rarity-basico/50 text-rarity-basico',
  ESPECIAL: 'border-rarity-especial/50 text-rarity-especial',
  EPICA: 'border-rarity-epica/50 text-rarity-epica',
  DEMON: 'border-rarity-demon/50 text-rarity-demon',
  VIP: 'border-rarity-vip/50 text-rarity-vip',
  LEGENDARIO: 'border-rarity-legendario/50 text-rarity-legendario',
  EXCLUSIVO: 'border-rarity-exclusivo/50 text-rarity-exclusivo',
}

const RARITY_ACTIVE: Record<Rarity, string> = {
  BASICO: 'border-rarity-basico bg-rarity-basico text-[#0a0f1a]',
  ESPECIAL: 'border-rarity-especial bg-rarity-especial text-[#00171a]',
  EPICA: 'border-rarity-epica bg-rarity-epica text-[#150022]',
  DEMON: 'border-rarity-demon bg-rarity-demon text-[#200800]',
  VIP: 'border-rarity-vip bg-rarity-vip text-[#231500]',
  LEGENDARIO: 'border-rarity-legendario bg-rarity-legendario text-[#231500]',
  EXCLUSIVO: 'border-rarity-exclusivo bg-rarity-exclusivo text-[#1a0612]',
}

export default function Home() {
  const [searchParams] = useSearchParams()
  const [category, setCategory] = useState<CategoryFilter>('all')
  const [rarity, setRarity] = useState<RarityFilter>('all')
  const [sort, setSort] = useState<SortOption>('rel')
  const [heroId, setHeroId] = useState<string | null>(null)

  const query = (searchParams.get('q') ?? '').trim()

  // Catálogo paginado: el filtrado, la búsqueda y el orden los resuelve el
  // servicio (igual que lo haría Firestore con limit/startAfter).
  const catalog = useCatalog({
    category: category === 'all' ? undefined : category,
    search: query || undefined,
    rarity: rarity === 'all' ? undefined : rarity,
    sort,
    pageSize: PAGE_SIZE,
  })
  // Lista completa solo para resolver las secciones curadas de la portada,
  // el destacado y los combos. La grilla principal usa `catalog.products`.
  const full = useProducts()

  const { offer } = useFlashOffer()
  const { product: flashProduct } = useProduct(offer?.productId)
  const { combos } = useCombos()
  const { addItem } = useCart()
  const { showToast } = useToast()
  const isDesktop = useIsDesktop()
  const navigate = useNavigate()

  const storefront = catalog.storefront
  const results = catalog.products
  const allProducts = full.products
  const loading = catalog.loading || full.loading
  const error = catalog.error ?? full.error

  const reload = () => {
    catalog.reload()
    full.reload()
  }

  const byId = useMemo(
    () => new Map(allProducts.map((product) => [product.id, product])),
    [allProducts],
  )

  const isFiltering = query.length > 0 || category !== 'all' || rarity !== 'all'

  const sections = useMemo(() => {
    if (!storefront) return []
    return storefront.sections
      .map((section) => ({
        ...section,
        products: section.productIds
          .map((productId) => byId.get(productId))
          .filter((product): product is Product => product !== undefined)
          .slice(0, Math.max(1, section.visibleCount)),
      }))
      .filter((section) => section.products.length > 0)
  }, [storefront, byId])

  const featured = useMemo(() => {
    if (heroId) {
      const chosen = byId.get(heroId)
      if (chosen) return chosen
    }
    const configured = storefront ? byId.get(storefront.featuredProductId) : undefined
    return configured ?? allProducts[0] ?? null
  }, [heroId, byId, storefront, allProducts])

  const heroThumbs = useMemo(() => {
    const pool = sections[0]?.products ?? allProducts
    return pool.filter((product) => product.id !== featured?.id).slice(0, 4)
  }, [sections, allProducts, featured])

  const availableCombos = useMemo(
    () => combos.filter((combo) => combo.productIds.every((productId) => byId.has(productId))),
    [combos, byId],
  )

  const handleAdd = (product: Product) => {
    addItem(product)
    showToast(`${product.name} agregado al carrito`)
  }

  const handleAddCombo = (combo: Combo) => {
    addItem(comboToProduct(combo, allProducts))
    showToast(`${combo.name} agregado al carrito`)
  }

  const clearFilters = () => {
    setCategory('all')
    setRarity('all')
    setSort('rel')
    navigate('/')
  }

  if (loading && results.length === 0 && allProducts.length === 0) {
    return <HomeSkeleton desktop={isDesktop} />
  }

  if (error) {
    return (
      <div className="py-6">
        <ErrorMessage message={error} onRetry={reload} />
      </div>
    )
  }

  if (!storefront) {
    return (
      <EmptyState
        icon={<Icon name="store" className="h-10 w-10" />}
        title="La tienda no está disponible"
        description="No pudimos cargar la portada. Vuelve a intentarlo."
        action={
          <Button variant="primary" onClick={reload}>
            Reintentar
          </Button>
        }
      />
    )
  }

  if (!isFiltering && allProducts.length === 0) {
    return (
      <EmptyState
        icon={<Icon name="store" className="h-10 w-10" />}
        title="La tienda está vacía"
        description="Todavía no hay productos visibles. Vuelve pronto."
      />
    )
  }

  const flashBanner =
    storefront.showPromos && offer && flashProduct ? (
      <FlashOfferBanner offer={offer} product={flashProduct} onAdd={handleAdd} />
    ) : null

  const comboSection =
    availableCombos.length > 0 ? (
      <section aria-label="Combos" className="space-y-2.5">
        <div>
          <h2 className="text-lg font-extrabold">Combos</h2>
          <p className="text-xs text-content-muted">
            Packs con precio cerrado: pagas menos que comprando por separado.
          </p>
        </div>
        <div className="no-scrollbar -mx-3.5 flex gap-3 overflow-x-auto px-3.5 pb-1 md:mx-0 md:flex-wrap md:px-0">
          {availableCombos.map((combo) => (
            <ComboCard
              key={combo.id}
              combo={combo}
              products={allProducts}
              onAdd={handleAddCombo}
            />
          ))}
        </div>
      </section>
    ) : null

  const filterPanel = (
    <div className="space-y-4">
      <div className="rounded-card border border-line bg-surface p-4">
        <h2 className="mb-2 font-display text-[11px] font-extrabold uppercase tracking-[0.16em] text-content-muted">
          Explorar
        </h2>
        <div className="flex flex-col gap-0.5" role="group" aria-label="Categorías">
          {CATEGORY_FILTERS.map((option) => {
            const active = category === option.value

            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(option.value)}
                className={cn(
                  'focus-ring flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm font-bold text-content-muted hover:bg-surface-2 hover:text-content',
                  active &&
                    'bg-gradient-to-r from-accent-cyan/20 to-transparent text-content shadow-[inset_2px_0_0_#53E3ED]',
                )}
              >
                <Icon name={option.icon} className="h-4 w-4" />
                {option.label}
              </button>
            )
          })}
        </div>
      </div>

      <div className="rounded-card border border-line bg-surface p-4">
        <h2 className="mb-2 font-display text-[11px] font-extrabold uppercase tracking-[0.16em] text-content-muted">
          Rareza
        </h2>
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filtrar por rareza">
          <button
            type="button"
            aria-pressed={rarity === 'all'}
            onClick={() => setRarity('all')}
            className={cn(
              'focus-ring rounded-pill border px-2.5 py-1 font-display text-[10px] font-extrabold tracking-wide',
              rarity === 'all'
                ? 'border-accent-cyan bg-accent-cyan text-base'
                : 'border-line text-content-muted hover:border-accent-cyan',
            )}
          >
            TODAS
          </button>
          {RARITIES.map((value) => (
            <button
              key={value}
              type="button"
              aria-pressed={rarity === value}
              onClick={() => setRarity(value)}
              className={cn(
                'focus-ring rounded-pill border px-2.5 py-1 font-display text-[10px] font-extrabold tracking-wide',
                rarity === value ? RARITY_ACTIVE[value] : RARITY_CHIP[value],
              )}
            >
              {value}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-card border border-accent-gold/40 bg-gradient-to-br from-[#2a2210] to-surface p-4">
        <span className="font-display text-[10px] font-extrabold uppercase tracking-widest text-accent-gold">
          Cristales
        </span>
        <p className="mt-1 text-sm text-content">
          Cada compra suma <b className="text-accent-gold">10 cristales por cada 1.00</b> gastado.
        </p>
        <Link
          to="/profile"
          className="focus-ring mt-2 inline-block text-sm font-bold text-accent-cyan hover:underline"
        >
          Ver mi saldo →
        </Link>
      </div>

      <div className="rounded-card border border-accent-pink/40 bg-gradient-to-br from-[#2a1022] to-surface p-4">
        <span className="font-display text-[10px] font-extrabold uppercase tracking-widest text-accent-pink">
          Premium
        </span>
        <p className="mt-1 text-sm text-content">
          Banners VIP y ediciones exclusivas de THE GEM.
        </p>
        <Link
          to="/premium"
          className="focus-ring mt-2 inline-block text-sm font-bold text-accent-pink hover:underline"
        >
          Ver apartado premium →
        </Link>
      </div>
    </div>
  )

  const resultsHeader = (
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div>
        <h2 className="text-xl font-extrabold text-content">
          {isFiltering ? 'Resultados' : 'Catálogo completo'}
        </h2>
        <p className="text-sm text-content-muted">
          {results.length} {results.length === 1 ? 'producto' : 'productos'}
          {query ? ` · “${query}”` : ''}
          {catalog.nextCursor ? ' · hay más disponibles' : ''}
        </p>
      </div>
      <div className="flex flex-wrap items-end gap-2">
        <Select
          aria-label="Ordenar resultados"
          value={sort}
          onChange={(event) => setSort(event.target.value as SortOption)}
          wrapperClassName="w-44"
        >
          <option value="rel">Relevancia</option>
          <option value="asc">Precio: menor a mayor</option>
          <option value="desc">Precio: mayor a menor</option>
          <option value="discount">Mayor descuento</option>
        </Select>
        <Button variant="secondary" onClick={clearFilters}>
          Quitar filtros
        </Button>
      </div>
    </div>
  )

  const loadMoreControl = (
    <div className="flex flex-col items-center gap-2 pt-2">
      {catalog.nextCursor ? (
        <Button
          variant="secondary"
          loading={catalog.loadingMore}
          onClick={() => void catalog.loadMore()}
        >
          Cargar más productos
        </Button>
      ) : results.length > 0 ? (
        <p className="text-xs text-content-muted">
          {isFiltering ? 'Fin de los resultados.' : 'Has visto todo el catálogo.'}
        </p>
      ) : null}
    </div>
  )

  const noResults = (
    <EmptyState
      icon={<Icon name="search" className="h-10 w-10" />}
      title="No hay productos"
      description="Prueba otra palabra o quita los filtros."
      action={
        <Button variant="primary" onClick={clearFilters}>
          Quitar filtros
        </Button>
      }
    />
  )

  if (!isDesktop) {
    return (
      <div className="space-y-6">
        <div
          className="no-scrollbar -mx-3.5 flex gap-1 overflow-x-auto px-3.5"
          role="group"
          aria-label="Categorías"
        >
          {CATEGORY_FILTERS.map((option) => (
            <button
              key={option.value}
              type="button"
              aria-pressed={category === option.value}
              onClick={() => setCategory(option.value)}
              className="focus-ring flex w-[62px] shrink-0 flex-col items-center gap-1 text-xs font-bold text-content-muted"
            >
              <span
                className={cn(
                  'grid h-14 w-14 place-items-center rounded-full border-2 border-line bg-surface-2 text-2xl',
                  category === option.value && 'border-accent-cyan shadow-glow-cyan',
                )}
              >
                <Icon name={option.icon} className="h-6 w-6" />
              </span>
              {option.label}
            </button>
          ))}
        </div>

        {isFiltering ? (
          <>
            {resultsHeader}
            {results.length === 0 ? noResults : (
              <div className="space-y-2.5">
                {results.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    variant="list"
                    onAdd={handleAdd}
                  />
                ))}
              </div>
            )}
            {loadMoreControl}
          </>
        ) : (
          <>
            {featured ? (
              <article className="relative overflow-hidden rounded-card border border-line">
                <Link to={`/product/${featured.id}`} aria-label={`Ver ${featured.name}`}>
                  <ProductImage
                    imageUrl={featured.imageUrl}
                    thumbnailUrl={featured.thumbnailUrl}
                    name={featured.name}
                    category={featured.category}
                    rarity={featured.rarity}
                    priority
                    sizes="100vw"
                    className="aspect-[16/11] w-full"
                  />
                </Link>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-base via-base/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <span className="font-display text-[10px] font-extrabold uppercase tracking-widest text-accent-gold">
                    {storefront.seasonTitle}
                  </span>
                  <div className="mt-1">
                    <RarityBadge rarity={featured.rarity} />
                  </div>
                  <h1 className="mt-1 text-2xl font-extrabold leading-tight">
                    {featured.name}
                  </h1>
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <PriceTag
                      price={featured.price}
                      discountPercent={featured.discountPercent}
                      className="rounded-md bg-base/70 px-1.5 py-0.5"
                    />
                    <Button size="sm" variant="primary" onClick={() => handleAdd(featured)}>
                      Agregar
                    </Button>
                  </div>
                </div>
              </article>
            ) : null}

            {flashBanner}
            {comboSection}

            {sections.map((section) => (
              <section key={section.id} className="space-y-2.5" aria-label={section.title}>
                <div className="flex items-end justify-between">
                  <h2 className="text-lg font-extrabold">{section.title}</h2>
                  <span className="text-xs text-content-muted">
                    {section.products.length} artículos
                  </span>
                </div>
                <div className="no-scrollbar snap-rail -mx-3.5 flex gap-3 overflow-x-auto px-3.5 pb-1">
                  {section.products.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      variant="rail"
                      onAdd={handleAdd}
                    />
                  ))}
                </div>
              </section>
            ))}

            {resultsHeader}
            <div className="space-y-2.5">
              {results.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  variant="list"
                  onAdd={handleAdd}
                />
              ))}
            </div>
            {loadMoreControl}
          </>
        )}
      </div>
    )
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[240px_minmax(0,1fr)]">
      <aside className="xl:sticky xl:top-[92px] xl:self-start">{filterPanel}</aside>

      <div className="min-w-0 space-y-8">
        {isFiltering ? (
          <>
            {resultsHeader}
            {results.length === 0 ? noResults : (
              <div className="grid grid-cols-2 gap-5 lg:grid-cols-3 2xl:grid-cols-4">
                {results.map((product) => (
                  <ProductCard key={product.id} product={product} onAdd={handleAdd} />
                ))}
              </div>
            )}
            {loadMoreControl}
          </>
        ) : (
          <>
            {featured ? (
              <section
                className="grid gap-3 xl:grid-cols-[minmax(0,1fr)_280px]"
                aria-label="Destacados"
              >
                <div className="relative h-[420px] overflow-hidden rounded-panel border border-line shadow-card">
                  <Link
                    to={`/product/${featured.id}`}
                    aria-label={`Ver ${featured.name}`}
                    className="focus-ring block h-full"
                  >
                    <ProductImage
                      imageUrl={featured.imageUrl}
                      thumbnailUrl={featured.thumbnailUrl}
                      name={featured.name}
                      category={featured.category}
                      rarity={featured.rarity}
                      priority
                      sizes="(min-width: 1024px) 900px, 100vw"
                      className="h-full w-full"
                    />
                  </Link>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-base via-base/40 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-8">
                    <span className="font-display text-[11px] font-extrabold uppercase tracking-[0.2em] text-accent-cyan">
                      Destacado · {storefront.seasonTitle}
                    </span>
                    <div className="mt-2">
                      <RarityBadge rarity={featured.rarity} />
                    </div>
                    <h1 className="mt-2 text-4xl font-extrabold leading-tight">
                      {featured.name}
                    </h1>
                    <p className="mt-1 max-w-lg text-content-muted">{featured.description}</p>
                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <PriceTag
                        size="lg"
                        price={featured.price}
                        discountPercent={featured.discountPercent}
                        className="rounded-md bg-base/70 px-2 py-1"
                      />
                      <Button variant="primary" onClick={() => handleAdd(featured)}>
                        Agregar al carrito
                      </Button>
                      <Link
                        to={`/product/${featured.id}`}
                        className="focus-ring inline-flex min-h-11 items-center rounded-xl border border-line bg-surface-2 px-4 font-bold hover:border-accent-cyan"
                      >
                        Ver detalle
                      </Link>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2 xl:flex-col">
                  {heroThumbs.map((product) => (
                    <button
                      key={product.id}
                      type="button"
                      aria-pressed={product.id === featured.id}
                      onClick={() => setHeroId(product.id)}
                      className={cn(
                        'focus-ring grid flex-1 grid-cols-[72px_1fr] items-center gap-2.5 rounded-card border border-line bg-surface p-1.5 text-left text-content hover:bg-surface-2',
                        product.id === featured.id && 'border-accent-cyan shadow-glow-cyan',
                      )}
                    >
                      <ProductImage
                        imageUrl={product.imageUrl}
                        thumbnailUrl={product.thumbnailUrl}
                        name={product.name}
                        category={product.category}
                        rarity={product.rarity}
                        className="aspect-[16/10] rounded-lg"
                      />
                      <span className="min-w-0">
                        <RarityBadge rarity={product.rarity} />
                        <span className="mt-1 block truncate text-sm font-bold">
                          {product.name}
                        </span>
                        <PriceTag
                          size="sm"
                          price={product.price}
                          discountPercent={product.discountPercent}
                          className="rounded-md bg-base/70 px-1.5 py-0.5"
                        />
                      </span>
                    </button>
                  ))}
                </div>
              </section>
            ) : null}

            {flashBanner}
            {comboSection}

            {sections.map((section) => (
              <ProductRail
                key={section.id}
                title={section.title}
                products={section.products}
                onAdd={handleAdd}
                showArrows
              />
            ))}

            {resultsHeader}
            <div className="grid grid-cols-2 gap-5 lg:grid-cols-3 2xl:grid-cols-4">
              {results.map((product) => (
                <ProductCard key={product.id} product={product} onAdd={handleAdd} />
              ))}
            </div>
            {loadMoreControl}
          </>
        )}
      </div>
    </div>
  )
}

function HomeSkeleton({ desktop }: { desktop: boolean }) {
  return (
    <div className={desktop ? 'grid gap-6 xl:grid-cols-[240px_minmax(0,1fr)]' : 'space-y-4'}>
      {desktop ? (
        <div className="space-y-4">
          <Skeleton className="h-56 rounded-card" />
          <Skeleton className="h-40 rounded-card" />
        </div>
      ) : null}
      <div className="space-y-4">
        <Skeleton className="h-[320px] w-full rounded-panel" />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <SkeletonCard key={index} />
          ))}
        </div>
      </div>
    </div>
  )
}
