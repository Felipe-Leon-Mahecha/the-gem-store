import type { ReactNode, SVGProps } from 'react'
import { cn } from '../utils/cn'

export type IconName =
  | 'sparkle'
  | 'cart'
  | 'search'
  | 'user'
  | 'home'
  | 'gem'
  | 'receipt'
  | 'gift'
  | 'banner'
  | 'ticket'
  | 'bolt'
  | 'close'
  | 'crown'
  | 'medal'
  | 'chart'
  | 'box'
  | 'store'
  | 'money'
  | 'clock'
  | 'wrench'
  | 'logout'
  | 'check'

const PATHS: Record<IconName, ReactNode> = {
  sparkle: (
    <path d="M12 3.5l1.9 5.1L19 10.5l-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9L12 3.5z" />
  ),
  cart: (
    <>
      <path d="M3 4h2l2.3 10.1a2 2 0 0 0 2 1.6h7.4a2 2 0 0 0 2-1.6L20.5 7H6" />
      <circle cx="9.5" cy="19.5" r="1.4" />
      <circle cx="17.5" cy="19.5" r="1.4" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="M16 16l4.5 4.5" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="3.6" />
      <path d="M4.5 20a7.5 7.5 0 0 1 15 0" />
    </>
  ),
  home: (
    <>
      <path d="M4 10.5 12 4l8 6.5" />
      <path d="M6 9.5V20h12V9.5" />
      <path d="M10 20v-5h4v5" />
    </>
  ),
  gem: (
    <>
      <path d="M7 3h10l4 6-9 12L3 9l4-6z" />
      <path d="M3 9h18" />
      <path d="M7 3l2 6 3 12 3-12 2-6" />
    </>
  ),
  receipt: (
    <>
      <path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3z" />
      <path d="M9 8h6M9 12h6" />
    </>
  ),
  gift: (
    <>
      <rect x="3" y="8" width="18" height="13" rx="1.5" />
      <path d="M3 12h18M12 8v13" />
      <path d="M12 8C9 8 7 7 7 5.5A2.5 2.5 0 0 1 12 5.5 2.5 2.5 0 0 1 17 5.5C17 7 15 8 12 8z" />
    </>
  ),
  banner: (
    <>
      <path d="M5 3v18" />
      <path d="M5 4h14l-3 4 3 4H5" />
    </>
  ),
  ticket: (
    <>
      <path d="M3 9V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a3 3 0 0 0 0 6v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a3 3 0 0 0 0-6z" />
      <path d="M13 5v14" strokeDasharray="2 3" />
    </>
  ),
  bolt: <path d="M13 2 4.5 13.5H11l-1 8.5L19.5 10H13l1-8z" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  crown: (
    <>
      <path d="M3 7l4.5 4L12 4l4.5 7L21 7l-2 12H5L3 7z" />
      <path d="M5 19h14" />
    </>
  ),
  medal: (
    <>
      <circle cx="12" cy="14.5" r="4.5" />
      <path d="M9 10.5 7 3h3.5L12 7l1.5-4H17l-2 7.5" />
    </>
  ),
  chart: (
    <>
      <path d="M4 4v16h16" />
      <path d="M8 17v-5M12.5 17V9M17 17V6" />
    </>
  ),
  box: (
    <>
      <path d="M4 8l8-4 8 4v8l-8 4-8-4V8z" />
      <path d="M4 8l8 4 8-4M12 12v8" />
    </>
  ),
  store: (
    <>
      <path d="M3 9l2-5h14l2 5" />
      <path d="M4 9v11h16V9" />
      <path d="M9 20v-6h6v6" />
    </>
  ),
  money: (
    <>
      <rect x="3" y="6" width="18" height="12" rx="2" />
      <circle cx="12" cy="12" r="2.5" />
      <path d="M6.5 9.5v.01M17.5 14.5v.01" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  wrench: (
    <path d="M14.5 6a3.5 3.5 0 0 0 4.6 4.6l-9.2 9.2a2.1 2.1 0 1 1-3-3l9.2-9.2A3.5 3.5 0 0 1 14.5 6z" />
  ),
  logout: (
    <>
      <path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4" />
      <path d="M9 8l-4 4 4 4" />
      <path d="M5 12h10" />
    </>
  ),
  check: <path d="M5 12.5l4.5 4.5L19 6.5" />,
}

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'name'> {
  name: IconName
  strokeWidth?: number
}

/**
 * Detecta si el consumidor ya fijó el tamaño (p. ej. `h-5 w-5`, `sm:size-4`).
 * Evita que el tamaño base `1em` compita con las utilidades de Tailwind.
 */
function hasExplicitSize(className?: string): boolean {
  if (!className) return false
  return className.split(/\s+/).some((token) => {
    const base = token.slice(token.lastIndexOf(':') + 1)
    return base.startsWith('h-') || base.startsWith('w-') || base.startsWith('size-')
  })
}

/** Icono de línea monocromo. Hereda el color y, si no se indica tamaño, el del texto. */
export function Icon({ name, className, strokeWidth = 1.8, ...rest }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={cn(
        'shrink-0',
        hasExplicitSize(className) ? null : 'h-[1em] w-[1em]',
        className,
      )}
      {...rest}
    >
      {PATHS[name]}
    </svg>
  )
}
