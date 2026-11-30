import type { ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { motion } from 'motion/react'
import { useEffects } from '@/lib/prefs'

/** Short fade/slide plus an accent "cursor wipe" bar on navigation. Static when effects are off or on first load. */
export function PageTransition({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()
  const effects = useEffects()
  return (
    <>
      {effects && (
        <motion.div
          key={`wipe-${pathname}`}
          aria-hidden
          className="pointer-events-none fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-accent"
          initial={{ scaleX: 0, opacity: 1 }}
          animate={{ scaleX: 1, opacity: 0 }}
          transition={{
            scaleX: { duration: 0.25, ease: 'easeOut' },
            opacity: { delay: 0.25, duration: 0.15 },
          }}
        />
      )}
      <motion.div
        key={pathname}
        initial={effects ? { opacity: 0, y: 8 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
      >
        {children}
      </motion.div>
    </>
  )
}
