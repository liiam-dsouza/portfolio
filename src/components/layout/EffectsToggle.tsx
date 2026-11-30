import { setEffects, useEffectsPref } from '@/lib/prefs'
import { useSyncExternalStore } from 'react'

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const subscribe = (cb: () => void) => {
  const mq = matchMedia('(prefers-reduced-motion: reduce)')
  mq.addEventListener('change', cb)
  return () => mq.removeEventListener('change', cb)
}

/** EFFECTS: ON/OFF (§3.5). Reduced-motion always wins; the switch says so. */
export function EffectsToggle() {
  const on = useEffectsPref()
  const osReduced = useSyncExternalStore(subscribe, reduced, () => false)
  return (
    <button
      type="button"
      aria-pressed={on && !osReduced}
      disabled={osReduced}
      title={osReduced ? 'Off because your system prefers reduced motion' : undefined}
      onClick={() => setEffects(!on)}
      className="hover:text-accent disabled:cursor-not-allowed disabled:opacity-70"
    >
      EFFECTS: {on && !osReduced ? 'ON' : 'OFF'}
      {osReduced && ' (REDUCED MOTION)'}
    </button>
  )
}
