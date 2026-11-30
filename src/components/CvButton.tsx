import { Download } from 'lucide-react'
import { site } from '@data'
import { Button } from '@/components/ui/button'

/** DOWNLOAD_CV.PDF. Hidden in production until site.cv is set (TODO(Liam)); a disabled hint in dev. */
export function CvButton({ variant = 'link' }: { variant?: 'link' | 'outline' }) {
  if (site.cv)
    return (
      <Button asChild variant={variant}>
        <a href={site.cv} download>
          <Download className="text-accent" /> DOWNLOAD_CV.PDF
        </a>
      </Button>
    )
  if (!import.meta.env.DEV) return null
  return (
    <Button variant={variant} disabled title="Add your CV and set site.cv in data/site.ts">
      <Download /> DOWNLOAD_CV.PDF (TODO)
    </Button>
  )
}
