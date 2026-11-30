import { Link } from 'react-router-dom'
import { ArrowRight, Mail } from 'lucide-react'
import { site } from '@data'
import { Button } from '@/components/ui/button'
import { CopyButton } from '@/components/layout/CopyButton'
import { CvButton } from '@/components/CvButton'

/** EXPLORE_PROJECTS → · DOWNLOAD_CV.PDF · SSH: email (06-inspo). */
export function CtaRow() {
  return (
    <div className="flex flex-wrap items-center gap-x-8 gap-y-5">
      <Button asChild size="lg">
        <Link to="/projects">
          EXPLORE_PROJECTS <ArrowRight />
        </Link>
      </Button>
      <CvButton />
      <span className="inline-flex items-center gap-2 text-sm font-bold text-muted">
        <Mail className="size-4" aria-hidden />
        <CopyButton value={site.email} what="Email address">
          SSH: <span className="text-ink">{site.email}</span>
        </CopyButton>
      </span>
    </div>
  )
}
