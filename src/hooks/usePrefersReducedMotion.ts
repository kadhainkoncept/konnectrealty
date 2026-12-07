import { useSyncExternalStore } from 'react'

const query = '(prefers-reduced-motion: reduce)'

const subscribe = (notify: () => void) => {
  const mql = window.matchMedia(query)
  mql.addEventListener('change', notify)
  return () => mql.removeEventListener('change', notify)
}

export const usePrefersReducedMotion = () =>
  useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  )
