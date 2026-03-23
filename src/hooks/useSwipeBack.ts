import { useRef } from 'react'
import type { TouchEvent } from 'react'

interface UseSwipeBackParams {
  enabled: boolean
  onBack: () => void
  minDistance?: number
  maxVerticalDelta?: number
  edgeThreshold?: number
}

interface SwipeHandlers {
  onTouchStart: (event: TouchEvent<HTMLElement>) => void
  onTouchEnd: (event: TouchEvent<HTMLElement>) => void
}

export const useSwipeBack = ({
  enabled,
  onBack,
  minDistance = 70,
  maxVerticalDelta = 48,
  edgeThreshold = 40,
}: UseSwipeBackParams): SwipeHandlers => {
  const touchStartXRef = useRef(0)
  const touchStartYRef = useRef(0)

  const onTouchStart = (event: TouchEvent<HTMLElement>) => {
    const touch = event.changedTouches[0]
    touchStartXRef.current = touch.clientX
    touchStartYRef.current = touch.clientY
  }

  const onTouchEnd = (event: TouchEvent<HTMLElement>) => {
    if (!enabled) {
      return
    }

    const touch = event.changedTouches[0]
    const deltaX = touch.clientX - touchStartXRef.current
    const deltaY = Math.abs(touch.clientY - touchStartYRef.current)

    if (
      deltaX >= minDistance && 
      deltaY <= maxVerticalDelta &&
      touchStartXRef.current <= edgeThreshold) {
      onBack()
    }
  }

  return {
    onTouchStart,
    onTouchEnd,
  }
}
