import { useState, type FormEvent } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../features/auth/hooks/useAuth'
import { AuthShell } from '../layouts/AuthShell'
import { Button } from '../shared/components/Button'
import { Input } from '../shared/components/Input'
import { PageLoader } from '../shared/components/PageLoader'
import { useToast } from '../shared/hooks/useToast'
import { getErrorMessage } from '../shared/utils/errors'
import {
  hasErrors,
  validateLogin,
  type FieldErrors,
  type LoginValues,
} from '../shared/utils/validators'
import { readFromState, resolveRedirect } from '../routes/authRedirect'

const DEMO_ACCOUNTS: Array<{ label: string; email: string; password: string }> = [
  { label: 'Cliente demo', email: 'jugador@thegem.demo', password: 'gem123' },
  { label: 'Admin demo', email: 'admin@thegem.demo', password: 'admin123' },
]

export default function Login() {
  const { status, user, login } = useAuth()
  const { showToast } = useToast()
  const location = useLocation()
  const from = readFromState(location.state)

  const [values, setValues] = useState<LoginValues>({ email: '', password: '' })
  const [errors, setErrors] = useState<FieldErrors<keyof LoginValues>>({})
  const [formError, setFormError] = useState<string | null>(null)
  const [processing, setProcessing] = useState(false)

  if (status === 'loading') return <PageLoader label="Restaurando sesión…" />
  if (status === 'authenticated' && user) {
    return <Navigate to={resolveRedirect(from, user.role)} replace />
  }

  const setField = (field: keyof LoginValues, value: string) => {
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
    const nextErrors = validateLogin(values)
    setErrors(nextErrors)
    if (hasErrors(nextErrors)) return

    setProcessing(true)
    setFormError(null)
    try {
      await login(values)
      showToast('¡Bienvenido de vuelta!')
    } catch (cause) {
      setFormError(getErrorMessage(cause, 'No pudimos iniciar sesión.'))
    } finally {
      setProcessing(false)
    }
  }

  return (
    <AuthShell
      title="Iniciar sesión"
      subtitle="Entra para comprar, ver tus órdenes y sumar cristales."
      footer={
        <>
          ¿No tienes cuenta?{' '}
          <Link
            to="/register"
            state={location.state}
            className="focus-ring rounded font-bold text-accent-cyan hover:underline"
          >
            Crear cuenta
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-3">
        <Input
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          value={values.email}
          error={errors.email}
          onChange={(event) => setField('email', event.target.value)}
          placeholder="jugador@thegem.demo"
        />
        <Input
          label="Contraseña"
          name="password"
          type="password"
          autoComplete="current-password"
          value={values.password}
          error={errors.password}
          onChange={(event) => setField('password', event.target.value)}
          placeholder="••••••"
        />

        {formError ? (
          <p role="alert" className="rounded-lg border border-accent-red/50 bg-accent-red/10 px-3 py-2 text-sm font-semibold text-accent-red">
            {formError}
          </p>
        ) : null}

        <Button type="submit" variant="primary" size="lg" fullWidth loading={processing}>
          Entrar
        </Button>

        <div className="flex items-center gap-3 py-1 text-xs uppercase tracking-widest text-content-muted">
          <span className="h-px flex-1 bg-line" />o<span className="h-px flex-1 bg-line" />
        </div>

        <Button
          type="button"
          variant="secondary"
          fullWidth
          onClick={() =>
            showToast('El acceso con Google se habilitará al integrar Firebase.', 'info')
          }
          leftIcon={<span aria-hidden="true">G</span>}
        >
          Continuar con Google
        </Button>

        <div className="rounded-xl border border-dashed border-line-2 bg-base/60 p-3">
          <p className="text-xs font-bold uppercase tracking-widest text-content-muted">
            Cuentas demo temporales
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {DEMO_ACCOUNTS.map((account) => (
              <Button
                key={account.email}
                type="button"
                size="sm"
                variant="ghost"
                onClick={() => {
                  setValues({ email: account.email, password: account.password })
                  setErrors({})
                  setFormError(null)
                }}
              >
                {account.label}
              </Button>
            ))}
          </div>
        </div>
      </form>
    </AuthShell>
  )
}
