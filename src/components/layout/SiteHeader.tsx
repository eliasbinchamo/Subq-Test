import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Avatar, Button, buttonStyles } from '@/components/ui'
import { Logo, ThemeToggle } from '@/components/layout/brand'
import { useApp } from '@/lib/store'
import { cn } from '@/lib/utils'

const navItems = [
  { to: '/jobs', label: 'Find jobs' },
  { to: '/companies', label: 'Companies' },
  { to: '/employer', label: 'For employers' },
]

export function SiteHeader() {
  const { session, seeker, employer } = useApp()
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])

  const account = session === 'employer' ? employer : seeker
  const dashboard = session === 'employer' ? '/employer' : '/seeker'

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8">
          <Logo />
          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/employer' ? false : undefined}
                className={({ isActive }) =>
                  cn(
                    'rounded-md px-3 py-1.5 text-sm transition-colors',
                    isActive
                      ? 'bg-muted font-medium text-foreground'
                      : 'text-muted-foreground hover:text-foreground',
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-1.5">
          <ThemeToggle className="hidden sm:inline-flex" />
          {session ? (
            <>
              <Link
                to={dashboard}
                className={buttonStyles({ variant: 'ghost', size: 'sm', className: 'hidden sm:inline-flex' })}
              >
                Dashboard
              </Link>
              <Link to={dashboard} aria-label="Open dashboard" className="rounded-full">
                <Avatar name={account.fullName} size="sm" />
              </Link>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className={buttonStyles({ variant: 'ghost', size: 'sm', className: 'hidden sm:inline-flex' })}
              >
                Sign in
              </Link>
              <Link to="/register" className={buttonStyles({ variant: 'primary', size: 'sm' })}>
                Get started
              </Link>
            </>
          )}
          <Button
            variant="ghost"
            size="icon-sm"
            className="md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>

      {open && (
        <div id="mobile-nav" className="border-t border-border bg-background md:hidden">
          <nav aria-label="Mobile" className="mx-auto max-w-7xl px-4 py-3">
            <ul className="flex flex-col">
              {navItems.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    className={({ isActive }) =>
                      cn(
                        'flex items-center justify-between rounded-md px-3 py-2.5 text-sm',
                        isActive ? 'bg-muted font-medium' : 'text-muted-foreground',
                      )
                    }
                  >
                    {item.label}
                    <ArrowUpRight className="size-3.5 opacity-50" aria-hidden />
                  </NavLink>
                </li>
              ))}
              {!session && (
                <li className="mt-2 border-t border-border pt-2">
                  <Link to="/login" className="block rounded-md px-3 py-2.5 text-sm text-muted-foreground">
                    Sign in
                  </Link>
                </li>
              )}
            </ul>
          </nav>
        </div>
      )}
    </header>
  )
}
