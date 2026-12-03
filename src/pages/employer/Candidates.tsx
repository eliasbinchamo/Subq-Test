import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Briefcase,
  CalendarDays,
  ChevronRight,
  FileText,
  Mail,
  MapPin,
  Search,
  Users,
} from 'lucide-react'
import {
  Avatar,
  Badge,
  Button,
  buttonStyles,
  Card,
  Dialog,
  EmptyState,
  Input,
  Select,
  StatusBadge,
} from '@/components/ui'
import type { ApplicationStatus } from '@/data/types'
import { users } from '@/data/mock'
import { applicationStatusLabel, formatDate, timeAgo } from '@/lib/format'
import { useApp } from '@/lib/store'
import { cn } from '@/lib/utils'

const columns: ApplicationStatus[] = ['applied', 'screening', 'interview', 'offer', 'hired', 'rejected']
const pipeline: ApplicationStatus[] = ['applied', 'screening', 'interview', 'offer', 'hired']
const allStatuses: ApplicationStatus[] = [...pipeline, 'rejected', 'withdrawn']

export function EmployerCandidates() {
  const { employerCompany, jobs, applications, updateApplicationStatus } = useApp()
  const [jobFilter, setJobFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const companyJobs = useMemo(
    () => jobs.filter((j) => j.companyId === employerCompany.id),
    [jobs, employerCompany.id],
  )

  const companyApplications = useMemo(() => {
    const jobIds = new Set(companyJobs.map((j) => j.id))
    return applications.filter((a) => jobIds.has(a.jobId))
  }, [applications, companyJobs])

  const visible = companyApplications.filter((application) => {
    const job = jobs.find((j) => j.id === application.jobId)
    const candidate = users.find((u) => u.id === application.applicantId)
    const matchesJob = jobFilter === 'all' || application.jobId === jobFilter
    const q = search.trim().toLowerCase()
    const matchesSearch =
      !q ||
      `${candidate?.fullName} ${job?.title} ${candidate?.headline ?? ''}`.toLowerCase().includes(q)
    return matchesJob && matchesSearch
  })

  const selected = applications.find((a) => a.id === selectedId)
  const selectedJob = jobs.find((j) => j.id === selected?.jobId)
  const selectedCandidate = users.find((u) => u.id === selected?.applicantId)
  const stageIndex = selected ? pipeline.indexOf(selected.status) : -1
  const nextStage = stageIndex >= 0 && stageIndex < pipeline.length - 1 ? pipeline[stageIndex + 1] : null

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Employer
          </p>
          <h1 className="mt-1.5 text-2xl font-semibold tracking-tight sm:text-3xl">Candidates</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {companyApplications.length} people in your pipeline. Move them with intention.
          </p>
        </div>
        <Link to="/employer/jobs/new" className={buttonStyles({ variant: 'outline', size: 'md' })}>
          Post a job
        </Link>
      </div>

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <label htmlFor="candidate-search" className="sr-only">
            Search candidates
          </label>
          <Input
            id="candidate-search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or role"
            className="pl-8"
          />
        </div>
        <div className="flex items-center gap-2">
          <label htmlFor="candidate-job" className="text-xs text-muted-foreground">
            Role
          </label>
          <Select
            id="candidate-job"
            value={jobFilter}
            onChange={(e) => setJobFilter(e.target.value)}
            className="w-full sm:w-56"
          >
            <option value="all">All roles</option>
            {companyJobs.map((job) => (
              <option key={job.id} value={job.id}>
                {job.title}
              </option>
            ))}
          </Select>
        </div>
      </div>

      {/* Kanban */}
      <div className="-mx-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
        <div className="flex min-w-max gap-3" role="list" aria-label="Candidate pipeline">
          {columns.map((column) => {
            const items = visible.filter((a) => a.status === column)
            return (
              <section
                key={column}
                aria-label={`${applicationStatusLabel[column]} column`}
                className={cn(
                  'flex w-[264px] shrink-0 flex-col rounded-lg border border-border bg-muted/20',
                  column === 'rejected' && 'opacity-80',
                )}
              >
                <header className="flex items-center justify-between gap-2 border-b border-border px-3 py-2.5">
                  <h2 className="flex items-center gap-1.5 text-xs font-semibold">
                    <span
                      className={cn(
                        'size-1.5 rounded-full',
                        column === 'rejected' ? 'bg-destructive' : 'bg-foreground',
                        column === 'applied' && 'opacity-40',
                        column === 'hired' && 'bg-chart-1',
                      )}
                      aria-hidden
                    />
                    {applicationStatusLabel[column]}
                  </h2>
                  <span className="rounded-full bg-background px-1.5 py-px font-mono text-[10px] tabular text-muted-foreground">
                    {items.length}
                  </span>
                </header>

                <div className="flex-1 space-y-2 p-2">
                  {items.length === 0 && (
                    <p className="rounded-md border border-dashed border-border px-2 py-5 text-center text-[11px] text-muted-foreground">
                      No candidates
                    </p>
                  )}
                  {items.map((application) => {
                    const candidate = users.find((u) => u.id === application.applicantId)
                    const job = jobs.find((j) => j.id === application.jobId)
                    return (
                      <div
                        key={application.id}
                        className={cn(
                          'rounded-md border border-border bg-card p-3 shadow-2xs transition-shadow hover:shadow-sm',
                          column === 'rejected' && 'bg-muted/40',
                        )}
                      >
                        <button
                          type="button"
                          onClick={() => setSelectedId(application.id)}
                          className="flex w-full items-start gap-2.5 rounded-sm text-left"
                          aria-label={`Open ${candidate?.fullName}'s application`}
                        >
                          <Avatar name={candidate?.fullName ?? 'Candidate'} size="sm" />
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-[13px] font-medium leading-tight">
                              {candidate?.fullName}
                            </span>
                            <span className="mt-0.5 block truncate text-[11px] text-muted-foreground">
                              {job?.title}
                            </span>
                          </span>
                          <ChevronRight className="mt-0.5 size-3.5 shrink-0 text-muted-foreground/60" aria-hidden />
                        </button>
                        <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-border pt-2">
                          <span className="text-[10px] text-muted-foreground">
                            {timeAgo(application.createdAt)}
                          </span>
                          <label className="sr-only" htmlFor={`move-${application.id}`}>
                            Move {candidate?.fullName}
                          </label>
                          <select
                            id={`move-${application.id}`}
                            value={application.status}
                            onChange={(e) =>
                              updateApplicationStatus(application.id, e.target.value as ApplicationStatus)
                            }
                            className="h-6 rounded border border-border bg-background px-1 font-mono text-[10px] text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring"
                          >
                            {allStatuses.map((status) => (
                              <option key={status} value={status}>
                                {applicationStatusLabel[status]}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </section>
            )
          })}
        </div>
      </div>

      {visible.length === 0 && (
        <EmptyState
          icon={<Users />}
          title="No candidates match those filters"
          description="Try another role or clear the search. New applications will appear here automatically."
          action={
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setJobFilter('all')
                setSearch('')
              }}
            >
              Clear filters
            </Button>
          }
        />
      )}

      {/* Candidate detail */}
      <Dialog
        open={Boolean(selected)}
        onOpenChange={(open) => !open && setSelectedId(null)}
        title={selectedCandidate?.fullName ?? 'Candidate'}
        description={selectedJob ? `Applied for ${selectedJob.title} · ${selected ? formatDate(selected.createdAt) : ''}` : undefined}
        footer={
          selected && (
            <>
              <Button variant="outline" onClick={() => setSelectedId(null)}>
                Close
              </Button>
              {selected.status !== 'rejected' && selected.status !== 'hired' && (
                <Button
                  variant="destructive"
                  onClick={() => updateApplicationStatus(selected.id, 'rejected')}
                >
                  Reject
                </Button>
              )}
              {nextStage && (
                <Button onClick={() => updateApplicationStatus(selected.id, nextStage)}>
                  Advance to {applicationStatusLabel[nextStage]}
                  <ArrowRight />
                </Button>
              )}
            </>
          )
        }
      >
        {selected && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-muted/30 px-3.5 py-3">
              <div className="flex items-center gap-3">
                <Avatar name={selectedCandidate?.fullName ?? 'Candidate'} size="md" />
                <div>
                  <p className="text-sm font-medium">{selectedCandidate?.fullName}</p>
                  <p className="text-xs text-muted-foreground">{selectedCandidate?.headline}</p>
                </div>
              </div>
              <StatusBadge status={selected.status} />
            </div>

            <dl className="grid gap-2.5 text-[13px] sm:grid-cols-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Mail className="size-3.5" aria-hidden />
                {selectedCandidate?.email}
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="size-3.5" aria-hidden />
                {selectedCandidate?.location}
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Briefcase className="size-3.5" aria-hidden />
                {selectedJob?.title}
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <CalendarDays className="size-3.5" aria-hidden />
                Applied {formatDate(selected.createdAt)}
              </div>
            </dl>

            <div>
              <h3 className="text-[13px] font-medium">Cover letter</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {selected.coverLetter || "No cover letter was submitted."}
              </p>
            </div>

            <div className="flex items-center justify-between gap-3 rounded-md border border-border px-3 py-2.5">
              <span className="flex items-center gap-2 text-xs">
                <FileText className="size-3.5" aria-hidden />
                {selected.resumeUrl}
              </span>
              <Button variant="ghost" size="sm">
                View resume
              </Button>
            </div>

            <div>
              <label htmlFor="candidate-status" className="text-[13px] font-medium">
                Move to stage
              </label>
              <div className="mt-1.5">
                <Select
                  id="candidate-status"
                  value={selected.status}
                  onChange={(e) =>
                    updateApplicationStatus(selected.id, e.target.value as ApplicationStatus)
                  }
                >
                  {allStatuses.map((status) => (
                    <option key={status} value={status}>
                      {applicationStatusLabel[status]}
                    </option>
                  ))}
                </Select>
              </div>
            </div>

            <Card className="bg-muted/30 p-3">
              <p className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                <Badge variant="outline">Demo</Badge>
                Status changes are saved in your browser and reflected across the dashboard.
              </p>
            </Card>
          </div>
        )}
      </Dialog>
    </div>
  )
}
