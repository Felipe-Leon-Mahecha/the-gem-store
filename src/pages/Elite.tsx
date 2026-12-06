import { Link } from 'react-router-dom'
import { useAuth } from '../features/auth/hooks/useAuth'
import { CrystalsBalance } from '../features/auth/components/CrystalsBalance'
import {
  ELITE_LEVELS,
  getEliteProgress,
} from '../features/elite/utils/levels'
import { LinkButton } from '../shared/components/LinkButton'
import { Icon } from '../shared/components/Icon'
import { PageLoader } from '../shared/components/PageLoader'
import { cn } from '../shared/utils/cn'

export default function Elite() {
  const { user, status } = useAuth()

  if (status === 'loading') return <PageLoader label="Cargando club Elite…" />

  const progress = user ? getEliteProgress(user.crystals) : null
  const currentLevelId = progress?.level.id ?? null

  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-panel border border-accent-gold/30 bg-gradient-to-br from-[#2a2210] via-surface to-[#1a1030] p-6 shadow-glow-gold sm:p-8">
        <span className="font-display text-[11px] font-extrabold uppercase tracking-[0.24em] text-accent-gold">
          THE GEM Elite
        </span>
        <h1 className="mt-2 max-w-2xl text-3xl font-extrabold leading-tight sm:text-4xl">
          Sube de nivel con tus cristales de fidelidad
        </h1>
        <p className="mt-2 max-w-xl text-content-muted">
          Cada compra suma <b className="text-accent-gold">10 cristales por cada 1.00</b>{' '}
          gastado. Los cristales no se compran: se ganan dentro de la tienda y
          desbloquean insignias y marcos para tu perfil.
        </p>

        {user && progress ? (
          <div className="mt-6 rounded-card border border-line bg-base/50 p-4 backdrop-blur">
            <div className="flex flex-wrap items-center gap-3">
              <span
                aria-hidden="true"
                className="grid h-14 w-14 place-items-center rounded-full border border-line bg-surface-2 text-2xl"
              >
                <Icon name={progress.level.icon} className="h-7 w-7" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold uppercase tracking-widest text-content-muted">
                  Tu nivel actual
                </p>
                <p className={cn('font-display text-xl font-extrabold', progress.level.textClass)}>
                  {progress.level.name}
                </p>
              </div>
              <CrystalsBalance value={user.crystals} />
            </div>

            <div className="mt-4">
              {progress.next ? (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                    <span className="text-content-muted">
                      Faltan{' '}
                      <b className="text-content">{progress.missing} cristales</b> para{' '}
                      <b className={progress.next.textClass}>{progress.next.name}</b>
                    </span>
                    <span className="font-display text-xs font-bold text-content-muted">
                      {progress.percent}%
                    </span>
                  </div>
                  <div
                    role="progressbar"
                    aria-label={`Progreso hacia el nivel ${progress.next.name}`}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={progress.percent}
                    className="mt-2 h-2.5 overflow-hidden rounded-pill bg-surface-2"
                  >
                    <div
                      className="h-full rounded-pill bg-gradient-to-r from-accent-cyan to-accent-lime"
                      style={{ width: `${progress.percent}%` }}
                    />
                  </div>
                </>
              ) : (
                <p className="text-sm font-bold text-accent-purple">
                  ¡Nivel máximo alcanzado! Eres parte de la realeza de THE GEM.
                </p>
              )}
            </div>
          </div>
        ) : (
          <div className="mt-6 flex flex-wrap gap-2">
            <LinkButton to="/login" variant="gold">
              Iniciar sesión
            </LinkButton>
            <LinkButton to="/register" variant="secondary">
              Crear cuenta
            </LinkButton>
          </div>
        )}
      </section>

      <section aria-label="Niveles Elite">
        <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-xl font-extrabold">Niveles Elite</h2>
            <p className="text-sm text-content-muted">
              Tu nivel se calcula automáticamente con los cristales acumulados.
            </p>
          </div>
          {user ? (
            <Link
              to="/profile"
              className="focus-ring rounded text-sm font-bold text-accent-cyan hover:underline"
            >
              Ver mi perfil →
            </Link>
          ) : null}
        </div>

        <ol className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {ELITE_LEVELS.map((level) => {
            const isCurrent = level.id === currentLevelId
            return (
              <li
                key={level.id}
                className={cn(
                  'rounded-card border bg-gradient-to-br p-4',
                  level.borderClass,
                  level.gradientClass,
                  isCurrent && 'ring-2 ring-accent-lime/70',
                )}
              >
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-line bg-base/60 text-2xl"
                  >
                    <Icon name={level.icon} className="h-6 w-6" />
                  </span>
                  <div className="min-w-0">
                    <p className={cn('font-display text-lg font-extrabold', level.textClass)}>
                      {level.name}
                    </p>
                    <p className="text-xs text-content-muted">
                      {level.minCrystals === 0
                        ? 'Desde tu primera compra'
                        : `${level.minCrystals.toLocaleString('es-CO')} cristales`}
                    </p>
                  </div>
                  {isCurrent ? (
                    <span className="ml-auto rounded-pill bg-accent-lime px-2 py-0.5 font-display text-[10px] font-extrabold uppercase tracking-wider text-[#0a1400]">
                      Actual
                    </span>
                  ) : null}
                </div>
                <ul className="mt-3 space-y-1 text-sm text-content-muted">
                  {level.perks.map((perk) => (
                    <li key={perk} className="flex items-start gap-2">
                      <Icon
                        name="sparkle"
                        className="mt-0.5 h-3.5 w-3.5 text-accent-lime"
                      />
                      {perk}
                    </li>
                  ))}
                </ul>
              </li>
            )
          })}
        </ol>
      </section>

      <section className="rounded-card border border-line bg-surface p-5" aria-label="Cómo ganar cristales">
        <h2 className="text-lg font-extrabold">¿Cómo gano cristales?</h2>
        <ul className="mt-3 grid gap-3 sm:grid-cols-3">
          <li className="rounded-lg border border-line bg-surface-2 p-3">
            <p className="font-display text-sm font-extrabold text-accent-cyan">Compra</p>
            <p className="mt-1 text-sm text-content-muted">
              Sumas 10 cristales por cada 1.00 gastado, sin importar la categoría.
            </p>
          </li>
          <li className="rounded-lg border border-line bg-surface-2 p-3">
            <p className="font-display text-sm font-extrabold text-accent-gold">Vuelve</p>
            <p className="mt-1 text-sm text-content-muted">
              Entra a tu perfil y reclama el regalo diario cuando esté disponible.
            </p>
          </li>
          <li className="rounded-lg border border-line bg-surface-2 p-3">
            <p className="font-display text-sm font-extrabold text-accent-purple">Colecciona</p>
            <p className="mt-1 text-sm text-content-muted">
              Los cristales son permanentes: nunca se gastan, solo suben de nivel.
            </p>
          </li>
        </ul>
        <div className="mt-4">
          <LinkButton to="/" variant="primary">
            Explorar la tienda
          </LinkButton>
        </div>
      </section>
    </div>
  )
}
