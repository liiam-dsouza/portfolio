import { lazy, Suspense } from 'react'
import { useSeen } from '@/lib/ui'
import { useShortcuts } from '@/lib/shortcuts'
import { BootScreen } from './BootScreen'

const CommandPalette = lazy(() => import('./CommandPalette'))
const HelpOverlay = lazy(() => import('./HelpOverlay'))
const TerminalDrawer = lazy(() => import('./TerminalDrawer'))

export function Overlays() {
  useShortcuts()
  // Each overlay's code loads only after it's first opened (keeps first-load JS lean).
  const palette = useSeen('palette')
  const help = useSeen('help')
  const terminal = useSeen('terminal')
  return (
    <>
      <BootScreen />
      <Suspense fallback={null}>
        {palette && <CommandPalette />}
        {help && <HelpOverlay />}
        {terminal && <TerminalDrawer />}
      </Suspense>
    </>
  )
}
