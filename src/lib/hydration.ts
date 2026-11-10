import { useSyncExternalStore } from 'react'

const subscribe = () => () => undefined

const TODAY = new Date()
const BUILD_DATE = new Date(import.meta.env.VITE_BUILD_TIME as string)

export function getBrowserPath() {
  if (typeof window === 'undefined') return '/'

  // Static hosting serves /projects/ and /projects from the same file
  return window.location.pathname.replace(/\/+$/, '') || '/'
}

// False while prerendering and hydrating, true afterwards
export function useIsBrowser() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  )
}

// The build date while prerendering and hydrating so the HTML matches, then today
export function useToday() {
  return useSyncExternalStore(
    subscribe,
    () => TODAY,
    () => BUILD_DATE
  )
}
