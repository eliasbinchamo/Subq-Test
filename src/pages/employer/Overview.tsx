import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  CalendarClock,
  ChevronRight,
  FileText,
  Plus,
  Users,
} from 'lucide-react'
import {
  Avatar,
  Badge,
  Button,
  buttonStyles,
  Card,
  CompanyMark,
  EmptyState,
  StatusBadge,
} from '@/components/ui'
import { interviews, users } from '@/data/mock'
import { applicationStatusLabel, formatDateTime, timeAgo } from '@/lib/format'
import type { ApplicationStatus } from '@/data/types'
import { useApp } from '@/lib/store'
import { cn, pluralize } from '@/lib/utils'

const pipelineStages: ApplicationStatus[] = ['applied', 'screening', 'interview', 'offer', 'hired']

export function EmployerOverview() {
  const { employer, employerCompany, jobs, applications } = useApp()

  const companyJobs = jobs.filter((j) => j.companyId === employerCompany.id)
  const jobIds = new Set(companyJobs.map((j) => j.id))
  const companyApplications = applications
    .filter((a) => jobIds.has(a.jobId))
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

  const activeJobs = companyJobs.filter((j) => j.status === 'published')
  const hires = companyApplications.filter((a) => a.status === 'hired').length
  const inInterview = companyApplications.filter((a) => a.status === 'interview').length

  const pipeline = pipelineStages.map((stage) => ({
    stage,
    count: companyApplications.filter((a) => a.status === stage).length,
  }))
  const pipelineMax = Math.max(1, ...pipeline.map((p) => p.count))

  const nextInterview = interviews
    .filter((iv) => companyApplications.some((a) => a.id === iv.applicationId))
    .sort((a, b) => new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime())[0]
  const nextInterviewApplication = companyApplications.find((a) => a.id === nextInterview?.applicationId)
  const nextInterviewJob = jobs.find((j) => j.id === nextInterviewApplication?.jobId)
  const nextInterviewCandidate = users.find((u) => u.id === nextInterviewApplication?.applicantId)

  const stats = [
    { label: 'Active jobs', value: activeJobs.length, hint: `${companyJobs.length} total`, icon: Briefcase },
    { label: 'Applicants', value: companyApplications.length, hint: '+4 this week', icon: Users },
    { label: 'In interview', value: inInterview, hint: 'Needs scheduling', icon: CalendarClock },
    { label: 'Hires this month', value: hires, hint: 'Across all roles', icon: FileText },
  ]

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Employer dashboard
          </p>
          <h1 className="mt-1.5 text-2xl font-semibold tracking-tight sm:text-3xl">
            Hiring at {employerCompany.name}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Welcome back, {employer.fullName.split(' ')[0]}. You have{' '}
            {pluralize(companyApplications.length, 'candidate')} across your roles.
          </p>
        </div>
        <div className="flex gap-2">
          <Link to={`/companies/${employerCompany.slug}`} className={buttonStyles({ variant: 'outline', size: 'md' })}>
            View profile
            <ArrowUpRight />
          </Link>
          <Link to="/employer/jobs/new" className={buttonStyles({ variant: 'primary', size: 'md' })}>
            <Plus />
            Post a job
          </Link>
        </div>
      </div>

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

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        {/* Recent applicants */}
        <Card className="self-start overflow-hidden">
          <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-4">
            <div>
              <h2 className="text-sm font-semibold">Recent applicants</h2>
              <p className="mt-0.5 text-xs text-muted-foreground">Newest across all your roles.</p>
            </div>
            <Link
              to="/employer/candidates"
              className="inline-flex items-center gap-1 text-xs font-medium underline-offset-4 hover:underline"
            >
              View pipeline
              <ArrowUpRight className="size-3" aria-hidden />
            </Link>
          </div>

          {companyApplications.length > 0 ? (
            <ul className="divide-y divide-border">
              {companyApplications.slice(0, 5).map((application) => {
                const job = jobs.find((j) => j.id === application.jobId)
                const candidate = users.find((u) => u.id === application.applicantId)
                return (
                  <li key={application.id}>
                    <Link
                      to="/employer/candidates"
                      className="flex items-center gap-3 px-5 py-3.5 transition-colors hover:bg-muted/40"
                    >
                      <Avatar name={candidate?.fullName ?? 'Candidate'} size="sm" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[13px] font-medium leading-tight">
                          {candidate?.fullName}
                        </p>
                        <p className="mt-0.5 truncate text-[11px] text-muted-foreground">
                          {job?.title} · {timeAgo(application.createdAt)}
                        </p>
                      </div>
                      <StatusBadge status={application.status} />
                    </Link>
                  </li>
                )
              })}
            </ul>
          ) : (
            <EmptyState
              className="m-5"
              title="No applicants yet"
              description="Publish a role and share it to start receiving candidates."
              action={
                <Link to="/employer/jobs/new">
                  <Button size="sm" variant="outline">
                    Post a job
                  </Button>
                </Link>
              }
            />
          )}
        </Card>

        <div className="space-y-6">
          {/* Pipeline snapshot */}
          <Card className="p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold">Pipeline</h2>
              <Badge variant="secondary">{companyApplications.length} candidates</Badge>
            </div>
            <ul className="mt-4 space-y-3">
              {pipeline.map((item) => (
                <li key={item.stage}>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className={item.count ? 'font-medium' : 'text-muted-foreground'}>
                      {applicationStatusLabel[item.stage]}
                    </span>
                    <span className="font-mono tabular text-muted-foreground">{item.count}</span>
                  </div>
                  <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-muted">
                    <div
                      className={cn('h-full rounded-full bg-foreground transition-[width]', item.count === 0 && 'opacity-0')}
                      style={{ width: `${Math.max(6, (item.count / pipelineMax) * 100)}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
            <Link to="/employer/candidates" className="mt-4 block">
              <Button variant="outline" size="sm" className="w-full">
                Manage candidates
                <ArrowRight />
              </Button>
            </Link>
          </Card>

          {/* Next interview */}
          <Card className="p-5">
            <h2 className="text-sm font-semibold">Next interview</h2>
            {nextInterview ? (
              <div className="mt-3">
                <p className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                  <CalendarClock className="size-3" aria-hidden />
                  {formatDateTime(nextInterview.scheduledAt)}
                </p>
                <div className="mt-3 flex items-center gap-3">
                  <Avatar name={nextInterviewCandidate?.fullName ?? 'Candidate'} size="sm" />
                  <div className="min-w-0">
                    <p className="truncate text-[13px] font-medium">{nextInterviewCandidate?.fullName}</p>
                    <p className="truncate text-[11px] text-muted-foreground">
                      {nextInterviewJob?.title}
                    </p>
                  </div>
                </div>
                <p className="mt-3 rounded-md bg-muted/60 px-3 py-2 text-[11px] leading-relaxed text-muted-foreground">
                  {nextInterview.location}
                </p>
              </div>
            ) : (
              <p className="mt-2 text-xs text-muted-foreground">
                Nothing on the calendar. Move a candidate to interview to schedule one.
              </p>
            )}
          </Card>
        </div>
      </div>

      {/* Active jobs */}
      <Card className="overflow-hidden">
        <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-4">
          <div>
            <h2 className="text-sm font-semibold">Your open roles</h2>
            <p className="mt-0.5 text-xs text-muted-foreground">Live listings and their activity.</p>
          </div>
          <Link to="/employer/jobs" className="text-xs font-medium underline-offset-4 hover:underline">
            Manage all
          </Link>
        </div>

        {activeJobs.length > 0 ? (
          <ul className="divide-y divide-border">
            {activeJobs.slice(0, 4).map((job) => {
              const applicants = applications.filter((a) => a.jobId === job.id).length
              return (
                <li key={job.id} className="flex items-center gap-3 px-5 py-3.5">
                  <CompanyMark name={employerCompany.name} size="sm" />
                  <div className="min-w-0 flex-1">
                    <Link
                      to={`/jobs/${job.slug}`}
                      className="truncate text-[13px] font-medium underline-offset-4 hover:underline"
                    >
                      {job.title}
                    </Link>
                    <p className="mt-0.5 truncate text-[11px] text-muted-foreground">
                      {job.location} · posted {timeAgo(job.createdAt)}
                    </p>
                  </div>
                  <div className="hidden items-center gap-2 sm:flex">
                    <Badge variant="secondary">{pluralize(applicants, 'applicant')}</Badge>
                    <Badge variant="outline">Published</Badge>
                  </div>
                  <Link to="/employer/jobs" aria-label={`Manage ${job.title}`} className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
                    <ChevronRight className="size-4" />
                  </Link>
                </li>
              )
            })}
          </ul>
        ) : (
          <EmptyState
            className="m-5"
            title="No active roles"
            description="Post your first role to start building a pipeline."
            action={
              <Link to="/employer/jobs/new">
                <Button size="sm" variant="outline">
                  Post a job
                </Button>
              </Link>
            }
          />
        )}
      </Card>
    </div>
  )
}
