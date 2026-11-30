import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Terminal } from '@/terminal/Terminal'
import { setOpen, useOpen } from '@/lib/ui'

/** Docked terminal (` to toggle). A non-modal region: Tab moves out normally, Esc closes. */
export default function TerminalDrawer() {
  const open = useOpen('terminal')
  const returnTo = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (open) returnTo.current = document.activeElement as HTMLElement | null
    else returnTo.current?.focus?.()
  }, [open])

  if (!open) return null
  const close = () => setOpen('terminal', false)
  return (
    <section
      aria-label="Terminal"
      className="fixed inset-x-0 bottom-0 z-40 flex h-[min(55vh,28rem)] flex-col border-t-2 border-border-strong bg-bg shadow-[0_-4px_0_var(--ink)]"
    >
      <div className="flex items-center justify-between border-b border-border-subtle px-4 py-1.5 text-xs font-bold">
        <span className="text-muted">~/terminal // ESC TO CLOSE</span>
        <div className="flex items-center gap-4">
          <Link to="/terminal" onClick={close} className="hover:text-accent">
            FULLSCREEN
          </Link>
          <button type="button" onClick={close} aria-label="Close terminal" className="hover:text-accent">
            <X className="size-4" />
          </button>
        </div>
      </div>
      <Terminal mode="drawer" onEscape={close} />
    </section>
  )
}
