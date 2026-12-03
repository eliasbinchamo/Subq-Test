import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  Check,
  Circle,
  FileText,
  MapPin,
  MessageSquare,
  Sparkles,
  User,
} from 'lucide-react'
import { JobCard } from '@/components/jobs/JobCard'
import {
  Badge,
  Button,
  buttonStyles,
  Card,
  CompanyMark,
  Progress,
  StatusBadge,
} from '@/components/ui'
import {
  DEMO_SEEKER_ID,
  companies,
  interviews,
} from '@/data/mock'
import { formatDateTime, timeAgo } from '@/lib/format'
import { useApp } from '@/lib/store'
import { pluralize } from '@/lib/utils'

const checklist = [
  { label: 'Add a headline', done: true },
  { label: 'Upload a resume', done: true },
  { label: 'List at least 5 skills', done: true, hint: '4 of 5' },
  { label: 'Add a portfolio link', done: false },
  { label: 'Set your job preferences', done: false },
]

export function SeekerOverview() {
  const { seeker, applications, savedJobIds, jobs } = useApp()
  const firstName = seeker.fullName.split(' ')[0]

  const myApplications = applications.filter((a) => a.applicantId === DEMO_SEEKER_ID)
  const active = myApplications.filter((a) => !['rejected', 'withdrawn', 'hired'].includes(a.status))
  const interviewsCount = myApplications.filter((a) => a.status === 'interview').length
  const offers = myApplications.filter((a) => a.status === 'offer' || a.status === 'hired').length

  const nextInterview = interviews.find((iv) =>
    myApplications.some((a) => a.id === iv.applicationId),
  )
  const interviewApplication = myApplications.find((a) => a.id === nextInterview?.applicationId)
  const interviewJob = jobs.find((j) => j.id === interviewApplication?.jobId)
  const interviewCompany = companies.find((c) => c.id === interviewJob?.companyId)

  const completed = checklist.filter((item) => item.done).length
  const strength = Math.round((completed / checklist.length) * 100)

  const recommended = jobs
    .filter(
      (job) =>
        job.status === 'published' &&
        !myApplications.some((a) => a.jobId === job.id) &&
        !savedJobIds.includes(job.id),
    )
    .slice(0, 2)

  const stats = [
    { label: 'Active applications', value: active.length, hint: `${myApplications.length} total`, icon: FileText },
    { label: 'Saved jobs', value: savedJobIds.length, hint: 'Ready to revisit', icon: Bookmark },
    { label: 'Interviews', value: interviewsCount + offers, hint: '1 upcoming', icon: MessageSquare },
    { label: 'Profile strength', value: `${strength}%`, hint: 'Almost there', icon: User },
  ]

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Job seeker dashboard
          </p>
          <h1 className="mt-1.5 text-2xl font-semibold tracking-tight sm:text-3xl">
            Welcome back, {firstName}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {active.length > 0
              ? `You have ${pluralize(active.length, 'active application')} and ${pluralize(savedJobIds.length, 'saved role')}.`
              : 'Your next role is one good search away.'}
          </p>
        </div>
        <Link to="/jobs" className={buttonStyles({ variant: 'primary', size: 'md' })}>
          Browse jobs
          <ArrowRight />
        </Link>
      </div>

      {/* Stats */}
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-card p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <dt className="text-xs text-muted-foreground">{stat.label}</dt>
              <stat.icon className="size-3.5 text-muted-foreground" aria-hidden />
            </div>
            <dd className="mt-3 font-mono text-2xl font-medium tabular tracking-tight">{stat.value}</dd>
            <dd className="mt-0.5 text-[11px] text-muted-foreground">{stat.hint}</dd>
          </div>
        ))}
      </dl>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
        {/* Recent applications */}
        <Card className="self-start overflow-hidden">
          <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-4">
            <div>
              <h2 className="text-sm font-semibold">Recent applications</h2>
              <p className="mt-0.5 text-xs text-muted-foreground">Everything you have in flight.</p>
            </div>
            <Link
              to="/seeker/applications"
              className="inline-flex items-center gap-1 text-xs font-medium underline-offset-4 hover:underline"
            >
              View all
              <ArrowUpRight className="size-3" aria-hidden />
            </Link>
          </div>

          {myApplications.length > 0 ? (
            <ul className="divide-y divide-border">
              {myApplications.slice(0, 5).map((application) => {
                const job = jobs.find((j) => j.id === application.jobId)
                const company = companies.find((c) => c.id === job?.companyId)
                if (!job) return null
                return (
                  <li key={application.id}>
                    <Link
                      to={`/jobs/${job.slug}`}
                      className="flex items-center gap-3 px-5 py-3.5 transition-colors hover:bg-muted/40"
                    >
                      <CompanyMark name={company?.name ?? 'Hireline'} size="sm" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[13px] font-medium leading-tight">{job.title}</p>
                        <p className="mt-0.5 truncate text-[11px] text-muted-foreground">
                          {company?.name} · applied {timeAgo(application.createdAt)}
                        </p>
                      </div>
                      <StatusBadge status={application.status} />
                    </Link>
                  </li>
                )
              })}
            </ul>
          ) : (
            <div className="px-5 py-12 text-center">
              <p className="text-sm font-medium">No applications yet</p>
              <p className="mx-auto mt-1 max-w-xs text-xs text-muted-foreground">
                When you apply to a role it will show up here with its live status.
              </p>
              <Link to="/jobs" className="mt-4 inline-block">
                <Button variant="outline" size="sm">
                  Find your first role
                </Button>
              </Link>
            </div>
          )}
        </Card>

        <div className="space-y-6">
          {/* Next interview */}
          <Card className="p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold">Next interview</h2>
              <Badge variant="secondary">
                {nextInterview ? 'Upcoming' : 'None scheduled'}
              </Badge>
            </div>
            {nextInterview ? (
              <>
                <div className="mt-4 flex items-start gap-3">
                  <div className="flex w-12 shrink-0 flex-col items-center rounded-md border border-border py-1.5">
                    <span className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
                      {new Date(nextInterview.scheduledAt).toLocaleDateString('en-US', { month: 'short' })}
                    </span>
                    <span className="font-mono text-lg font-medium leading-tight">
                      {new Date(nextInterview.scheduledAt).getDate()}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">{interviewJob?.title ?? 'Interview'}</p>
                    <p className="mt-0.5 truncate text-xs text-muted-foreground">
                      {interviewCompany ? `${interviewCompany.name} · ` : ''}
                      {formatDateTime(nextInterview.scheduledAt)}
                    </p>
                    <p className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
                      <MapPin className="size-3" aria-hidden />
                      {nextInterview.location}
                    </p>
                  </div>
                </div>
                <p className="mt-3 rounded-md bg-muted/60 px-3 py-2 text-xs leading-relaxed text-muted-foreground">
                  {nextInterview.notes}
                </p>
                <div className="mt-3 flex gap-2">
                  <Button size="sm" variant="outline" className="flex-1">
                    Prepare
                  </Button>
                  <Button size="sm" className="flex-1">
                    View details
                  </Button>
                </div>
              </>
            ) : (
              <p className="mt-3 text-sm text-muted-foreground">
                No interviews scheduled. Keep applying — good things take a minute.
              </p>
            )}
          </Card>

          {/* Profile checklist */}
          <Card className="p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold">Profile strength</h2>
              <span className="font-mono text-xs text-muted-foreground">{strength}%</span>
            </div>
            <Progress value={strength} className="mt-3" />
            <ul className="mt-4 space-y-2.5">
              {[
                { label: 'Add your headline', done: true },
                { label: 'Upload a resume', done: true },
                { label: 'Add a portfolio link', done: false },
              ].map((item) => (
                <li key={item.label} className="flex items-center gap-2 text-sm">
                  {item.done ? (
                    <Check className="size-4 shrink-0 text-foreground" aria-hidden />
                  ) : (
                    <Circle className="size-4 shrink-0 text-muted-foreground/50" aria-hidden />
                  )}
                  <span className={item.done ? 'text-muted-foreground line-through' : ''}>{item.label}</span>
                </li>
              ))}
            </ul>
            <Link to="/seeker/profile" className="mt-4 block">
              <Button variant="outline" size="sm" className="w-full">
                Finish your profile
              </Button>
            </Link>
          </Card>
        </div>
      </div>

      {/* Recommended */}
      <section aria-labelledby="recommended">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="recommended" className="flex items-center gap-2 text-lg font-semibold tracking-tight">
              <Sparkles className="size-4" aria-hidden />
              Recommended for you
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Based on your saved roles and design experience.
            </p>
          </div>
          <Link to="/jobs" className="inline-flex items-center gap-1 text-xs font-medium underline-offset-4 hover:underline">
            See all roles
            <ArrowUpRight className="size-3" aria-hidden />
          </Link>
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {recommended.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      </section>
    </div>
  )
}
