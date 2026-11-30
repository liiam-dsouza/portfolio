import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { boot } from '@data'
import { useHydrated } from '@/lib/useHydrated'

type Phase = 'lines' | 'video' | 'outro' | 'reveal' | 'done'

const root = () => document.documentElement
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

// Decided once, before React runs, by the pre-paint script in index.html.
const pendingAtLoad = typeof document !== 'undefined' && root().dataset.boot === 'pending'
/** WebM VP9 where supported, else the white-on-black MP4 tinted blue by a multiply overlay. */
const video =
  pendingAtLoad && !document.createElement('video').canPlayType('video/webm; codecs="vp9"') ? 'mp4' : 'webm'

/**
 * Boot sequence (§6). Shown only when the pre-paint script in index.html set html[data-boot=pending].
 * Black screen in both themes; any key, click or Esc skips. The page underneath is revealed with a
 * scanline wipe. Total ≈ 3.8s.
 */
export function BootScreen() {
  const hydrated = useHydrated()
  const [phase, setPhase] = useState<Phase>('lines')
  const [shown, setShown] = useState(0)
  const skipRef = useRef(false)
  const videoDone = useRef<() => void>(() => {})

  // Hero write-on (when the boot didn't play): mark as seen, then drop the flag so it never replays.
  useEffect(() => {
    if (root().dataset.heroWrite === undefined) return
    try {
      sessionStorage.setItem('heroWritten', '1')
    } catch {
      /* storage blocked */
    }
    const t = setTimeout(() => delete root().dataset.heroWrite, 1800)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    if (!pendingAtLoad) return
    try {
      sessionStorage.setItem('booted', '1')
    } catch {
      /* storage blocked */
    }

    const skip = () => {
      skipRef.current = true
      videoDone.current()
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') skip()
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', skip)

    void (async () => {
      for (let i = 0; i < boot.lines.length && !skipRef.current; i++) {
        await sleep(boot.lines[i]!.delayMs)
        setShown(i + 1)
      }
      if (!skipRef.current) {
        setPhase('video')
        // Wait for the video to end (≈2.5s at 2×), with a cap in case it stalls or can't play.
        await Promise.race([new Promise<void>((r) => (videoDone.current = r)), sleep(3000)])
      }
      if (!skipRef.current) {
        setPhase('outro')
        await sleep(450)
      }
      setPhase('reveal')
      delete root().dataset.boot // page becomes visible under the overlay
      await sleep(380)
      setPhase('done')
    })()

    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', skip)
    }
  }, [])

  if (!hydrated || !pendingAtLoad || phase === 'done') return null

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex flex-col bg-black p-6 font-mono text-sm text-[#e6e6e6] sm:p-10"
      style={
        phase === 'reveal'
          ? { clipPath: 'inset(100% 0 0 0)', transition: 'clip-path 360ms cubic-bezier(0.7, 0, 0.3, 1)' }
          : { clipPath: 'inset(0 0 0 0)' }
      }
      role="status"
      aria-label="Loading liamdsouza.com"
    >
      <ul aria-hidden>
        {boot.lines.slice(0, shown).map((l) => (
          <li key={l.text}>
            <span className={l.status === 'ok' ? 'text-[#7070FF]' : 'text-[#9a9aa5]'}>
              [ {l.status === 'ok' ? 'OK' : l.status === 'pending' ? '..' : '--'} ]
            </span>{' '}
            {l.text}
          </li>
        ))}
      </ul>

      <div className="flex flex-1 items-center justify-center" aria-hidden>
        {(phase === 'video' || phase === 'outro' || phase === 'reveal') && (
          <div
            className="relative w-full max-w-3xl"
            style={{ isolation: 'isolate', aspectRatio: '1728 / 368' }}
          >
            <video
              className="absolute inset-0 h-full w-full"
              muted
              playsInline
              autoPlay
              preload="auto"
              poster="/boot/logo-final-blue-dark.webp"
              onLoadedMetadata={(e) => (e.currentTarget.playbackRate = 2)}
              onEnded={() => videoDone.current()}
              onError={() => videoDone.current()}
              src={video === 'webm' ? '/boot/logo-write-blue-dark.webm' : '/boot/logo-write-fallback.mp4'}
            />
            {video === 'mp4' && (
              // white × blue = blue, black stays black
              <div className="absolute inset-0 bg-[#7070FF] mix-blend-multiply" />
            )}
          </div>
        )}
      </div>

      {(phase === 'outro' || phase === 'reveal') && (
        <ul aria-hidden className="mb-8">
          {boot.outro.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
      )}

      <button
        type="button"
        onClick={() => {
          skipRef.current = true
          videoDone.current()
        }}
        className="self-center text-xs text-[#9a9aa5] hover:text-white"
      >
        {boot.skipHint}
      </button>
    </div>,
    document.body,
  )
}
