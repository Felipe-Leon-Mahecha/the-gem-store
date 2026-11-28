import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach, beforeEach, vi } from 'vitest'
import { resetMockDb, setMockLatency } from '../mocks'

/** Polyfill de matchMedia para useMediaQuery en jsdom. */
if (typeof window.matchMedia !== 'function') {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: (query: string) =>
      ({
        matches: false,
        media: query,
        onchange: null,
        addListener: () => undefined,
        removeListener: () => undefined,
        addEventListener: () => undefined,
        removeEventListener: () => undefined,
        dispatchEvent: () => false,
      }) as MediaQueryList,
  })
}

beforeEach(() => {
  setMockLatency(0)
  resetMockDb()
  Object.defineProperty(window, 'scrollTo', { writable: true, value: vi.fn() })
  Object.defineProperty(Element.prototype, 'scrollBy', {
    writable: true,
    value: vi.fn(),
  })
})

afterEach(() => {
  cleanup()
})
