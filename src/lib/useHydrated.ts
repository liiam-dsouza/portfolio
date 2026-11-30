import { useSyncExternalStore } from 'react'

const noop = () => () => {}
/** false during SSR and hydration, true afterwards. Use for client-only values without hydration mismatches. */
export const useHydrated = () =>
  useSyncExternalStore(
    noop,
    () => true,
    () => false,
  )
