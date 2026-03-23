import { act, renderHook } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { useIsMobile } from '../src/hooks/useIsMobile'
import { useSwipeBack } from '../src/hooks/useSwipeBack'

const touchEvent = (x: number, y: number) => ({
  changedTouches: [{ clientX: x, clientY: y }],
}) as unknown as React.TouchEvent<HTMLElement>

describe('hooks', () => {
  it('tracks media query changes in useIsMobile', () => {
    let matches = true
    const listeners = new Set<(event: MediaQueryListEvent) => void>()

    vi.spyOn(window, 'matchMedia').mockImplementation(
      () =>
        ({
          get matches() {
            return matches
          },
          media: '(max-width: 1024px)',
          onchange: null,
          addListener: (listener: (event: MediaQueryListEvent) => void) => listeners.add(listener),
          removeListener: (listener: (event: MediaQueryListEvent) => void) => listeners.delete(listener),
          addEventListener: (_type: string, listener: EventListenerOrEventListenerObject) => {
            if (typeof listener === 'function') {
              listeners.add(listener as (event: MediaQueryListEvent) => void)
            }
          },
          removeEventListener: (_type: string, listener: EventListenerOrEventListenerObject) => {
            if (typeof listener === 'function') {
              listeners.delete(listener as (event: MediaQueryListEvent) => void)
            }
          },
          dispatchEvent: () => true,
        }) as MediaQueryList,
    )

    const { result } = renderHook(() => useIsMobile())
    expect(result.current).toBe(true)

    act(() => {
      matches = false
      listeners.forEach((listener) => listener({ matches } as MediaQueryListEvent))
    })

    expect(result.current).toBe(false)
  })

  it('calls onBack only for valid swipe in useSwipeBack', () => {
    const onBack = vi.fn()
    const { result } = renderHook(() => useSwipeBack({ enabled: true, onBack }))

    act(() => {
      result.current.onTouchStart(touchEvent(10, 100))
      result.current.onTouchEnd(touchEvent(110, 120))
    })
    expect(onBack).toHaveBeenCalledTimes(1)

    const blocked = vi.fn()
    const { result: blockedResult } = renderHook(() =>
      useSwipeBack({ enabled: true, onBack: blocked, minDistance: 80, maxVerticalDelta: 10, edgeThreshold: 20 }),
    )

    act(() => {
      blockedResult.current.onTouchStart(touchEvent(50, 10))
      blockedResult.current.onTouchEnd(touchEvent(100, 50))
    })
    expect(blocked).not.toHaveBeenCalled()
  })
})
