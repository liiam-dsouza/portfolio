import { Share2 } from 'lucide-react'
import { useCopy } from '@/lib/useCopy'

/** Native share sheet where available, otherwise copies the page URL. */
export function ShareButton({ title }: { title: string }) {
  const { copied, announce, copy } = useCopy('Link')
  async function onClick() {
    const url = location.href
    if (navigator.share) {
      try {
        await navigator.share({ title, url })
        return
      } catch {
        /* cancelled or unsupported: fall back to copy */
      }
    }
    await copy(url)
  }
  return (
    <>
      <button
        type="button"
        onClick={onClick}
        className="inline-flex items-center gap-1.5 border-2 border-border-strong px-2 py-1 text-xs font-bold hover:bg-ink hover:text-bg"
      >
        <Share2 className="size-3.5" aria-hidden /> {copied ? 'LINK COPIED ✓' : 'SHARE'}
      </button>
      <span aria-live="polite" className="sr-only">
        {announce}
      </span>
    </>
  )
}
