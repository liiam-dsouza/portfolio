import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { Slot } from 'radix-ui'
import { cn } from '@/lib/utils'

// Restyled to BRIEF §3.3: radius 0, 2px strong borders, hard offset shadow, mono uppercase.
const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 font-mono text-sm font-bold uppercase tracking-wide whitespace-nowrap transition-[transform,box-shadow,color,background-color] duration-150 ease-out disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          'border-2 border-border-strong bg-accent text-on-accent shadow-hard hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-hard-lg active:translate-x-0 active:translate-y-0 active:shadow-none',
        outline:
          'border-2 border-border-strong bg-bg text-ink hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-hard',
        secondary: 'border-2 border-border-strong bg-ink text-bg hover:bg-accent hover:text-on-accent',
        ghost: 'text-ink hover:bg-surface hover:text-accent',
        link: 'border-b-2 border-accent px-0 text-ink hover:text-accent',
        destructive: 'border-2 border-destructive text-destructive hover:bg-destructive hover:text-bg',
      },
      size: {
        default: 'h-10 px-5',
        xs: 'h-6 gap-1 px-2 text-[11px]',
        sm: 'h-8 gap-1.5 px-3 text-xs',
        lg: 'h-12 px-7 text-base',
        icon: 'size-10',
        'icon-xs': 'size-6',
        'icon-sm': 'size-8',
        'icon-lg': 'size-12',
      },
    },
    compoundVariants: [{ variant: 'link', className: 'h-auto px-0 pb-0.5' }],
    defaultVariants: { variant: 'default', size: 'default' },
  },
)

function Button({
  className,
  variant = 'default',
  size = 'default',
  asChild = false,
  ...props
}: React.ComponentProps<'button'> & VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : 'button'
  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
