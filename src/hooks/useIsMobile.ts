import { useEffect, useState } from 'react'

const MOBILE_WIDTH = 1024

export const useIsMobile = (): boolean => {
  const getValue = () => window.matchMedia(`(max-width: ${MOBILE_WIDTH}px)`).matches
  const [isMobile, setIsMobile] = useState(getValue)

  useEffect(() => {
    const mediaQuery = window.matchMedia(`(max-width: ${MOBILE_WIDTH}px)`)
    const handleChange = () => setIsMobile(mediaQuery.matches)

    mediaQuery.addEventListener('change', handleChange)

    return () => {
      mediaQuery.removeEventListener('change', handleChange)
    }
  }, [])

  return isMobile
}
