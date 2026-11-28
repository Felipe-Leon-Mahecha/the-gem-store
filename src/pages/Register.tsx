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
  validateRegister,
  type FieldErrors,
  type RegisterValues,
} from '../shared/utils/validators'
import { readFromState, resolveRedirect } from '../routes/authRedirect'

const EMPTY_FORM: RegisterValues = {
  displayName: '',
  email: '',
  password: '',
  confirmPassword: '',
}

export default function Register() {
  const { status, user, register } = useAuth()
  const { showToast } = useToast()
  const location = useLocation()
  const from = readFromState(location.state)

  const [values, setValues] = useState<RegisterValues>(EMPTY_FORM)
  const [errors, setErrors] = useState<FieldErrors<keyof RegisterValues>>({})
  const [formError, setFormError] = useState<string | null>(null)
  const [processing, setProcessing] = useState(false)

  if (status === 'loading') return <PageLoader label="Restaurando sesión…" />
  if (status === 'authenticated' && user) {
    return <Navigate to={resolveRedirect(from, user.role)} replace />
  }

  const setField = (field: keyof RegisterValues, value: string) => {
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
    const nextErrors = validateRegister(values)
    setErrors(nextErrors)
    if (hasErrors(nextErrors)) return

    setProcessing(true)
    setFormError(null)
    try {
      await register({
        displayName: values.displayName,
        email: values.email,
        password: values.password,
      })
      showToast('¡Cuenta creada! Ya puedes comprar.')
    } catch (cause) {
      setFormError(getErrorMessage(cause, 'No pudimos crear tu cuenta.'))
    } finally {
      setProcessing(false)
    }
  }

  return (
    <AuthShell
      title="Crear cuenta"
      subtitle="Regístrate como cliente y empieza a coleccionar."
      footer={
        <>
          ¿Ya tienes cuenta?{' '}
          <Link
            to="/login"
            state={location.state}
            className="focus-ring rounded font-bold text-accent-cyan hover:underline"
          >
            Iniciar sesión
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-3">
        <Input
          label="Nombre"
          name="displayName"
          autoComplete="name"
          value={values.displayName}
          error={errors.displayName}
          onChange={(event) => setField('displayName', event.target.value)}
          placeholder="Tu nombre en el juego"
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
        <Input
          label="Contraseña"
          name="password"
          type="password"
          autoComplete="new-password"
          value={values.password}
          error={errors.password}
          onChange={(event) => setField('password', event.target.value)}
          placeholder="Mínimo 6 caracteres"
        />
        <Input
          label="Confirmar contraseña"
          name="confirmPassword"
          type="password"
          autoComplete="new-password"
          value={values.confirmPassword}
          error={errors.confirmPassword}
          onChange={(event) => setField('confirmPassword', event.target.value)}
          placeholder="Repite tu contraseña"
        />

        {formError ? (
          <p role="alert" className="rounded-lg border border-accent-red/50 bg-accent-red/10 px-3 py-2 text-sm font-semibold text-accent-red">
            {formError}
          </p>
        ) : null}

        <Button type="submit" variant="primary" size="lg" fullWidth loading={processing}>
          Crear cuenta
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
      </form>
    </AuthShell>
  )
}
