import { Download, ExternalLink } from 'lucide-react'
import type { Workshop } from '@data'

/** Downloadable workshop resources: files download, repos/links open in a new tab. */
export function ResourceList({ resources }: { resources: Workshop['resources'] }) {
  return (
    <ul className="divide-y divide-border-subtle border-2 border-border-strong">
      {resources.map((r) => {
        const file = r.type === 'pdf' || r.type === 'zip'
        const Icon = file ? Download : ExternalLink
        return (
          <li key={r.path}>
            <a
              href={r.path}
              {...(file ? { download: '' } : { target: '_blank', rel: 'noopener' })}
              className="flex items-center justify-between gap-4 px-4 py-3 text-sm font-bold hover:bg-surface-accent hover:text-accent"
            >
              <span className="flex items-center gap-3 break-all uppercase">
                <Icon className="size-4 shrink-0 text-accent" aria-hidden />
                {r.label}
              </span>
              <span className="shrink-0 text-xs font-normal text-muted uppercase">
                {r.type}
                {r.size && ` // ${r.size}`}
              </span>
            </a>
          </li>
        )
      })}
    </ul>
  )
}
