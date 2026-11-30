import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { Slot } from 'radix-ui'
import { cn } from '@/lib/utils'

// Outlined mono rectangles (§3.3). Only use badges whose claim is true and data-driven.
const badgeVariants = cva(
  'inline-flex w-fit shrink-0 items-center gap-1 border px-2 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider whitespace-nowrap [&>svg]:size-3',
  {
    variants: {
      variant: {
        default: 'border-border-strong bg-ink text-bg',
        accent: 'border-accent text-accent',
        outline: 'border-border-strong text-ink',
        muted: 'border-border-subtle text-muted',
        sample: 'border-dashed border-[#92400e] text-[#92400e] dark:border-[#fbbf24] dark:text-[#fbbf24]',
      },
    },
    defaultVariants: { variant: 'default' },
  },
)

function Badge({
  className,
  variant = 'default',
  asChild = false,
  ...props
}: React.ComponentProps<'span'> & VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : 'span'
  return <Comp data-slot="badge" className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { Badge, badgeVariants }
