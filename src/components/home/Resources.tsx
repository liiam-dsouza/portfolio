import { Download } from 'lucide-react'
import { workshops } from '@data'
import { Button } from '@/components/ui/button'
import { ColumnHeader, SampleBadge } from '@/components/Section'

const fileName = (path: string) => path.split('/').pop()!.toUpperCase()

export function Resources() {
  const featured = workshops.find((w) => w.featured) ?? workshops[0]
  const files = workshops.flatMap((w) => w.resources).slice(0, 5)
  if (!featured && !files.length) return null
  const primary = featured?.resources[0]

  return (
    <div>
      <ColumnHeader id="resources-h" title="RESOURCES" to="/workshops" />
      {files.length > 0 && (
        <>
          <p className="text-muted">Workshop files & hands-on material:</p>
          <ul className="mt-4 flex flex-col items-start gap-3">
            {files.map((r) => (
              <li key={r.path}>
                <a
                  href={r.path}
                  {...(r.type === 'pdf' || r.type === 'zip'
                    ? { download: '' }
                    : { target: '_blank', rel: 'noopener' })}
                  className="inline-block border-2 border-border-subtle px-3 py-2 text-sm font-bold break-all uppercase hover:border-accent hover:text-accent"
                >
                  {r.label}
                  {r.size && <span className="ml-2 font-normal text-muted">{r.size}</span>}
                </a>
              </li>
            ))}
          </ul>
        </>
      )}
      {featured && (
        <div className="lift mt-8 border-2 border-border-strong bg-surface p-5">
          <p className="text-xs font-bold tracking-widest text-muted uppercase">WORKSHOP INTENSIVE</p>
          <SampleBadge draft={featured.draft} />
          <h3 className="mt-2 text-lg font-bold leading-snug">{featured.title}</h3>
          <p className="mt-2 text-sm text-muted">{featured.summary}</p>
          {primary && (
            <Button asChild variant="secondary" size="sm" className="mt-4">
              <a href={primary.path} download>
                <Download /> GET_{fileName(primary.path)}
              </a>
            </Button>
          )}
        </div>
      )}
    </div>
  )
}
