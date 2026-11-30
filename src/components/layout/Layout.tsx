import { Outlet, ScrollRestoration } from 'react-router-dom'
import { TooltipProvider } from '@/components/ui/tooltip'
import { Header } from './Header'
import { Footer } from './Footer'
import { PageTransition } from './PageTransition'

export function Layout() {
  return (
    <TooltipProvider delayDuration={300}>
      <div className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only z-50 border-2 border-border-strong bg-bg px-4 py-2 text-sm font-bold focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
        >
          SKIP_TO_CONTENT
        </a>
        <Header />
        <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
          <PageTransition>
            <Outlet />
          </PageTransition>
        </main>
        <Footer />
      </div>
      <ScrollRestoration />
    </TooltipProvider>
  )
}
