import type { ReactNode } from 'react'
import { useCopy } from '@/lib/useCopy'
import { cn } from '@/lib/utils'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'

type Props = { value: string; what: string; children: ReactNode; className?: string }

/** Click-to-copy text (§7): accent on hover, swaps to COPIED ✓ for ~1.5s, announced politely. */
export function CopyButton({ value, what, children, className }: Props) {
  const { copied, announce, copy } = useCopy(what)
  return (
    <>
      <Tooltip>
        <TooltipTrigger asChild>
          <button
            type="button"
            onClick={() => copy(value)}
            className={cn(
              'inline-grid cursor-copy transition-colors hover:text-accent focus-visible:text-accent',
              className,
            )}
          >
            {/* Both labels share one grid cell so the width never changes (no reflow/wrap jump). */}
            <span className={cn('col-start-1 row-start-1', copied && 'invisible')}>{children}</span>
            <span className={cn('col-start-1 row-start-1', !copied && 'invisible')}>COPIED ✓</span>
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
