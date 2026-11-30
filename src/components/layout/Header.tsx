import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu } from 'lucide-react'
import { site } from '@data'
import { Logo } from '@/components/Logo'
import { Button } from '@/components/ui/button'
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { ThemeIconToggle } from './ThemeToggle'
import { cn } from '@/lib/utils'

const navClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    'border-b-2 py-1 text-xs font-bold tracking-wider transition-colors hover:text-accent',
    isActive ? 'border-accent text-accent' : 'border-transparent',
  )

export function Header() {
  const { pathname } = useLocation()
  return (
    <header className="sticky top-0 z-40 border-b-2 border-border-strong bg-bg">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6">
        <Link to="/" className="text-accent" aria-label="Liam D'Souza, home" data-logo>
          <Logo className="h-7 w-auto" title="" aria-hidden />
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-6">
            {site.nav.map((n) => (
              <li key={n.to}>
                <NavLink to={n.to} className={navClass}>
                  {n.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeIconToggle />
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="sm" className="lg:hidden" aria-label="Open menu">
                <Menu /> MENU
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="p-6">
              <SheetTitle className="text-xs text-muted">~/nav</SheetTitle>
              <nav aria-label="Mobile">
                <ul className="flex flex-col gap-1">
                  {[{ label: 'HOME', to: '/' }, ...site.nav].map((n, i) => (
                    <li key={n.to}>
                      <SheetClose asChild>
                        {/* String className: Radix Slot can't merge NavLink's function form. */}
                        <Link
                          to={n.to}
                          aria-current={pathname === n.to ? 'page' : undefined}
                          className={cn(
                            'flex gap-3 border-b border-border-subtle py-3 text-sm font-bold tracking-wider hover:text-accent',
                            pathname === n.to && 'text-accent',
                          )}
                        >
                          <span className="text-muted">{String(i).padStart(2, '0')}</span>
                          {n.label}
                        </Link>
                      </SheetClose>
                    </li>
                  ))}
                </ul>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
