import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowUpRight,
  Briefcase,
  CalendarDays,
  Check,
  ChevronRight,
  Globe,
  MapPin,
  Plus,
  Users,
} from 'lucide-react'
import { JobCard } from '@/components/jobs/JobCard'
import { Badge, Button, buttonStyles, Card, CompanyMark, EmptyState } from '@/components/ui'
import { companies } from '@/data/mock'
import { useApp } from '@/lib/store'
import { pluralize } from '@/lib/utils'

export function CompanyDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const { jobs, toast } = useApp()
  const [following, setFollowing] = useState(false)

  const company = companies.find((c) => c.slug === slug)
  if (!company) {
    return (
      <div className="mx-auto w-full max-w-3xl px-4 py-20 sm:px-6">
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">404</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">Company not found</h1>
        <Link to="/companies" className="mt-6 inline-block">
          <Button variant="outline">Back to companies</Button>
        </Link>
      </div>
    )
  }

  const openJobs = jobs.filter((j) => j.companyId === company.id && j.status === 'published')

  const toggleFollow = () => {
    setFollowing((v) => !v)
    toast(following ? `Unfollowed ${company.name}` : `Following ${company.name}`, following ? undefined : 'You will see their new roles first.')
  }

  return (
    <div>
      <section className="border-b border-border bg-muted/20">
        <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <li>
                <Link to="/companies" className="transition-colors hover:text-foreground">
                  Companies
                </Link>
              </li>
              <ChevronRight className="size-3" aria-hidden />
              <li className="text-foreground">{company.name}</li>
            </ol>
          </nav>

          <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div className="flex min-w-0 items-start gap-4 sm:gap-5">
              <CompanyMark name={company.name} size="lg" />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{company.name}</h1>
                  <Badge variant="outline" className="gap-1">
                    <Check className="size-3" aria-hidden /> Verified
                  </Badge>
                </div>
                <p className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="size-3.5" aria-hidden /> {company.location}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Briefcase className="size-3.5" aria-hidden /> {company.industry}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Users className="size-3.5" aria-hidden /> {company.companySize} employees
                  </span>
                </p>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                  {company.description}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <Button variant={following ? 'outline' : 'primary'} onClick={toggleFollow} aria-pressed={following}>
                {following ? <Check /> : <Plus />}
                {following ? 'Following' : 'Follow'}
              </Button>
              <a
                href={company.website}
                target="_blank"
                rel="noreferrer"
                className={buttonStyles({ variant: 'outline', size: 'md' })}
              >
                <Globe />
                Website
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div className="min-w-0">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                  Careers
                </p>
                <h2 className="mt-1.5 text-2xl font-semibold tracking-tight">
                  Open roles
                  <span className="ml-2 font-mono text-base font-normal text-muted-foreground">
                    {openJobs.length}
                  </span>
                </h2>
              </div>
              <Link to="/jobs" className="text-sm underline-offset-4 hover:underline">
                All jobs
              </Link>
            </div>

            {openJobs.length > 0 ? (
              <div className="mt-5 space-y-3">
                {openJobs.map((job) => (
                  <JobCard key={job.id} job={job} />
                ))}
              </div>
            ) : (
              <EmptyState
                className="mt-5"
                title="No open roles right now"
                description={`${company.name} is not hiring on Hireline at the moment. Follow them to hear when that changes.`}
                action={
                  <Button variant="outline" size="sm" onClick={toggleFollow}>
                    {following ? 'Following' : 'Follow company'}
                  </Button>
                }
              />
            )}
          </div>

          <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
            <Card className="p-5">
              <h2 className="text-sm font-semibold">Company details</h2>
              <dl className="mt-4 space-y-3 text-[13px]">
                <div className="flex items-center justify-between gap-3">
                  <dt className="flex items-center gap-2 text-muted-foreground">
                    <Globe className="size-3.5" aria-hidden /> Website
                  </dt>
                  <dd>
                    <a
                      href={company.website}
                      target="_blank"
                      rel="noreferrer"
                      className="underline-offset-4 hover:underline"
                    >
                      {company.website.replace('https://', '')}
                    </a>
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="flex items-center gap-2 text-muted-foreground">
                    <Users className="size-3.5" aria-hidden /> Team size
                  </dt>
                  <dd className="font-medium">{company.companySize}</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="flex items-center gap-2 text-muted-foreground">
                    <CalendarDays className="size-3.5" aria-hidden /> Founded
                  </dt>
                  <dd className="font-medium">{company.foundedYear}</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="size-3.5" aria-hidden /> HQ
                  </dt>
                  <dd className="text-right font-medium">{company.location}</dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="flex items-center gap-2 text-muted-foreground">
                    <Briefcase className="size-3.5" aria-hidden /> Open roles
                  </dt>
                  <dd className="font-medium">{openJobs.length}</dd>
                </div>
              </dl>
            </Card>

            <Card className="overflow-hidden">
              <div className="bg-primary p-5 text-primary-foreground">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] opacity-60">
                  Hiring at {company.name}?
                </p>
                <p className="mt-2 text-lg font-medium leading-snug">Post a role and meet your next teammate.</p>
                <Link
                  to="/employer/jobs/new"
                  className={buttonStyles({
                    variant: 'outline',
                    size: 'sm',
                    className:
                      'mt-4 border-transparent bg-primary-foreground text-primary hover:bg-primary-foreground/85',
                  })}
                >
                  Post a job
                  <ArrowUpRight />
                </Link>
              </div>
            </Card>

            <p className="px-1 text-[11px] leading-relaxed text-muted-foreground">
              Company information is provided by the employer and shown here for demo purposes.
              {pluralize(openJobs.length, ' role')} currently listed.
            </p>
          </aside>
        </div>
      </div>
    </div>
  )
}
