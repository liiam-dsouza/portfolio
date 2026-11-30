import { useEffect, useState } from 'react'
import { copyText } from '@/lib/clipboard'

/** Copy with a ~1.5s "copied" state and a polite announcement string. */
export function useCopy(what: string) {
  const [copied, setCopied] = useState(false)
  const [announce, setAnnounce] = useState('')

  useEffect(() => {
    if (!copied) return
    const t = setTimeout(() => {
      setCopied(false)
      setAnnounce('')
    }, 1500)
    return () => clearTimeout(t)
  }, [copied])

  async function copy(value: string) {
    const ok = await copyText(value)
    setAnnounce(ok ? `${what} copied to clipboard` : `Couldn't copy ${what}`)
    setCopied(ok)
  }

  return { copied, announce, copy }
}
