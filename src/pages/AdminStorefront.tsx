import { AdminPageHeader } from '../features/admin/components/AdminPageHeader'
import { StorefrontEditor } from '../features/admin/components/StorefrontEditor'
import { useProducts } from '../features/products/hooks/useProducts'
import { useStorefront } from '../features/products/hooks/useStorefront'
import { Button } from '../shared/components/Button'
import { ErrorMessage } from '../shared/components/ErrorMessage'
import { Icon } from '../shared/components/Icon'
import { LinkButton } from '../shared/components/LinkButton'
import { Skeleton } from '../shared/components/Skeleton'

export default function AdminStorefront() {
  const { config, loading, error, reload, version } = useStorefront()
  const {
    products,
    loading: productsLoading,
    error: productsError,
    reload: reloadProducts,
  } = useProducts()

  const loadingAny = loading || productsLoading
  const errorAny = error ?? productsError

  const retry = () => {
    reload()
    reloadProducts()
  }

  return (
    <div>
      <AdminPageHeader
        title="Portada"
        description="Arma los carruseles, elige el destacado y edita la temporada."
        action={
          <LinkButton to="/" variant="secondary">
            Ver tienda
          </LinkButton>
        }
      />

      {loadingAny ? (
        <div className="space-y-3" aria-busy="true" aria-label="Cargando portada">
          <Skeleton className="h-36 w-full rounded-xl" />
          <Skeleton className="h-48 w-full rounded-xl" />
          <Skeleton className="h-48 w-full rounded-xl" />
        </div>
      ) : errorAny ? (
        <ErrorMessage
          title="No pudimos cargar la portada"
          message={errorAny}
          onRetry={retry}
        />
      ) : config ? (
        <StorefrontEditor key={version} initialConfig={config} products={products} />
      ) : (
        <div className="rounded-xl border border-dashed border-admin-line bg-admin-1 px-6 py-10 text-center">
          <Icon name="home" className="mx-auto h-8 w-8 text-admin-accent" />
          <p className="mt-2 font-bold text-white">No hay configuración de portada</p>
          <p className="mt-1 text-sm text-admin-text/60">
            Vuelve a cargar para regenerar los datos mock.
          </p>
          <Button variant="secondary" className="mt-3" onClick={retry}>
            Reintentar
          </Button>
        </div>
      )}
    </div>
  )
}
