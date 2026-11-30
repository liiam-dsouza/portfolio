import { useEffect, useState, type ReactNode } from 'react'
import { copyText } from '@/lib/clipboard'
import { cn } from '@/lib/utils'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'

type Props = { value: string; what: string; children: ReactNode; className?: string }

/** Click-to-copy text (§7): accent on hover, swaps to COPIED ✓ for ~1.5s, announced politely. */
export function CopyButton({ value, what, children, className }: Props) {
  const [copied, setCopied] = useState(false)
  const [announce, setAnnounce] = useState('')

  useEffect(() => {
    if (!copied) return
    const t = setTimeout(() => {
      setCopied(false)
      setAnnounce('')
    }, 1500)
    return () => clearTimeout(t)
  }, [copied])

  async function onClick() {
    const ok = await copyText(value)
    setAnnounce(ok ? `${what} copied to clipboard` : `Couldn't copy ${what}`)
    setCopied(ok)
  }

  return (
    <>
      <Tooltip>
        <TooltipTrigger asChild>
          <button
            type="button"
            onClick={onClick}
            className={cn(
              'cursor-copy transition-colors hover:text-accent focus-visible:text-accent',
              className,
            )}
          >
            {copied ? 'COPIED ✓' : children}
          </button>
        </TooltipTrigger>
        <TooltipContent>click to copy</TooltipContent>
      </Tooltip>
      <span aria-live="polite" className="sr-only">
        {announce}
      </span>
    </>
  )
}
