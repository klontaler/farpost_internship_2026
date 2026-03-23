import '@testing-library/jest-dom/vitest'
import { afterEach, beforeEach, vi } from 'vitest'
import { cleanup } from '@testing-library/react'

type MatchMediaListener = (event: MediaQueryListEvent) => void

const listeners = new Set<MatchMediaListener>()
const mediaQueryList: MediaQueryList = {
  matches: false,
  media: '(max-width: 1024px)',
  onchange: null,
  addListener: (listener: MatchMediaListener) => listeners.add(listener),
  removeListener: (listener: MatchMediaListener) => listeners.delete(listener),
  addEventListener: (_type: string, listener: EventListener | ((this: MediaQueryList, ev: MediaQueryListEvent) => any) | null) => {
    if (typeof listener === 'function') {
      listeners.add(listener as MatchMediaListener)
    }
  },
  removeEventListener: (_type: string, listener: EventListener | ((this: MediaQueryList, ev: MediaQueryListEvent) => any) | null) => {
    if (typeof listener === 'function') {
      listeners.delete(listener as MatchMediaListener)
    }
  },
  dispatchEvent: () => true,
}

beforeEach(() => {
  cleanup()
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn(() => mediaQueryList),
  })
})

afterEach(() => {
  cleanup()
  listeners.clear()
  vi.restoreAllMocks()
})
