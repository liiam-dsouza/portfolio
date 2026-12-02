/**
 * Easter eggs (§9 tier 1), loaded at idle. Everything here is decorative, skippable, never blocks
 * content, never plays sound, and animates only when effects are on (reduced motion = off).
 */
import { useCallback, useEffect, useRef, useState } from 'react'
import { toast } from 'sonner'
import { eggs } from '@data'
import { Toaster } from '@/components/ui/sonner'
import { Logo } from '@/components/Logo'
import { unlock } from '@/lib/achievements'
import { unlockAlt, useAlt, useEffects, useTheme } from '@/lib/prefs'
import { isOpen } from '@/lib/ui'

const KONAMI = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
]
const typing = (t: EventTarget | null) =>
  t instanceof HTMLElement && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))

let bannerShown = false
function consoleBanner() {
  if (bannerShown) return
  bannerShown = true
  const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#0000FF'
  console.log(`%c${eggs.console.banner.join('\n')}`, `color:${accent};font-family:monospace;font-weight:bold`)
  console.log(`%c${eggs.console.message}`, 'font-family:monospace;font-size:13px')
  console.log(`%c${eggs.console.hint}`, 'font-family:monospace;color:#888')
}

/** Matrix rain in the accent colour, ~3s. Glyphs move; nothing flashes. */
function MatrixRain({ onDone }: { onDone: () => void }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const c = ref.current!
    const ctx = c.getContext('2d')!
    c.width = innerWidth
    c.height = innerHeight
    const size = 16
    const cols = Math.ceil(c.width / size)
    const drops = Array.from({ length: cols }, () => Math.random() * -50)
    const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim()
    let raf = 0
    let last = 0
    const start = performance.now()
    const draw = (t: number) => {
      if (t - start > 3200) return onDone()
      raf = requestAnimationFrame(draw)
      if (t - last < 50) return
      last = t
      ctx.fillStyle = 'rgba(0,0,0,0.08)'
      ctx.fillRect(0, 0, c.width, c.height)
      ctx.fillStyle = accent
      ctx.font = `${size}px monospace`
      drops.forEach((y, i) => {
        ctx.fillText(String.fromCharCode(0x30a0 + Math.random() * 96), i * size, y * size)
        drops[i] = y * size > c.height && Math.random() > 0.975 ? 0 : y + 1
      })
    }
    raf = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(raf)
  }, [onDone])
  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-[150] opacity-80" />
}

/** ASCII rocket: countdown, then it flies up while the page lifts off. */
const FLIGHT_MS = 1100 // rocket's climb off screen
const BACKDROP_FADE_MS = 400
const LIFTOFF_MS = 900 // html.liftoff animation in globals.css

function Rocket({ onDone }: { onDone: () => void }) {
  const [step, setStep] = useState(0)
  useEffect(() => {
    if (step < eggs.rocket.countdown.length) {
      const t = setTimeout(() => setStep((s) => s + 1), 550)
      return () => clearTimeout(t)
    }
    // The rocket flies off with the backdrop still up; only then does the backdrop fade and
    // the page lift off, so both stay visible.
    const html = document.documentElement
    const timers = [
      setTimeout(() => html.classList.add('liftoff'), FLIGHT_MS),
      setTimeout(onDone, FLIGHT_MS + LIFTOFF_MS),
    ]
    return () => {
      timers.forEach(clearTimeout)
      html.classList.remove('liftoff')
    }
  }, [step, onDone])
  const flying = step >= eggs.rocket.countdown.length
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[150] flex items-center justify-center">
      {/* Same backdrop as the screensaver, so the rocket stands out. It fades only once the
          rocket is off screen. */}
      <div
        className="absolute inset-0 bg-bg/95 transition-opacity ease-out"
        style={{
          opacity: flying ? 0 : 1,
          transitionDuration: `${BACKDROP_FADE_MS}ms`,
          transitionDelay: flying ? `${FLIGHT_MS}ms` : '0ms',
        }}
      />
      <div className="relative flex flex-col items-center gap-3 font-mono text-accent">
        <pre
          className="text-lg leading-tight font-bold transition-transform ease-in"
          style={{ transform: flying ? 'translateY(-120vh)' : 'none', transitionDuration: `${FLIGHT_MS}ms` }}
        >
          {eggs.rocket.art.join('\n')}
        </pre>
        <p className="border-2 border-border-strong bg-bg px-3 py-1 text-xl font-bold">
          {eggs.rocket.countdown[Math.min(step, eggs.rocket.countdown.length - 1)]}
        </p>
      </div>
    </div>
  )
}

/** Bouncing logo screensaver. Any input dismisses it. */
function Screensaver({ onDone }: { onDone: () => void }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current!
    let x = 40
    let y = 40
    let dx = 1.4
    let dy = 1.1
    let raf = 0
    const step = () => {
      const w = innerWidth - el.offsetWidth
      const h = innerHeight - el.offsetHeight
      x += dx
      y += dy
      if (x <= 0 || x >= w) dx = -dx
      if (y <= 0 || y >= h) dy = -dy
      el.style.transform = `translate(${x}px, ${y}px)`
      raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    const stop = () => onDone()
    const evs = ['pointerdown', 'pointermove', 'keydown', 'wheel', 'touchstart'] as const
    // Ignore the tiny pointermove that can arrive as the overlay mounts.
    const t = setTimeout(() => evs.forEach((e) => addEventListener(e, stop, { once: true })), 300)
    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(t)
      evs.forEach((e) => removeEventListener(e, stop))
    }
  }, [onDone])
  return (
    <div aria-hidden className="fixed inset-0 z-[150] bg-bg/95">
      <div ref={ref} className="absolute top-0 left-0 text-accent">
        <Logo className="h-12 w-auto" title="" />
      </div>
      <p className="absolute inset-x-0 bottom-8 text-center font-mono text-xs text-muted">
        {eggs.screensaver.text}
      </p>
    </div>
  )
}

export default function EggsLayer() {
  const effects = useEffects()
  const theme = useTheme()
  const alt = useAlt()
  const [rain, setRain] = useState(false)
  const [rocket, setRocket] = useState(false)
  const [saver, setSaver] = useState(false)
  const firstTheme = useRef(theme)
  const endRain = useCallback(() => setRain(false), [])
  const endRocket = useCallback(() => setRocket(false), [])
  const endSaver = useCallback(() => setSaver(false), [])

  useEffect(consoleBanner, [])
  useEffect(() => {
    if (new Date().getHours() < 5) unlock('night-owl')
  }, [])
  useEffect(() => {
    if (alt) unlock('retro')
  }, [alt])
  // Returning to the tab (independent of effects, unlike the blurred title)
  useEffect(() => {
    const onVis = () => !document.hidden && unlock('welcome-back')
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [])

  // Blurred-tab title
  useEffect(() => {
    if (!effects) return
    let saved = document.title
    const onVis = () => {
      if (document.hidden) {
        saved = document.title
        document.title = eggs.blurTitle
      } else document.title = saved
    }
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [effects])

  // Konami code
  useEffect(() => {
    let i = 0
    const onKey = (e: KeyboardEvent) => {
      if (typing(e.target)) return
      i = e.key === KONAMI[i] || e.key.toLowerCase() === KONAMI[i] ? i + 1 : e.key === KONAMI[0] ? 1 : 0
      if (i < KONAMI.length) return
      i = 0
      unlockAlt()
      unlock('konami')
      toast(eggs.konami.toast)
      if (effects) setRain(true)
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [effects])

  // Logo ×5 → rocket (header logo carries data-logo)
  useEffect(() => {
    let clicks: number[] = []
    const onClick = (e: MouseEvent) => {
      if (!(e.target instanceof Element) || !e.target.closest('[data-logo]')) return
      const now = Date.now()
      clicks = [...clicks.filter((t) => now - t < 2500), now]
      if (clicks.length < 5) return
      clicks = []
      unlock('rocket')
      toast(eggs.rocket.toast)
      if (effects) setRocket(true)
    }
    const fire = () => effects && setRocket(true)
    addEventListener('click', onClick)
    addEventListener('egg:rocket', fire)
    return () => {
      removeEventListener('click', onClick)
      removeEventListener('egg:rocket', fire)
    }
  }, [effects])

  // Idle screensaver
  useEffect(() => {
    if (!effects) return
    let t = 0
    const arm = () => {
      clearTimeout(t)
      t = window.setTimeout(() => {
        if (document.hidden || isOpen('palette') || isOpen('terminal') || isOpen('help')) return arm()
        unlock('screensaver')
        setSaver(true)
      }, eggs.screensaver.idleSeconds * 1000)
    }
    const evs = ['pointerdown', 'pointermove', 'keydown', 'wheel', 'touchstart', 'scroll'] as const
    evs.forEach((e) => addEventListener(e, arm, { passive: true }))
    const show = () => setSaver(true)
    addEventListener('egg:screensaver', show)
    arm()
    return () => {
      clearTimeout(t)
      evs.forEach((e) => removeEventListener(e, arm))
      removeEventListener('egg:screensaver', show)
    }
  }, [effects])

  // Theme-switch CRT flicker (skips the initial theme)
  useEffect(() => {
    if (theme === firstTheme.current) return
    firstTheme.current = theme
    unlock('lights')
    if (!effects) return
    const html = document.documentElement
    html.classList.add('crt')
    const t = setTimeout(() => html.classList.remove('crt'), 340)
    return () => clearTimeout(t)
  }, [theme, effects])

  return (
    <>
      <Toaster position="bottom-left" />
      {rain && <MatrixRain onDone={endRain} />}
      {rocket && <Rocket onDone={endRocket} />}
      {saver && <Screensaver onDone={endSaver} />}
    </>
  )
}
