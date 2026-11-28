import { useEffect, useState } from 'react'

/** Devuelve el valor retrasado `delay` ms; por defecto 300 ms (búsqueda). */
export function useDebounce<T>(value: T, delay = 300): T {
  const [debounced, setDebounced] = useState<T>(value)

  useEffect(() => {
    const timeout = window.setTimeout(() => setDebounced(value), delay)
    return () => window.clearTimeout(timeout)
  }, [value, delay])

  return debounced
}
