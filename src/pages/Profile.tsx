import { Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../features/auth/hooks/useAuth'
import { CrystalsBalance } from '../features/auth/components/CrystalsBalance'
import { DailyGiftCard } from '../features/rewards/components/DailyGiftCard'
import { useToast } from '../shared/hooks/useToast'
import { Button } from '../shared/components/Button'
import { PageLoader } from '../shared/components/PageLoader'

export default function Profile() {
  const { user, role, status, logout } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()

  if (status === 'loading') return <PageLoader label="Cargando perfil…" />

  if (!user) return <Navigate to="/login" replace />

  const handleLogout = async () => {
    await logout()
    showToast('Sesión cerrada. ¡Vuelve pronto!', 'info')
    navigate('/')
  }

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <h1 className="text-2xl font-extrabold">Mi perfil</h1>

      <div className="rounded-panel border border-line bg-surface p-5">
        <div className="flex items-center gap-4">
          <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-gradient-to-br from-accent-cyan to-accent-purple font-display text-2xl font-extrabold text-[#061018]">
            {user.displayName.charAt(0).toUpperCase()}
          </span>
          <div className="min-w-0">
            <p className="truncate text-xl font-extrabold">{user.displayName}</p>
            <p className="truncate text-sm text-content-muted">{user.email}</p>
            <span className="mt-1 inline-block rounded-pill border border-line px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-content-muted">
              {role === 'admin' ? 'Administrador' : 'Cliente'}
            </span>
          </div>
        </div>

        <div className="mt-5 rounded-card border border-accent-gold/40 bg-gradient-to-br from-[#2a2210] to-surface p-4">
          <p className="font-display text-[11px] font-extrabold uppercase tracking-widest text-accent-gold">
            Cristales acumulados
          </p>
          <div className="mt-1 flex items-end justify-between gap-2">
            <CrystalsBalance value={user.crystals} className="border-0 bg-transparent px-0 text-2xl" />
            <p className="text-right text-xs text-content-muted">
              Ganas 10 cristales por cada 1.00 gastado.
            </p>
          </div>
        </div>

        <div className="mt-3">
          <DailyGiftCard />
        </div>

        <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
          <div className="rounded-lg border border-line bg-surface-2 p-3">
            <dt className="text-xs uppercase tracking-widest text-content-muted">ID de cuenta</dt>
            <dd className="mt-0.5 truncate font-mono text-xs">{user.uid}</dd>
          </div>
          <div className="rounded-lg border border-line bg-surface-2 p-3">
            <dt className="text-xs uppercase tracking-widest text-content-muted">Rol</dt>
            <dd className="mt-0.5 font-bold">{role}</dd>
          </div>
        </dl>
      </div>

      <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
        <Button variant="secondary" fullWidth onClick={() => navigate('/orders')}>
          Mis órdenes
        </Button>
        <Button variant="secondary" fullWidth onClick={() => navigate('/elite')}>
          Mi nivel Elite
        </Button>
        {role === 'admin' ? (
          <Button variant="gold" fullWidth onClick={() => navigate('/admin')}>
            Ir al panel admin
          </Button>
        ) : null}
        <Button variant="danger" fullWidth onClick={handleLogout}>
          Cerrar sesión
        </Button>
      </div>

      <p className="text-center text-xs text-content-muted">
        Cuenta demo con datos mock. Se reemplazará por Firebase Auth.
      </p>
    </div>
  )
}
