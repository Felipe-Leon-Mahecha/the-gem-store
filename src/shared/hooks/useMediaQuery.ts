import { useEffect, useState } from 'react'

function getMatches(query: string): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false
  }
  return window.matchMedia(query).matches
}

interface MediaQueryState {
  query: string
  matches: boolean
}

/** Media query reactiva. En SSR o jsdom sin matchMedia devuelve false. */
export function useMediaQuery(query: string): boolean {
  const [state, setState] = useState<MediaQueryState>(() => ({
    query,
    matches: getMatches(query),
  }))

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return
    }

    const mediaQuery = window.matchMedia(query)
    const handleChange = (event: MediaQueryListEvent) => {
      setState({ query, matches: event.matches })
    }

    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [query])

  // Si la query cambió, se evalúa al vuelo sin esperar al evento.
  return state.query === query ? state.matches : getMatches(query)
}

/** Breakpoint único de la app: >=1024px es escritorio. */
export function useIsDesktop(): boolean {
  return useMediaQuery('(min-width: 1024px)')
}
