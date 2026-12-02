/**
 * Components available inside every MDX file (projects, writing, garden, workshops).
 * All are optional: a writeup made of plain Markdown renders fine.
 */
import { useRef, type ComponentProps, type ReactNode } from 'react'
import { Copy, Link2 } from 'lucide-react'
import { useCopy } from '@/lib/useCopy'
import { cn } from '@/lib/utils'

/** Every fenced code block: bordered, transparent, COPY_CODE button. */
function Pre({ className, ...props }: ComponentProps<'pre'>) {
  const ref = useRef<HTMLPreElement>(null)
  const { copied, announce, copy } = useCopy('Code')
  return (
    <div className="not-prose relative border-2 border-border-strong">
      <button
        type="button"
        onClick={() => copy(ref.current?.innerText ?? '')}
        className="absolute top-2 right-2 z-10 inline-flex items-center gap-1 border border-border-subtle bg-bg px-2 py-1 font-mono text-[11px] font-bold tracking-wider text-muted hover:border-accent hover:text-accent"
      >
        <Copy className="size-3" aria-hidden /> {copied ? 'COPIED ✓' : 'COPY_CODE'}
      </button>
      <pre
        ref={ref}
        // Scrollable regions must be keyboard-focusable (WCAG 2.1.1)
        tabIndex={0}
        className={cn(className, 'overflow-x-auto p-4 pt-10 font-mono sm:pt-4 sm:pr-28')}
        {...props}
      />
      <span aria-live="polite" className="sr-only">
        {announce}
      </span>
    </div>
  )
}

/** Numbered spec section: <Section n="2.0" title="Subsystem dataflow">…</Section> */
export function Section({ n, title, children }: { n?: string; title: string; children?: ReactNode }) {
  return (
    <section>
      <h2 className="uppercase">
        {n && <span className="mr-3 text-accent">{n}</span>}
        {title}
      </h2>
      <div className="mt-4 space-y-5">{children}</div>
    </section>
  )
}

/** Figure for ASCII (wrap a ```text block) or an image: <Diagram caption="FIG 01 // TOPOLOGY" src="/x.svg" alt="…" /> */
export function Diagram({
  caption,
  src,
  alt = '',
  children,
}: {
  caption?: string
  src?: string
  alt?: string
  children?: ReactNode
}) {
  return (
    <figure className="not-prose">
      {caption && (
        <figcaption className="mb-2 text-right font-mono text-[11px] font-bold tracking-widest text-muted uppercase">
          {caption}
        </figcaption>
      )}
      {src ? (
        <img src={src} alt={alt} loading="lazy" className="w-full border-2 border-border-strong" />
      ) : (
        children
      )}
    </figure>
  )
}

export function Decisions({ children }: { children: ReactNode }) {
  return (
    <div className="not-prose divide-y-2 divide-border-strong border-2 border-border-strong">{children}</div>
  )
}

/** <Decision n="3.1" title="…" status="VERIFIED" design="…" rationale="…" /> (status only if true) */
export function Decision({
  n,
  title,
  status,
  design,
  rationale,
  children,
}: {
  n?: string
  title: string
  status?: string
  design?: ReactNode
  rationale?: ReactNode
  children?: ReactNode
}) {
  return (
    <div className="space-y-3 p-5 font-mono text-sm">
      <div className="flex items-start justify-between gap-4">
        <h3 className="font-bold uppercase">
          {n && <span className="mr-2">{n}</span>}
          {title}
        </h3>
        {status && <span className="shrink-0 text-[11px] font-bold text-accent uppercase">{status}</span>}
      </div>
      {design && (
        <p className="text-muted">
          <strong className="text-ink">Design:</strong> {design}
        </p>
      )}
      {rationale && (
        <p className="border-l-3 border-accent bg-surface-accent px-3 py-2">
          <strong>Rationale:</strong> {rationale}
        </p>
      )}
      {children}
    </div>
  )
}

/** <Benchmarks caption="…" columns={['Workload','Baseline','Result']} rows={[[…]]} highlight={2} /> Real numbers only. */
export function Benchmarks({
  caption,
  columns,
  rows,
  highlight,
}: {
  caption?: string
  columns: string[]
  rows: ReactNode[][]
  highlight?: number
}) {
  const hl = (i: number) => (i === highlight ? 'bg-surface-accent font-bold text-accent' : '')
  return (
    // Focusable + labelled so keyboard users can scroll wide tables on small screens (WCAG 2.1.1)
    <div className="not-prose overflow-x-auto" tabIndex={0} role="region" aria-label={caption ?? 'Table'}>
      <table className="w-full border-2 border-border-strong font-mono text-sm">
        {caption && (
          <caption className="mb-2 text-right text-[11px] font-bold tracking-widest text-muted uppercase">
            {caption}
          </caption>
        )}
        <thead className="bg-ink text-bg">
          <tr>
            {columns.map((c, i) => (
              <th key={i} scope="col" className="px-3 py-2 text-left text-[11px] font-bold uppercase">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, ri) => (
            <tr key={ri} className="border-t border-border-subtle">
              {r.map((cell, ci) =>
                ci === 0 ? (
                  <th key={ci} scope="row" className="px-3 py-2 text-left font-bold">
                    {cell}
                  </th>
                ) : (
                  <td key={ci} className={cn('px-3 py-2', hl(ci))}>
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** Wrap a fenced block: <CodeExcerpt file="src/wal/ring.rs" title="Submission batching">```rust …```</CodeExcerpt> */
export function CodeExcerpt({
  file,
  title,
  children,
}: {
  file: string
  title?: string
  children: ReactNode
}) {
  return (
    <figure className="not-prose">
      <figcaption className="mb-2 font-mono text-xs font-bold tracking-wider uppercase">
        {title && <span>{title} // </span>}
        <span className="break-all text-muted normal-case">{file}</span>
      </figcaption>
      {children}
    </figure>
  )
}

/** <Callout label="NOTE">…</Callout>: left accent rule, pale surface, mono. */
export function Callout({ label, children }: { label?: string; children: ReactNode }) {
  return (
    <div className="not-prose border-l-3 border-accent bg-surface-accent px-4 py-3 font-mono text-sm">
      {label && <span className="mr-2 font-bold text-accent uppercase">{label}:</span>}
      {children}
    </div>
  )
}

/** Markdown tables: scroll sideways inside the column on small screens instead of widening the page. */
function Table(props: ComponentProps<'table'>) {
  return (
    // Focusable + labelled so keyboard users can scroll it (WCAG 2.1.1)
    <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Table">
      <table {...props} />
    </div>
  )
}

/** h2/h3 with a hover "#" that jumps to the section and copies its URL. Ids come from scripts/mdx.ts. */
function heading(Tag: 'h2' | 'h3') {
  return function Heading({ id, children, ...props }: ComponentProps<'h2'>) {
    const { announce, copy } = useCopy('Section link')
    if (!id) return <Tag {...props}>{children}</Tag>
    return (
      <Tag id={id} className="group scroll-mt-20" {...props}>
        {children}
        <a
          href={`#${id}`}
          onClick={() => void copy(`${location.origin}${location.pathname}#${id}`)}
          className="ml-2 inline-block align-middle text-muted no-underline opacity-0 group-hover:opacity-100 hover:text-accent focus-visible:opacity-100 pointer-coarse:opacity-100"
        >
          <Link2 className="size-[0.7em]" aria-hidden />
          <span className="sr-only">Copy link to this section</span>
        </a>
        <span aria-live="polite" className="sr-only">
          {announce}
        </span>
      </Tag>
    )
  }
}

export const mdxComponents = {
  h2: heading('h2'),
  h3: heading('h3'),
  table: Table,
  pre: Pre,
  Section,
  Diagram,
  Decisions,
  Decision,
  Benchmarks,
  CodeExcerpt,
  Callout,
}
