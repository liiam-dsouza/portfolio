import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { goShortcuts, otherShortcuts } from '@/lib/shortcuts'
import { setOpen, setShortcuts, useOpen, useShortcutsEnabled } from '@/lib/ui'

/** `?` overlay: every shortcut, plus an on/off switch (§8.2, §11 disable-able). */
export default function HelpOverlay() {
  const open = useOpen('help')
  const enabled = useShortcutsEnabled()
  const row = (keys: string, label: string) => (
    <div key={keys} className="flex items-center justify-between gap-4 border-b border-border-subtle py-1.5">
      <dt>{label}</dt>
      <dd>
        <kbd className="border border-border-strong px-1.5 py-0.5 text-xs font-bold">{keys}</kbd>
      </dd>
    </div>
  )
  return (
    <Dialog open={open} onOpenChange={(o) => setOpen('help', o)}>
      <DialogContent className="sm:max-w-2xl">
        <DialogTitle>KEYBOARD_SHORTCUTS</DialogTitle>
        <DialogDescription className="text-xs text-muted">
          Shortcuts are ignored while you type in a field.
        </DialogDescription>
        <div className="grid gap-x-10 text-sm sm:grid-cols-2">
          <dl>{goShortcuts.map((g) => row(`g ${g.key}`, `go to ${g.label}`))}</dl>
          <dl>{otherShortcuts.map((s) => row(s.keys, s.label))}</dl>
        </div>
        <button
          type="button"
          aria-pressed={enabled}
          onClick={() => setShortcuts(!enabled)}
          className="w-fit border-2 border-border-strong px-3 py-1.5 text-xs font-bold hover:bg-ink hover:text-bg"
        >
          SHORTCUTS: {enabled ? 'ON' : 'OFF'}
        </button>
      </DialogContent>
    </Dialog>
  )
}
