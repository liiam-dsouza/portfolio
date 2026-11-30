import { useState, type FormEvent } from 'react'
import { eggs } from '@data'
import { Seo } from '@/components/Seo'
import { Page, PageHeader } from '@/components/PageHeader'
import { Button } from '@/components/ui/button'
import { unlock } from '@/lib/achievements'

async function sha256(text: string) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('')
}

/** Mini-CTF finish line (§9). Only the flag's hash ships; the flag is the base64 in ~/.secrets. */
export function Flag() {
  const [value, setValue] = useState('')
  const [result, setResult] = useState<'ok' | 'no' | null>(null)

  async function submit(e: FormEvent) {
    e.preventDefault()
    const ok = (await sha256(value.trim())) === eggs.ctf.flagHash
    setResult(ok ? 'ok' : 'no')
    if (ok) unlock('ctf')
  }

  return (
    <Page>
      <Seo title="/flag" noindex />
      <PageHeader path="/flag" title="Capture the flag" intro={eggs.ctf.intro.join(' ')} />
      <form onSubmit={submit} className="mt-10 flex max-w-xl flex-col gap-4 sm:flex-row">
        <label className="flex flex-1 items-center gap-2 border-2 border-border-strong px-3 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent">
          <span aria-hidden className="font-bold text-accent">
            &gt;
          </span>
          <span className="sr-only">Flag</span>
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="flag{…}"
            autoComplete="off"
            spellCheck={false}
            className="h-11 w-full bg-transparent font-mono text-sm outline-none placeholder:text-muted"
          />
        </label>
        <Button type="submit">SUBMIT_FLAG</Button>
      </form>
      <div aria-live="polite" className="mt-8 max-w-xl font-mono text-sm">
        {result === 'ok' && (
          <div className="border-l-3 border-accent bg-surface-accent px-4 py-3">
            <p className="font-bold text-accent">{eggs.ctf.success[0]}</p>
            {eggs.ctf.success.slice(1).map((l) => (
              <p key={l} className="mt-2">
                {l}
              </p>
            ))}
          </div>
        )}
        {result === 'no' && <p className="text-[#c00020] dark:text-[#ff8a99]">{eggs.ctf.wrong}</p>}
      </div>
    </Page>
  )
}
