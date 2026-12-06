import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useDebounce } from '../shared/hooks/useDebounce'
import { Icon } from '../shared/components/Icon'
import { cn } from '../shared/utils/cn'

export interface HeaderSearchProps {
  className?: string
  autoFocus?: boolean
  placeholder?: string
}

export function HeaderSearch({
  className,
  autoFocus = false,
  placeholder = 'Buscar banners y pases…',
}: HeaderSearchProps) {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const [query, setQuery] = useState(() => searchParams.get('q') ?? '')
  const debounced = useDebounce(query, 300)
  const currentQuery = searchParams.get('q') ?? ''

  useEffect(() => {
    const next = debounced.trim()
    if (next === currentQuery) return
    navigate(next ? `/?q=${encodeURIComponent(next)}` : '/', { replace: true })
  }, [debounced, currentQuery, navigate])

  return (
    <div className={cn('relative', className)}>
      <Icon
        name="search"
        className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 opacity-70"
      />
      <input
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder={placeholder}
        aria-label="Buscar productos"
        autoFocus={autoFocus}
        className="focus-ring min-h-11 w-full rounded-pill border border-line bg-surface pl-10 pr-4 text-content placeholder:text-content-muted/60"
      />
    </div>
  )
}
