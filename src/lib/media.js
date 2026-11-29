import { useSyncExternalStore } from 'react'

export const MOBILE_QUERY = '(max-width: 767.98px)'
export function useMediaQuery(query) {
  return useSyncExternalStore(
    cb => {
      const mq = window.matchMedia(query)
      mq.addEventListener('change', cb)
      return () => mq.removeEventListener('change', cb)
    },
    () => window.matchMedia(query).matches,
    () => false,
  )
}

export const useIsMobile = () => useMediaQuery(MOBILE_QUERY)
