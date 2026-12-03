import { useMemo, useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  MapPin,
  Search,
  Sparkles,
} from 'lucide-react'
import { Avatar, Badge, Button, buttonStyles, Card, CompanyMark } from '@/components/ui'
import { JobCard } from '@/components/jobs/JobCard'
import { companies } from '@/data/mock'
import { formatSalary } from '@/lib/format'
import { useApp } from '@/lib/store'
import { cn, pluralize } from '@/lib/utils'

const popular = ['Product design', 'Engineering', 'Remote', 'Climate', 'Data']

export function HomePage() {
  const { jobs } = useApp()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [location, setLocation] = useState('')

  const published = useMemo(() => jobs.filter((job) => job.status === 'published'), [jobs])
  const featured = published.filter((job) => job.featured).slice(0, 4)
  const spotlight = published.find((job) => job.featured) ?? published[0]

  const categories = useMemo(() => {
    const counts = new Map<string, number>()
    for (const job of published) counts.set(job.category, (counts.get(job.category) ?? 0) + 1)
    return [...counts.entries()].sort((a, b) => b[1] - a[1])
  }, [published])

  const onSearch = (event: FormEvent) => {
    event.preventDefault()
    const params = new URLSearchParams()
    if (query.trim()) params.set('q', query.trim())
    if (location.trim()) params.set('location', location.trim())
    navigate(`/jobs${params.size ? `?${params.toString()}` : ''}`)
  }

  const spotlightCompany = spotlight ? companies.find((c) => c.id === spotlight.companyId) : undefined

  return (
    <div>
      {/* ---------------------------------------------------------- Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="pointer-events-none absolute inset-0 bg-line-grid opacity-60 [mask-image:radial-gradient(ellipse_at_top_left,black_10%,transparent_62%)]" aria-hidden />
        <div className="relative mx-auto grid w-full max-w-7xl gap-14 px-4 pb-16 pt-14 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-10 lg:px-8 lg:pb-24 lg:pt-20">
          <div className="animate-rise">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1 text-[11px] text-muted-foreground shadow-2xs">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-foreground opacity-40" />
                <span className="relative inline-flex size-1.5 rounded-full bg-foreground" />
              </span>
              {pluralize(published.length, 'open role')} · updated daily
            </div>

            <h1 className="mt-6 text-balance text-[clamp(2.9rem,7.2vw,5.25rem)] font-semibold leading-[0.96] tracking-[-0.045em]">
              Find work
              <br />
              that fits
              <br />
              <span className="text-muted-foreground">your life.</span>
            </h1>

            <p className="mt-6 max-w-md text-pretty text-[15px] leading-relaxed text-muted-foreground">
              A calmer job portal for thoughtful people. Browse real roles, follow companies you
              believe in, and keep every application in one place.
            </p>

            <form
              onSubmit={onSearch}
              className="mt-8 flex max-w-xl flex-col gap-1 rounded-xl border border-border bg-card p-1.5 shadow-sm sm:flex-row sm:items-center"
              role="search"
              aria-label="Search jobs"
            >
              <div className="flex min-w-0 flex-1 items-center gap-2 px-2.5 py-2">
                <Search className="size-4 shrink-0 text-muted-foreground" aria-hidden />
                <label htmlFor="hero-q" className="sr-only">
                  Job title, company, or keyword
                </label>
                <input
                  id="hero-q"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Role, company, or keyword"
                  className="w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                />
              </div>
              <span className="hidden h-6 w-px bg-border sm:block" aria-hidden />
              <div className="flex min-w-0 flex-1 items-center gap-2 px-2.5 py-2">
                <MapPin className="size-4 shrink-0 text-muted-foreground" aria-hidden />
                <label htmlFor="hero-location" className="sr-only">
                  Location
                </label>
                <input
                  id="hero-location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="City or remote"
                  className="w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                />
              </div>
              <Button type="submit" size="lg" className="sm:w-auto">
                Search
                <ArrowRight />
              </Button>
            </form>

            <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1.5 text-xs text-muted-foreground">
              <span className="mr-1">Popular:</span>
              {popular.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => navigate(`/jobs?q=${encodeURIComponent(term)}`)}
                  className="rounded-full border border-border px-2.5 py-1 text-[11px] transition-colors hover:border-foreground/30 hover:text-foreground"
                >
                  {term}
                </button>
              ))}
            </div>

            <dl className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
              {[
                ['1,240+', 'companies hiring'],
                ['8,400', 'open roles'],
                ['94%', 'employer response'],
              ].map(([value, label]) => (
                <div key={label}>
                  <dt className="sr-only">{label}</dt>
                  <dd className="font-mono text-lg font-medium tabular tracking-tight">{value}</dd>
                  <dd className="text-[11px] text-muted-foreground">{label}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Spotlight card composition */}
          {spotlight && spotlightCompany && (
            <div className="relative mx-auto hidden w-full max-w-sm lg:block" aria-hidden>
              <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-xl border border-border bg-muted/50" />
              <Card className="relative p-5 shadow-lg animate-rise [animation-delay:120ms]">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <CompanyMark name={spotlightCompany.name} />
                    <div>
                      <p className="text-sm font-medium leading-tight">{spotlightCompany.name}</p>
                      <p className="mt-0.5 text-[11px] text-muted-foreground">{spotlightCompany.location}</p>
                    </div>
                  </div>
                  <Badge variant="secondary" className="gap-1">
                    <Sparkles className="size-3" /> Featured
                  </Badge>
                </div>

                <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                  Now hiring
                </p>
                <h2 className="mt-1.5 text-2xl font-semibold leading-tight tracking-tight">
                  {spotlight.title}
                </h2>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  <Badge variant="outline">Hybrid</Badge>
                  <Badge variant="outline">Full-time</Badge>
                  <Badge variant="outline">Senior</Badge>
                </div>

                <dl className="mt-5 grid grid-cols-2 gap-3 border-y border-border py-3.5">
                  <div>
                    <dt className="text-[10px] uppercase tracking-wide text-muted-foreground">Salary</dt>
                    <dd className="mt-0.5 font-mono text-[13px] font-medium tabular">
                      {formatSalary(spotlight.salaryMin, spotlight.salaryMax)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-wide text-muted-foreground">Location</dt>
                    <dd className="mt-0.5 text-[13px]">{spotlight.location}</dd>
                  </div>
                </dl>

                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center -space-x-2">
                    {['Maya Chen', 'Jonah Park', 'Priya Natarajan', 'Marcus Webb'].map((name) => (
                      <Avatar key={name} name={name} size="xs" className="ring-2 ring-card" />
                    ))}
                    <span className="ml-3 text-[11px] text-muted-foreground">+8 applicants</span>
                  </div>
                  <span className="flex size-8 items-center justify-center rounded-full bg-foreground text-background">
                    <ArrowUpRight className="size-4" />
                  </span>
                </div>
              </Card>

              <div className="absolute -bottom-11 left-8 flex items-center gap-2 rounded-lg border border-border bg-popover px-3 py-2 shadow-md animate-rise [animation-delay:260ms]">
                <CheckCircle2 className="size-4" />
                <div className="text-[11px] leading-tight">
                  <p className="font-medium">Interview scheduled</p>
                  <p className="text-muted-foreground">Friday · 11:00 AM</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ------------------------------------------------- Company strip */}
      <section aria-label="Companies hiring on Hireline" className="border-b border-border py-5">
        <div className="mx-auto flex w-full max-w-7xl items-center gap-6 overflow-hidden px-4 sm:px-6 lg:px-8">
          <span className="hidden shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground sm:block">
            Hiring now
          </span>
          <div className="relative flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
            <div className="flex w-max animate-marquee items-center gap-10">
              {[...companies, ...companies].map((company, i) => (
                <span
                  key={`${company.id}-${i}`}
                  className={cn(
                    'flex items-center gap-2 whitespace-nowrap text-sm text-muted-foreground transition-colors hover:text-foreground',
                    i % 3 === 0 && 'font-semibold tracking-tight',
                    i % 3 === 1 && 'font-mono text-xs uppercase tracking-wider',
                    i % 3 === 2 && 'font-serif italic',
                  )}
                >
                  <span className="size-1 rounded-full bg-current opacity-50" aria-hidden />
                  {company.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------- Featured jobs */}
      <section className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              Handpicked
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">Featured roles</h2>
            <p className="mt-1.5 max-w-md text-sm text-muted-foreground">
              Roles from teams with clear expectations, transparent pay, and a real hiring process.
            </p>
          </div>
          <Link to="/jobs" className={buttonStyles({ variant: 'outline', size: 'sm' })}>
            Browse all jobs
            <ArrowRight />
          </Link>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {featured.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      </section>

      {/* ---------------------------------------------------- Categories */}
      <section className="border-y border-border bg-muted/30">
        <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                Explore
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                Browse by discipline
              </h2>
            </div>
            <p className="max-w-xs text-sm text-muted-foreground">
              Every role is categorized by the work, not just the department.
            </p>
          </div>

          <div className="mt-8 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {categories.map(([category, count]) => (
              <Link
                key={category}
                to={`/jobs?category=${encodeURIComponent(category)}`}
                className="group flex items-center justify-between gap-3 bg-background px-5 py-5 transition-colors hover:bg-muted"
              >
                <div>
                  <p className="text-sm font-medium">{category}</p>
                  <p className="mt-0.5 font-mono text-[11px] text-muted-foreground">
                    {pluralize(count, 'role')}
                  </p>
                </div>
                <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" aria-hidden />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------------------------------- How it works */}
      <section className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.4fr] lg:gap-16">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              How Hireline works
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              Less applying.
              <br />
              More deciding.
            </h2>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
              We built the portal we wanted to use: fast search, honest job posts, and a dashboard
              that tells you what is actually happening.
            </p>
            <Link to="/register" className={buttonStyles({ variant: 'primary', size: 'md', className: 'mt-6' })}>
              Create a free account
              <ArrowRight />
            </Link>
          </div>

          <ol className="divide-y divide-border border-y border-border">
            {[
              {
                title: 'Build a profile worth reading',
                body: 'Add your headline, skills, and resume once. Every application stays consistent without retyping.',
              },
              {
                title: 'Find roles that fit',
                body: 'Filter by type, work mode, experience, and pay. Save anything interesting and come back to it.',
              },
              {
                title: 'Apply and track everything',
                body: 'Follow each application from applied to interview to offer. No spreadsheet, no lost emails.',
              },
            ].map((step, i) => (
              <li key={step.title} className="grid gap-3 py-6 sm:grid-cols-[3rem_1fr] sm:gap-6">
                <span className="font-mono text-xs tabular text-muted-foreground">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="text-base font-medium">{step.title}</h3>
                  <p className="mt-1 max-w-md text-sm leading-relaxed text-muted-foreground">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ----------------------------------------------------- Testimonial */}
      <section className="border-t border-border">
        <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-14 sm:px-6 lg:grid-cols-[0.6fr_1.4fr] lg:px-8 lg:py-20">
          <div className="flex items-start gap-3">
            <Avatar name="Elena Rossi" size="md" />
            <div className="text-sm">
              <p className="font-medium">Elena Rossi</p>
              <p className="text-xs text-muted-foreground">Design systems · hired at Monospace</p>
            </div>
          </div>
          <blockquote className="max-w-3xl">
            <p className="text-balance text-xl font-medium leading-snug tracking-tight sm:text-2xl lg:text-[28px]">
              “The whole process took eleven days and I always knew where I stood. It felt less like
              shouting into a void and more like a conversation.”
            </p>
          </blockquote>
        </div>
      </section>

      {/* ---------------------------------------------------- For employers */}
      <section className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
        <div className="overflow-hidden rounded-2xl bg-primary text-primary-foreground">
          <div className="grid gap-10 p-7 sm:p-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:p-14">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] opacity-60">
                For employers
              </p>
              <h2 className="mt-3 max-w-xl text-balance text-3xl font-semibold leading-[1.05] tracking-tight sm:text-4xl lg:text-5xl">
                Hiring? Meet your next great teammate.
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed opacity-70">
                Post a role in minutes, see every candidate in one pipeline, and keep applicants
                informed without a spreadsheet.
              </p>
              <div className="mt-7 flex flex-wrap gap-2.5">
                <Link
                  to="/employer/jobs/new"
                  className={buttonStyles({
                    variant: 'outline',
                    size: 'md',
                    className: 'border-transparent bg-primary-foreground text-primary hover:bg-primary-foreground/85',
                  })}
                >
                  Post a job
                  <ArrowRight />
                </Link>
                <Link
                  to="/employer"
                  className={buttonStyles({
                    variant: 'ghost',
                    size: 'md',
                    className: 'text-primary-foreground hover:bg-primary-foreground/10',
                  })}
                >
                  <Briefcase />
                  Employer dashboard
                </Link>
              </div>
            </div>

            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-primary-foreground/15 bg-primary-foreground/15">
              {[
                ['18 days', 'median time to hire'],
                ['94%', 'applicant response rate'],
                ['2.4k', 'teams hiring'],
                ['4.9/5', 'employer rating'],
              ].map(([value, label]) => (
                <div key={label} className="bg-primary p-5">
                  <dt className="sr-only">{label}</dt>
                  <dd className="font-mono text-xl font-medium tabular tracking-tight">{value}</dd>
                  <dd className="mt-1 text-[11px] opacity-60">{label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </div>
  )
}
