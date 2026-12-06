import { useState, type FormEvent } from 'react'
import type { Order } from '../types/domain'
import { useAuth } from '../features/auth/hooks/useAuth'
import { useCart } from '../features/cart/hooks/useCart'
import { calcCrystals } from '../features/orders/utils/crystals'
import { orderService } from '../services'
import { useToast } from '../shared/hooks/useToast'
import { useIsDesktop } from '../shared/hooks/useMediaQuery'
import { Button } from '../shared/components/Button'
import { EmptyState } from '../shared/components/EmptyState'
import { Icon } from '../shared/components/Icon'
import { Input } from '../shared/components/Input'
import { LinkButton } from '../shared/components/LinkButton'
import { PriceTag } from '../shared/components/PriceTag'
import { ProductImage } from '../shared/components/ProductImage'
import { Spinner } from '../shared/components/Spinner'
import { formatPrice } from '../shared/utils/currency'
import { getErrorMessage } from '../shared/utils/errors'
import { getFinalPrice } from '../shared/utils/product'
import {
  formatCardNumber,
  formatExpiry,
  hasErrors,
  validateCheckout,
  type CheckoutValues,
  type FieldErrors,
} from '../shared/utils/validators'

const EMPTY_FORM: CheckoutValues = {
  name: '',
  email: '',
  cardNumber: '',
  expiry: '',
  cvc: '',
}

export default function Checkout() {
  const { user, addCrystals } = useAuth()
  const { items, total, itemCount, clearCart } = useCart()
  const { showToast } = useToast()
  const isDesktop = useIsDesktop()

  const [values, setValues] = useState<CheckoutValues>(() => ({
    ...EMPTY_FORM,
    name: user?.displayName ?? '',
    email: user?.email ?? '',
  }))
  const [errors, setErrors] = useState<FieldErrors<keyof CheckoutValues>>({})
  const [processing, setProcessing] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [confirmation, setConfirmation] = useState<Order | null>(null)

  const setField = (field: keyof CheckoutValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }))
    setErrors((current) => {
      if (!current[field]) return current
      const next = { ...current }
      delete next[field]
      return next
    })
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!user) return

    const nextErrors = validateCheckout(values)
    setErrors(nextErrors)
    if (hasErrors(nextErrors)) return

    setProcessing(true)
    setSubmitError(null)

    try {
      const order = await orderService.create({
        userId: user.uid,
        items: items.map((item) => ({
          productId: item.id,
          name: item.name,
          price: getFinalPrice(item),
          quantity: item.quantity,
        })),
        total,
      })

      try {
        await addCrystals(order.crystalsEarned)
      } catch {
        showToast(
          'La orden se creó, pero no pudimos actualizar tus cristales. Intenta recargar.',
          'error',
        )
      }

      clearCart()
      setConfirmation(order)
    } catch (cause) {
      setSubmitError(
        getErrorMessage(cause, 'No pudimos procesar el pago simulado. Inténtalo de nuevo.'),
      )
    } finally {
      setProcessing(false)
    }
  }

  if (confirmation) {
    return (
      <div className="mx-auto max-w-2xl py-6">
        <div className="rounded-panel border border-accent-lime/40 bg-gradient-to-br from-[#182a12] to-surface p-6 text-center sm:p-10">
          <Icon name="sparkle" className="mx-auto block h-12 w-12 text-accent-lime" />
          <h1 className="mt-3 text-3xl font-extrabold">¡Compra confirmada!</h1>
          <p className="mt-2 text-content-muted">
            Tu orden <b className="text-content">{confirmation.id}</b> quedó registrada con estado
            <b className="text-content"> pendiente</b>. El pago es simulado: no se cobró nada.
          </p>

          <div className="mx-auto mt-5 grid max-w-sm grid-cols-2 gap-3">
            <div className="rounded-card border border-line bg-surface p-3">
              <p className="text-xs uppercase tracking-widest text-content-muted">Total</p>
              <p className="mt-1 font-display text-xl font-extrabold text-accent-lime">
                {formatPrice(confirmation.total)}
              </p>
            </div>
            <div className="rounded-card border border-accent-gold/40 bg-surface p-3">
              <p className="text-xs uppercase tracking-widest text-content-muted">Cristales</p>
              <p className="mt-1 font-display text-xl font-extrabold text-accent-gold">
                +{confirmation.crystalsEarned}
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-col justify-center gap-2 sm:flex-row">
            <LinkButton to={`/orders/${encodeURIComponent(confirmation.id)}`} variant="primary" fullWidth>
              Ver mi orden
            </LinkButton>
            <LinkButton to="/" variant="secondary" fullWidth>
              Seguir comprando
            </LinkButton>
          </div>
        </div>
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl py-6">
        <h1 className="mb-4 text-2xl font-extrabold">Checkout</h1>
        <EmptyState
          icon={<Icon name="receipt" className="h-10 w-10" />}
          title="No hay nada que pagar"
          description="Agrega productos al carrito antes de continuar con el checkout."
          action={
            <LinkButton to="/" variant="primary">
              Ir a la tienda
            </LinkButton>
          }
        />
      </div>
    )
  }

  const orderPreview = (
    <div className="rounded-card border border-line bg-surface p-4">
      <h2 className="mb-3 font-display text-sm font-extrabold uppercase tracking-widest text-content-muted">
        Tu pedido
      </h2>
      <ul className="space-y-3">
        {items.map((item) => (
          <li key={item.id} className="flex items-center gap-3">
            <ProductImage
              imageUrl={item.imageUrl}
              thumbnailUrl={item.thumbnailUrl}
              name={item.name}
              category={item.category}
              rarity={item.rarity}
              imgClassName="object-contain"
              className="h-12 w-12 shrink-0 rounded-lg"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold">{item.name}</p>
              <p className="text-xs text-content-muted">
                {item.quantity} × {formatPrice(getFinalPrice(item))}
              </p>
            </div>
            <span className="whitespace-nowrap text-sm font-bold text-accent-lime">
              {formatPrice(getFinalPrice(item) * item.quantity)}
            </span>
          </li>
        ))}
      </ul>

      <dl className="mt-4 space-y-1.5 border-t border-line pt-3 text-sm">
        <div className="flex justify-between text-content-muted">
          <dt>Subtotal ({itemCount})</dt>
          <dd>{formatPrice(total)}</dd>
        </div>
        <div className="flex items-center justify-between">
          <dt className="font-bold">Total</dt>
          <dd>
            <PriceTag price={total} />
          </dd>
        </div>
      </dl>

      <p className="mt-3 rounded-lg border border-accent-gold/30 bg-accent-gold/5 px-3 py-2 text-xs text-content-muted">
        Ganarás{' '}
        <b className="text-accent-gold">{calcCrystals(total)} cristales</b> al confirmar.
      </p>
    </div>
  )

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-extrabold">Checkout</h1>
        <p className="text-sm text-content-muted">
          Pago simulado con dinero real ficticio. No se cobra nada.
        </p>
      </div>

      <div
        className={
          isDesktop ? 'grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px]' : 'space-y-4'
        }
      >
        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-4 rounded-card border border-line bg-surface p-4 sm:p-5"
          aria-label="Formulario de pago simulado"
        >
          <fieldset className="space-y-3">
            <legend className="mb-1 font-display text-sm font-extrabold uppercase tracking-widest text-content-muted">
              Datos de contacto
            </legend>
            <Input
              label="Nombre completo"
              name="name"
              autoComplete="name"
              value={values.name}
              error={errors.name}
              onChange={(event) => setField('name', event.target.value)}
              placeholder="Felipe León"
            />
            <Input
              label="Email"
              name="email"
              type="email"
              autoComplete="email"
              value={values.email}
              error={errors.email}
              onChange={(event) => setField('email', event.target.value)}
              placeholder="tu@correo.com"
            />
          </fieldset>

          <fieldset className="space-y-3">
            <legend className="mb-1 font-display text-sm font-extrabold uppercase tracking-widest text-content-muted">
              Tarjeta ficticia
            </legend>
            <Input
              label="Número de tarjeta"
              name="cardNumber"
              inputMode="numeric"
              autoComplete="cc-number"
              value={values.cardNumber}
              error={errors.cardNumber}
              onChange={(event) => setField('cardNumber', formatCardNumber(event.target.value))}
              placeholder="4242 4242 4242 4242"
              hint="Prueba con 4242 4242 4242 4242"
            />
            <div className="grid grid-cols-2 gap-3">
              <Input
                label="Vencimiento"
                name="expiry"
                inputMode="numeric"
                autoComplete="cc-exp"
                value={values.expiry}
                error={errors.expiry}
                onChange={(event) => setField('expiry', formatExpiry(event.target.value))}
                placeholder="MM/AA"
              />
              <Input
                label="CVC"
                name="cvc"
                inputMode="numeric"
                autoComplete="cc-csc"
                value={values.cvc}
                error={errors.cvc}
                onChange={(event) =>
                  setField('cvc', event.target.value.replace(/\D/g, '').slice(0, 4))
                }
                placeholder="123"
              />
            </div>
          </fieldset>

          {submitError ? (
            <p role="alert" className="rounded-lg border border-accent-red/50 bg-accent-red/10 px-3 py-2 text-sm font-semibold text-accent-red">
              {submitError}
            </p>
          ) : null}

          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            loading={processing}
            disabled={processing}
          >
            {processing ? 'Procesando pago…' : `Pagar ${formatPrice(total)}`}
          </Button>

          {processing ? (
            <p className="flex items-center justify-center gap-2 text-sm text-content-muted">
              <Spinner size="sm" /> Validando tarjeta ficticia…
            </p>
          ) : null}
        </form>

        <div className={isDesktop ? 'sticky top-[92px]' : undefined}>{orderPreview}</div>
      </div>
    </div>
  )
}
