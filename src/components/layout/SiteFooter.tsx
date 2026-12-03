import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Logo } from '@/components/layout/brand'
import { Button, Input } from '@/components/ui'
import { useApp } from '@/lib/store'

const columns = [
  {
    title: 'For candidates',
    links: [
      { label: 'Browse jobs', to: '/jobs' },
      { label: 'Companies', to: '/companies' },
      { label: 'Saved jobs', to: '/seeker/saved' },
      { label: 'My applications', to: '/seeker/applications' },
    ],
  },
  {
    title: 'For employers',
    links: [
      { label: 'Post a job', to: '/employer/jobs/new' },
      { label: 'Employer dashboard', to: '/employer' },
      { label: 'Manage candidates', to: '/employer/candidates' },
      { label: 'Company profile', to: '/employer/company' },
    ],
  },
  {
    title: 'Hireline',
    links: [
      { label: 'About', to: '/' },
      { label: 'Design principles', to: '/' },
      { label: 'Sign in', to: '/login' },
      { label: 'Create account', to: '/register' },
    ],
  },
]

export function SiteFooter() {
  const { toast } = useApp()

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 py-12 md:grid-cols-[1.4fr_2fr] md:py-16">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              A quieter job portal for people who care about their work. Find roles, follow companies,
              and apply without the noise.
            </p>
            <form
              className="mt-6 flex gap-2"
              onSubmit={(e) => {
                e.preventDefault()
                toast('You are on the list', 'We will send the occasional good role your way.')
                ;(e.currentTarget.elements.namedItem('email') as HTMLInputElement).value = ''
              }}
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <Input
                id="newsletter-email"
                name="email"
                type="email"
                required
                placeholder="you@example.com"
                className="max-w-56"
              />
              <Button type="submit" variant="outline" size="icon" aria-label="Subscribe">
                <ArrowRight />
              </Button>
            </form>
            <p className="mt-2 text-[11px] text-muted-foreground">One email a month. Unsubscribe anytime.</p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map((column) => (
              <div key={column.title}>
                <h3 className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                  {column.title}
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.to}
                        className="text-sm text-foreground/80 transition-colors hover:text-foreground"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-border py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Hireline, Inc. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link to="/" className="transition-colors hover:text-foreground">
              Privacy
            </Link>
            <Link to="/" className="transition-colors hover:text-foreground">
              Terms
            </Link>
            <Link to="/" className="transition-colors hover:text-foreground">
              Accessibility
            </Link>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.1em]">
              <span className="size-1.5 rounded-full bg-foreground" aria-hidden />
              All systems normal
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
