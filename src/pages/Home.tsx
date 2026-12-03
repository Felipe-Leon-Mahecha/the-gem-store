import { useMemo, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import type { Combo, Product, ProductCategory, Rarity } from '../types/domain'
import { useCatalog } from '../features/products/hooks/useCatalog'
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
import { PriceTag } from '../shared/components/PriceTag'
import { ProductCard } from '../shared/components/ProductCard'
import { ProductImage } from '../shared/components/ProductImage'
import { RarityBadge } from '../shared/components/RarityBadge'
import { Select } from '../shared/components/Select'
import { Skeleton, SkeletonCard } from '../shared/components/Skeleton'
import { cn } from '../shared/utils/cn'
import { CATEGORY_EMOJI, RARITIES, getFinalPrice } from '../shared/utils/product'

type CategoryFilter = ProductCategory | 'all'
type RarityFilter = Rarity | 'all'
type SortOption = 'rel' | 'asc' | 'desc' | 'off'

const CATEGORY_OPTIONS: Array<{ value: CategoryFilter; label: string; icon: string }> = [
  { value: 'all', label: 'Todo', icon: '✦' },
  { value: 'trail', label: 'Trails', icon: CATEGORY_EMOJI.trail },
  { value: 'banner', label: 'Banners', icon: CATEGORY_EMOJI.banner },
  { value: 'pass', label: 'Pases', icon: CATEGORY_EMOJI.pass },
  { value: 'chest', label: 'Cofres', icon: CATEGORY_EMOJI.chest },
]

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
  const { products, storefront, loading, error, reload } = useCatalog()
  const { offer } = useFlashOffer()
  const { combos } = useCombos()
  const { addItem } = useCart()
  const { showToast } = useToast()
  const isDesktop = useIsDesktop()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  const query = (searchParams.get('q') ?? '').trim()
  const [category, setCategory] = useState<CategoryFilter>('all')
  const [rarity, setRarity] = useState<RarityFilter>('all')
  const [sort, setSort] = useState<SortOption>('rel')
  const [heroId, setHeroId] = useState<string | null>(null)

  const visibleProducts = useMemo(
    () => products.filter((product) => product.visible),
    [products],
  )

  const byId = useMemo(
    () => new Map(visibleProducts.map((product) => [product.id, product])),
    [visibleProducts],
  )

  const isFiltering = query.length > 0 || category !== 'all' || rarity !== 'all'

  const results = useMemo(() => {
    const normalizedQuery = query.toLowerCase()
    const list = visibleProducts.filter(
      (product) =>
        (category === 'all' || product.category === category) &&
        (rarity === 'all' || product.rarity === rarity) &&
        product.name.toLowerCase().includes(normalizedQuery),
    )

    if (sort === 'asc') {
      return [...list].sort((a, b) => getFinalPrice(a) - getFinalPrice(b))
    }
    if (sort === 'desc') {
      return [...list].sort((a, b) => getFinalPrice(b) - getFinalPrice(a))
    }
    if (sort === 'off') {
      return [...list].sort(
        (a, b) => (b.discountPercent ?? 0) - (a.discountPercent ?? 0),
      )
    }
    return list
  }, [visibleProducts, category, rarity, query, sort])

  const featured = useMemo(() => {
    if (heroId) {
      const chosen = byId.get(heroId)
      if (chosen) return chosen
    }
    const configured = storefront ? byId.get(storefront.featuredProductId) : undefined
    return configured ?? visibleProducts[0] ?? null
  }, [heroId, byId, storefront, visibleProducts])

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

  const heroThumbs = useMemo(() => {
    const pool = sections[0]?.products ?? visibleProducts
    return pool.filter((product) => product.id !== featured?.id).slice(0, 4)
  }, [sections, visibleProducts, featured])

  const flashProduct = useMemo(
    () => (offer ? byId.get(offer.productId) ?? null : null),
    [offer, byId],
  )

  const availableCombos = useMemo(
    () => combos.filter((combo) => combo.productIds.every((productId) => byId.has(productId))),
    [combos, byId],
  )

  const handleAdd = (product: Product) => {
    addItem(product)
    showToast(`${product.name} agregado al carrito`)
  }

  const handleAddCombo = (combo: Combo) => {
    addItem(comboToProduct(combo, visibleProducts))
    showToast(`${combo.name} agregado al carrito`)
  }

  const clearFilters = () => {
    setCategory('all')
    setRarity('all')
    setSort('rel')
    navigate('/')
  }

  if (loading) return <HomeSkeleton desktop={isDesktop} />

  if (error) {
    return (
      <div className="py-6">
        <ErrorMessage message={error} onRetry={reload} />
      </div>
    )
  }

  if (!storefront || visibleProducts.length === 0) {
    return (
      <EmptyState
        icon="🏬"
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
              products={visibleProducts}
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
          {CATEGORY_OPTIONS.map((option) => {
            const count =
              option.value === 'all'
                ? visibleProducts.length
                : visibleProducts.filter((product) => product.category === option.value).length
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
                <span aria-hidden="true">{option.icon}</span>
                {option.label}
                <em className="ml-auto rounded-pill bg-surface-2 px-2 py-0.5 text-xs not-italic">
                  {count}
                </em>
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
    </div>
  )

  const resultsHeader = (
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div>
        <h2 className="text-xl font-extrabold text-content">Resultados</h2>
        <p className="text-sm text-content-muted">
          {results.length} {results.length === 1 ? 'producto' : 'productos'}
          {query ? ` · “${query}”` : ''}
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
          <option value="off">Mayor descuento</option>
        </Select>
        <Button variant="secondary" onClick={clearFilters}>
          Quitar filtros
        </Button>
      </div>
    </div>
  )

  if (!isDesktop) {
    return (
      <div className="space-y-6">
        <div className="no-scrollbar -mx-3.5 flex gap-1 overflow-x-auto px-3.5" role="group" aria-label="Categorías">
          {CATEGORY_OPTIONS.map((option) => (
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
                  category === option.value &&
                    'border-accent-cyan shadow-glow-cyan',
                )}
              >
                {option.icon}
              </span>
              {option.label}
            </button>
          ))}
        </div>

        {isFiltering ? (
          <>
            {resultsHeader}
            {results.length === 0 ? (
              <EmptyState
                icon="🔍"
                title="No hay productos"
                description="Prueba otra palabra o quita los filtros."
                action={
                  <Button variant="primary" onClick={clearFilters}>
                    Quitar filtros
                  </Button>
                }
              />
            ) : (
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
          </>
        ) : (
          <>
            {featured ? (
              <article className="relative overflow-hidden rounded-card border border-line">
                <Link to={`/product/${featured.id}`} aria-label={`Ver ${featured.name}`}>
                  <ProductImage
                    imageUrl={featured.imageUrl}
                    name={featured.name}
                    category={featured.category}
                    rarity={featured.rarity}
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
            {results.length === 0 ? (
              <EmptyState
                icon="🔍"
                title="No hay productos"
                description="Prueba otra palabra o quita los filtros."
                action={
                  <Button variant="primary" onClick={clearFilters}>
                    Quitar filtros
                  </Button>
                }
              />
            ) : (
              <div className="grid grid-cols-2 gap-5 lg:grid-cols-3 2xl:grid-cols-4">
                {results.map((product) => (
                  <ProductCard key={product.id} product={product} onAdd={handleAdd} />
                ))}
              </div>
            )}
          </>
        ) : (
          <>
            {featured ? (
              <section className="grid gap-3 xl:grid-cols-[minmax(0,1fr)_280px]" aria-label="Destacados">
                <div className="relative h-[420px] overflow-hidden rounded-panel border border-line shadow-card">
                  <Link
                    to={`/product/${featured.id}`}
                    aria-label={`Ver ${featured.name}`}
                    className="focus-ring block h-full"
                  >
                    <ProductImage
                      imageUrl={featured.imageUrl}
                      name={featured.name}
                      category={featured.category}
                      rarity={featured.rarity}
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
                        'focus-ring grid flex-1 grid-cols-[72px_1fr] items-center gap-2.5 rounded-card border border-line bg-surface p-1.5 text-left hover:bg-surface-2',
                        product.id === featured.id && 'border-accent-cyan shadow-glow-cyan',
                      )}
                    >
                      <ProductImage
                        imageUrl={product.imageUrl}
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
