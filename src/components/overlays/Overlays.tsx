import { lazy, Suspense, useEffect, useState } from 'react'
import { useSeen } from '@/lib/ui'
import { useShortcuts } from '@/lib/shortcuts'
import { BootScreen } from './BootScreen'

const CommandPalette = lazy(() => import('./CommandPalette'))
const HelpOverlay = lazy(() => import('./HelpOverlay'))
const TerminalDrawer = lazy(() => import('./TerminalDrawer'))
const EggsLayer = lazy(() => import('@/eggs/EggsLayer'))

export function Overlays() {
  useShortcuts()
  // Each overlay's code loads only after it's first opened (keeps first-load JS lean).
  const palette = useSeen('palette')
  const help = useSeen('help')
  const terminal = useSeen('terminal')
  // Easter eggs + toaster load when the browser is idle (or as soon as the palette needs a toast).
  const [idle, setIdle] = useState(false)
  useEffect(() => {
    const ric = window.requestIdleCallback ?? ((cb: () => void) => setTimeout(cb, 1500))
    ric(() => setIdle(true))
  }, [])
  return (
    <>
      <BootScreen />
      <Suspense fallback={null}>
        {palette && <CommandPalette />}
        {help && <HelpOverlay />}
        {terminal && <TerminalDrawer />}
        {(idle || palette) && <EggsLayer />}
      </Suspense>
    </>
  )
}
