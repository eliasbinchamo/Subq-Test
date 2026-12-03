import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Briefcase, Eye, Pause, Play, Plus, Search, XCircle } from 'lucide-react'
import {
  Badge,
  Button,
  buttonStyles,
  Card,
  CompanyMark,
  Dialog,
  EmptyState,
  Input,
  Tabs,
} from '@/components/ui'
import type { JobStatus } from '@/data/types'
import { timeAgo } from '@/lib/format'
import { useApp } from '@/lib/store'
import { cn, pluralize } from '@/lib/utils'

const statusMeta: Record<JobStatus, { label: string; className: string }> = {
  published: { label: 'Published', className: 'bg-primary text-primary-foreground border-transparent' },
  paused: { label: 'Paused', className: 'bg-chart-1/15 text-foreground border-chart-1/35' },
  closed: { label: 'Closed', className: 'bg-muted text-muted-foreground border-transparent' },
  draft: { label: 'Draft', className: 'bg-background text-muted-foreground' },
}

export function JobStatusBadge({ status }: { status: JobStatus }) {
  const meta = statusMeta[status]
  return (
    <span
      className={cn(
        'inline-flex w-fit items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium leading-5',
        meta.className,
      )}
    >
      <span className="size-1.5 rounded-full bg-current opacity-60" aria-hidden />
      {meta.label}
    </span>
  )
}

export function EmployerJobs() {
  const { employerCompany, jobs, applications, updateJobStatus } = useApp()
  const [tab, setTab] = useState('all')
  const [search, setSearch] = useState('')
  const [closeTarget, setCloseTarget] = useState<string | null>(null)

  const companyJobs = jobs
    .filter((j) => j.companyId === employerCompany.id)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

  const filtered = companyJobs.filter((job) => {
    const matchesTab = tab === 'all' || job.status === tab
    const matchesSearch = !search.trim() || job.title.toLowerCase().includes(search.trim().toLowerCase())
    return matchesTab && matchesSearch
  })

  const closeJob = companyJobs.find((j) => j.id === closeTarget)
  const applicantCount = (jobId: string) => applications.filter((a) => a.jobId === jobId).length

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Employer
          </p>
          <h1 className="mt-1.5 text-2xl font-semibold tracking-tight sm:text-3xl">Jobs</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {pluralize(companyJobs.length, 'posting')} at {employerCompany.name}.
          </p>
        </div>
        <Link to="/employer/jobs/new" className={buttonStyles({ variant: 'primary', size: 'md' })}>
          <Plus />
          Post a job
        </Link>
      </div>

      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <Tabs
          value={tab}
          onChange={setTab}
          className="min-w-0"
          items={[
            { value: 'all', label: 'All', count: companyJobs.length },
            {
              value: 'published',
              label: 'Published',
              count: companyJobs.filter((j) => j.status === 'published').length,
            },
            {
              value: 'paused',
              label: 'Paused',
              count: companyJobs.filter((j) => j.status === 'paused').length,
            },
            {
              value: 'closed',
              label: 'Closed',
              count: companyJobs.filter((j) => j.status === 'closed').length,
            },
          ]}
        />
        <div className="relative w-full sm:w-56">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <label htmlFor="job-search" className="sr-only">
            Search your jobs
          </label>
          <Input
            id="job-search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search postings"
            className="pl-8"
          />
        </div>
      </div>

      <Card className="overflow-hidden">
        <div className="hidden grid-cols-[minmax(0,1fr)_100px_120px_180px] gap-4 border-b border-border bg-muted/40 px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground sm:grid">
          <span>Role</span>
          <span>Applicants</span>
          <span>Status</span>
          <span className="text-right">Actions</span>
        </div>

        {filtered.length > 0 ? (
          <ul className="divide-y divide-border">
            {filtered.map((job) => (
              <li
                key={job.id}
                className="grid gap-3 px-4 py-4 sm:grid-cols-[minmax(0,1fr)_100px_120px_180px] sm:items-center sm:gap-4 sm:px-5"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <CompanyMark name={employerCompany.name} size="sm" />
                  <div className="min-w-0">
                    <Link
                      to={`/jobs/${job.slug}`}
                      className="block truncate text-[13px] font-medium underline-offset-4 hover:underline"
                    >
                      {job.title}
                    </Link>
                    <p className="mt-0.5 truncate text-[11px] text-muted-foreground">
                      {job.location} · {job.category} · {timeAgo(job.createdAt)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 sm:block">
                  <span className="text-[11px] text-muted-foreground sm:hidden">Applicants:</span>
                  <Badge variant="secondary">{applicantCount(job.id)}</Badge>
                </div>

                <div>
                  <JobStatusBadge status={job.status} />
                </div>

                <div className="flex flex-wrap items-center gap-1.5 sm:justify-end">
                  {job.status === 'published' && (
                    <>
                      <Link to={`/jobs/${job.slug}`} aria-label={`View ${job.title} listing`}>
                        <Button variant="ghost" size="icon-sm">
                          <Eye />
                        </Button>
                      </Link>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => updateJobStatus(job.id, 'paused')}
                      >
                        <Pause />
                        Pause
                      </Button>
                    </>
                  )}
                  {job.status === 'paused' && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => updateJobStatus(job.id, 'published')}
                    >
                      <Play />
                      Resume
                    </Button>
                  )}
                  {job.status !== 'closed' && (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-muted-foreground"
                      onClick={() => setCloseTarget(job.id)}
                    >
                      <XCircle />
                      Close
                    </Button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState
            className="m-5 border-0"
            icon={<Briefcase />}
            title={search ? 'No postings match that search' : 'No jobs in this view'}
            description={
              search
                ? 'Try a shorter search term.'
                : 'Post a role or change the filter to see your listings.'
            }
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

      <Dialog
        open={closeTarget !== null}
        onOpenChange={(open) => !open && setCloseTarget(null)}
        title="Close this job?"
        description={
          closeJob
            ? `${closeJob.title} will stop accepting new applications. You can still review existing candidates.`
            : undefined
        }
        footer={
          <>
            <Button variant="outline" onClick={() => setCloseTarget(null)}>
              Keep it open
            </Button>
            <Button
              variant="destructive"
              onClick={() => {
                if (closeTarget) updateJobStatus(closeTarget, 'closed')
                setCloseTarget(null)
              }}
            >
              Close job
            </Button>
          </>
        }
      >
        <p className="text-sm leading-relaxed text-muted-foreground">
          Closing is reversible from the job record, but the listing disappears from the public board
          immediately.
        </p>
      </Dialog>
    </div>
  )
}
