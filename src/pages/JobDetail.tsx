import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowUpRight,
  Bookmark,
  Briefcase,
  Check,
  ChevronRight,
  Clock,
  Flag,
  Globe,
  MapPin,
  Share2,
  Users,
} from 'lucide-react'
import { ApplyDialog } from '@/components/jobs/ApplyDialog'
import { JobCard } from '@/components/jobs/JobCard'
import {
  Badge,
  Button,
  Card,
  CompanyMark,
  EmptyState,
  Separator,
  StatusBadge,
} from '@/components/ui'
import { companies, skillsForJob } from '@/data/mock'
import {
  experienceLabel,
  formatDate,
  formatSalary,
  jobTypeLabel,
  timeAgo,
  workModeLabel,
} from '@/lib/format'
import { useApp } from '@/lib/store'
import { cn } from '@/lib/utils'

const benefits = [
  'Medical, dental, and vision covered for you and your family',
  '401(k) with a 4% match and no vesting cliff',
  'Flexible PTO with a 3-week minimum',
  'Home office stipend and annual learning budget',
  '16 weeks of parental leave for all parents',
]

const process = [
  ['Intro call', '30 min with a recruiter'],
  ['Craft review', '45 min with the team'],
  ['Team interviews', '2 hrs, no take-home'],
  ['Offer', 'References and a call'],
]

export function JobDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const { jobs, isSaved, toggleSavedJob, hasApplied, toast } = useApp()
  const [applyOpen, setApplyOpen] = useState(false)

  const job = jobs.find((j) => j.slug === slug || j.id === slug)
  const company = job ? companies.find((c) => c.id === job.companyId) : undefined

  if (!job) {
    return (
      <div className="mx-auto flex w-full max-w-3xl flex-col items-start px-4 py-20 sm:px-6">
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">404</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">This role is no longer listed</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          It may have been filled or closed. There are plenty of other good ones.
        </p>
        <Link to="/jobs" className="mt-6">
          <Button variant="outline">
            <ArrowLeft /> Back to all jobs
          </Button>
        </Link>
      </div>
    )
  }

  const saved = isSaved(job.id)
  const applied = hasApplied(job.id)
  const skills = skillsForJob(job.id)
  const similar = jobs
    .filter((j) => j.id !== job.id && j.status === 'published' && j.category === job.category)
    .slice(0, 3)
  const fillers = jobs
    .filter((j) => j.id !== job.id && j.status === 'published' && !similar.includes(j))
    .slice(0, 3 - similar.length)

  const share = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      toast('Link copied', 'Share this role with someone who would be great at it.')
    } catch {
      toast('Could not copy link', 'You can copy the URL from your browser.')
    }
  }

  return (
    <div>
      {/* Header */}
      <section className="border-b border-border bg-muted/20">
        <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
              <li>
                <Link to="/jobs" className="transition-colors hover:text-foreground">
                  Jobs
                </Link>
              </li>
              <ChevronRight className="size-3" aria-hidden />
              <li>
                <Link
                  to={`/jobs?category=${encodeURIComponent(job.category)}`}
                  className="transition-colors hover:text-foreground"
                >
                  {job.category}
                </Link>
              </li>
              <ChevronRight className="size-3" aria-hidden />
              <li className="truncate text-foreground">{job.title}</li>
            </ol>
          </nav>

          <div className="mt-5 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                {applied && <Badge variant="muted">Applied</Badge>}
                {job.featured && <Badge variant="secondary">Featured</Badge>}
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                  Posted {timeAgo(job.createdAt)}
                </span>
              </div>
              <h1 className="mt-2 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
                {job.title}
              </h1>

              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
                <Link
                  to={`/companies/${company?.slug}`}
                  className="flex items-center gap-2 font-medium text-foreground underline-offset-4 hover:underline"
                >
                  <CompanyMark name={company?.name ?? 'Hireline'} size="sm" />
                  {company?.name}
                </Link>
                <span className="flex items-center gap-1.5">
                  <MapPin className="size-3.5" aria-hidden /> {job.location}
                </span>
                <span className="flex items-center gap-1.5">
                  <Briefcase className="size-3.5" aria-hidden /> {jobTypeLabel[job.jobType]}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="size-3.5" aria-hidden /> {workModeLabel[job.workMode]}
                </span>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                <Badge variant="outline">{experienceLabel[job.experienceLevel]}</Badge>
                <Badge variant="outline">{job.category}</Badge>
                <Badge variant="outline">{formatSalary(job.salaryMin, job.salaryMax)}</Badge>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <Button
                variant="outline"
                onClick={() => toggleSavedJob(job.id)}
                aria-pressed={saved}
                aria-label={saved ? 'Remove from saved jobs' : 'Save job'}
              >
                <Bookmark className={cn(saved && 'fill-current')} />
                {saved ? 'Saved' : 'Save'}
              </Button>
              <Button onClick={() => setApplyOpen(true)}>
                {applied ? 'View application' : 'Apply now'}
                <ArrowUpRight />
              </Button>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px]">
          {/* Main content */}
          <article className="min-w-0">
            <section aria-labelledby="about-role">
              <h2 id="about-role" className="text-lg font-semibold tracking-tight">
                About the role
              </h2>
              <div className="mt-3 space-y-4 text-[15px] leading-relaxed text-foreground/80">
                {job.description.split('\n\n').map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}
              </div>
            </section>

            <Separator className="my-8" />

            <section aria-labelledby="responsibilities">
              <h2 id="responsibilities" className="text-lg font-semibold tracking-tight">
                What you’ll do
              </h2>
              <ul className="mt-3 space-y-2.5">
                {job.responsibilities.map((item) => (
                  <li key={item} className="flex gap-2.5 text-[15px] leading-relaxed text-foreground/80">
                    <span className="mt-2 size-1 shrink-0 rounded-full bg-foreground" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            <Separator className="my-8" />

            <section aria-labelledby="requirements">
              <h2 id="requirements" className="text-lg font-semibold tracking-tight">
                What we’re looking for
              </h2>
              <ul className="mt-3 space-y-2.5">
                {job.requirements.map((item) => (
                  <li key={item} className="flex gap-2.5 text-[15px] leading-relaxed text-foreground/80">
                    <Check className="mt-1 size-4 shrink-0 text-muted-foreground" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>

              {skills.length > 0 && (
                <div className="mt-6">
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                    Skills
                  </h3>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {skills.map((skill) => (
                      <Badge key={skill} variant="secondary">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </section>

            <Separator className="my-8" />

            <section aria-labelledby="benefits">
              <h2 id="benefits" className="text-lg font-semibold tracking-tight">
                Benefits
              </h2>
              <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {benefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex gap-2.5 rounded-md border border-border px-3 py-2.5 text-[13px] leading-relaxed text-foreground/80"
                  >
                    <Check className="mt-0.5 size-3.5 shrink-0" aria-hidden />
                    {benefit}
                  </li>
                ))}
              </ul>
            </section>

            <Separator className="my-8" />

            <section aria-labelledby="process">
              <h2 id="process" className="text-lg font-semibold tracking-tight">
                Hiring process
              </h2>
              <ol className="mt-3 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2">
                {process.map(([title, detail], i) => (
                  <li key={title} className="bg-background px-4 py-3.5">
                    <p className="font-mono text-[10px] tabular text-muted-foreground">0{i + 1}</p>
                    <p className="mt-1 text-sm font-medium">{title}</p>
                    <p className="text-xs text-muted-foreground">{detail}</p>
                  </li>
                ))}
              </ol>
            </section>

            <Separator className="my-8" />

            <section aria-labelledby="about-company">
              <h2 id="about-company" className="text-lg font-semibold tracking-tight">
                About {company?.name}
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-foreground/80">{company?.description}</p>
              <Link
                to={`/companies/${company?.slug}`}
                className="mt-4 inline-flex items-center gap-1 text-sm font-medium underline-offset-4 hover:underline"
              >
                View company profile
                <ArrowUpRight className="size-3.5" aria-hidden />
              </Link>
            </section>
          </article>

          {/* Sidebar */}
          <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
            <Card className="p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                Base salary
              </p>
              <p className="mt-1 font-mono text-2xl font-medium tabular tracking-tight">
                {formatSalary(job.salaryMin, job.salaryMax, job.salaryCurrency)}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                USD per year · equity and benefits included
              </p>

              <dl className="mt-4 space-y-2.5 border-y border-border py-4 text-[13px]">
                {[
                  ['Job type', jobTypeLabel[job.jobType]],
                  ['Work mode', workModeLabel[job.workMode]],
                  ['Experience', experienceLabel[job.experienceLevel]],
                  ['Location', job.location],
                  ['Expires', formatDate(job.expiresAt)],
                ].map(([label, value]) => (
                  <div key={label} className="flex items-center justify-between gap-3">
                    <dt className="text-muted-foreground">{label}</dt>
                    <dd className="text-right font-medium">{value}</dd>
                  </div>
                ))}
              </dl>

              <Button className="mt-4 w-full" size="lg" onClick={() => setApplyOpen(true)}>
                {applied ? 'Application sent' : 'Apply now'}
                <ArrowUpRight />
              </Button>
              <div className="mt-2 flex gap-2">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => toggleSavedJob(job.id)}
                  aria-pressed={saved}
                >
                  <Bookmark className={cn(saved && 'fill-current')} />
                  {saved ? 'Saved' : 'Save'}
                </Button>
                <Button variant="outline" className="flex-1" onClick={share}>
                  <Share2 />
                  Share
                </Button>
              </div>

              {applied && (
                <div className="mt-3 flex items-center justify-between gap-2 rounded-md bg-muted px-3 py-2 text-xs">
                  <StatusBadge status="applied" />
                  <Link to="/seeker/applications" className="underline-offset-4 hover:underline">
                    Track it
                  </Link>
                </div>
              )}
            </Card>

            <Card className="p-5">
              <div className="flex items-center gap-3">
                <CompanyMark name={company?.name ?? 'Hireline'} />
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{company?.name}</p>
                  <p className="text-xs text-muted-foreground">{company?.industry}</p>
                </div>
              </div>
              <dl className="mt-4 space-y-2.5 text-[13px]">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="size-3.5" aria-hidden />
                  {company?.location}
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Users className="size-3.5" aria-hidden />
                  {company?.companySize} employees
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Globe className="size-3.5" aria-hidden />
                  <a
                    href={company?.website}
                    target="_blank"
                    rel="noreferrer"
                    className="truncate underline-offset-4 hover:text-foreground hover:underline"
                  >
                    {company?.website.replace('https://', '')}
                  </a>
                </div>
              </dl>
              <Link to={`/companies/${company?.slug}`} className="mt-4 block">
                <Button variant="outline" size="sm" className="w-full">
                  View company
                </Button>
              </Link>
            </Card>

            <button
              type="button"
              onClick={() => toast('Report received', 'Thanks — our team will review this listing.')}
              className="flex w-full items-center justify-center gap-1.5 rounded-md py-2 text-[11px] text-muted-foreground transition-colors hover:text-foreground"
            >
              <Flag className="size-3" aria-hidden />
              Report this job
            </button>
          </aside>
        </div>
      </div>

      {/* Similar jobs */}
      <section className="border-t border-border">
        <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                Keep looking
              </p>
              <h2 className="mt-1.5 text-2xl font-semibold tracking-tight">Similar roles</h2>
            </div>
            <Link
              to={`/jobs?category=${encodeURIComponent(job.category)}`}
              className="text-sm underline-offset-4 hover:underline"
            >
              More in {job.category}
            </Link>
          </div>
          {similar.length + fillers.length > 0 ? (
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[...similar, ...fillers].map((item) => (
                <JobCard key={item.id} job={item} />
              ))}
            </div>
          ) : (
            <EmptyState
              className="mt-6"
              title="No similar roles right now"
              description="Browse the full board to find something adjacent."
              action={
                <Link to="/jobs">
                  <Button variant="outline" size="sm">
                    Browse all jobs
                  </Button>
                </Link>
              }
            />
          )}
        </div>
      </section>

      <ApplyDialog job={job} open={applyOpen} onOpenChange={setApplyOpen} />
    </div>
  )
}
