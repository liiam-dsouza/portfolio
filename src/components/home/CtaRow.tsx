import { Link } from 'react-router-dom'
import { ArrowRight, Download, Mail } from 'lucide-react'
import { site } from '@data'
import { Button } from '@/components/ui/button'
import { CopyButton } from '@/components/layout/CopyButton'

/** EXPLORE_PROJECTS → · DOWNLOAD_CV.PDF · SSH: email (06-inspo). */
export function CtaRow() {
  return (
    <div className="flex flex-wrap items-center gap-x-8 gap-y-5">
      <Button asChild size="lg">
        <Link to="/projects">
          EXPLORE_PROJECTS <ArrowRight />
        </Link>
      </Button>
      {site.cv ? (
        <Button asChild variant="link">
          <a href={site.cv} download>
            <Download className="text-accent" /> DOWNLOAD_CV.PDF
          </a>
        </Button>
      ) : (
        // TODO(Liam): set site.cv. Hidden in production until then.
        import.meta.env.DEV && (
          <Button variant="link" disabled title="Add your CV and set site.cv in data/site.ts">
            <Download /> DOWNLOAD_CV.PDF (TODO)
          </Button>
        )
      )}
      <span className="inline-flex items-center gap-2 text-sm font-bold text-muted">
        <Mail className="size-4" aria-hidden />
        <CopyButton value={site.email} what="Email address">
          SSH: <span className="text-ink">{site.email}</span>
        </CopyButton>
      </span>
    </div>
  )
}
