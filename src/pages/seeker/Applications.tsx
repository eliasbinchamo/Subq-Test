import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  FileText,
  MapPin,
  Wallet,
} from 'lucide-react'
import {
  Badge,
  Button,
  buttonStyles,
  Card,
  CompanyMark,
  Dialog,
  EmptyState,
  StatusBadge,
  Tabs,
} from '@/components/ui'
import { DEMO_SEEKER_ID, companies } from '@/data/mock'
import { applicationStatusLabel, formatDate, formatSalary, timeAgo } from '@/lib/format'
import type { ApplicationStatus } from '@/data/types'
import { useApp } from '@/lib/store'
import { cn } from '@/lib/utils'

const pipeline: ApplicationStatus[] = ['applied', 'screening', 'interview', 'offer', 'hired']

const tabFilters: Record<string, (status: ApplicationStatus) => boolean> = {
  all: () => true,
  active: (status) => !['rejected', 'withdrawn', 'hired'].includes(status),
  interview: (status) => status === 'interview' || status === 'offer',
  archived: (status) => ['rejected', 'withdrawn', 'hired'].includes(status),
}

export function SeekerApplications() {
  const { applications, jobs, updateApplicationStatus } = useApp()
  const [tab, setTab] = useState('all')
  const [expanded, setExpanded] = useState<string | null>(null)
  const [withdrawId, setWithdrawId] = useState<string | null>(null)

  const mine = applications.filter((a) => a.applicantId === DEMO_SEEKER_ID)
  const visible = mine.filter((a) => tabFilters[tab](a.status))
  const withdrawTarget = mine.find((a) => a.id === withdrawId)
  const withdrawJob = jobs.find((j) => j.id === withdrawTarget?.jobId)

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Job seeker
          </p>
          <h1 className="mt-1.5 text-2xl font-semibold tracking-tight sm:text-3xl">Applications</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Track every role from applied to offer, in one place.
          </p>
        </div>
        <Link to="/jobs" className={buttonStyles({ variant: 'outline', size: 'md' })}>
          Browse jobs
          <ArrowRight />
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-4">
        {[
          ['Total', mine.length],
          ['In progress', mine.filter((a) => tabFilters.active(a.status)).length],
          ['Interviews', mine.filter((a) => tabFilters.interview(a.status)).length],
          ['Archived', mine.filter((a) => tabFilters.archived(a.status)).length],
        ].map(([label, value]) => (
          <div key={label} className="bg-card px-4 py-3.5">
            <p className="text-[11px] text-muted-foreground">{label}</p>
            <p className="mt-1 font-mono text-xl font-medium tabular tracking-tight">{value}</p>
          </div>
        ))}
      </div>

      <Tabs
        value={tab}
        onChange={setTab}
        items={[
          { value: 'all', label: 'All', count: mine.length },
          { value: 'active', label: 'Active', count: mine.filter((a) => tabFilters.active(a.status)).length },
          {
            value: 'interview',
            label: 'Interviewing',
            count: mine.filter((a) => tabFilters.interview(a.status)).length,
          },
          {
            value: 'archived',
            label: 'Archived',
            count: mine.filter((a) => tabFilters.archived(a.status)).length,
          },
        ]}
      />

      {visible.length === 0 ? (
        <EmptyState
          icon={<FileText />}
          title={tab === 'all' ? 'No applications yet' : 'Nothing in this view'}
          description={
            tab === 'all'
              ? 'Find a role you like and apply. It will show up here with its status.'
              : 'Try another tab, or keep applying to fill this one up.'
          }
          action={
            <Link to="/jobs">
              <Button variant="outline" size="sm">
                Browse open roles
              </Button>
            </Link>
          }
        />
      ) : (
        <ul className="space-y-3">
          {visible.map((application) => {
            const job = jobs.find((j) => j.id === application.jobId)
            const company = companies.find((c) => c.id === job?.companyId)
            const isOpen = expanded === application.id
            const stageIndex = pipeline.indexOf(application.status)
            const isClosed = ['rejected', 'withdrawn'].includes(application.status)

            if (!job) return null

            return (
              <Card as="li" key={application.id} className="overflow-hidden">
                <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:gap-4">
                  <CompanyMark name={company?.name ?? 'Hireline'} />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Link
                        to={`/jobs/${job.slug}`}
                        className="truncate text-sm font-medium underline-offset-4 hover:underline"
                      >
                        {job.title}
                      </Link>
                      <Badge variant="outline">{job.category}</Badge>
                    </div>
                    <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted-foreground">
                      <span>{company?.name}</span>
                      <span className="flex items-center gap-1">
                        <MapPin className="size-3" aria-hidden /> {job.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Wallet className="size-3" aria-hidden />
                        {formatSalary(job.salaryMin, job.salaryMax)}
                      </span>
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-3 sm:flex-col sm:items-end sm:gap-1.5">
                    <StatusBadge status={application.status} />
                    <span className="text-[11px] text-muted-foreground">
                      Applied {timeAgo(application.createdAt)}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 border-t border-border pt-3 sm:border-0 sm:pl-2 sm:pt-0">
                    <Link to={`/jobs/${job.slug}`} className={buttonStyles({ variant: 'ghost', size: 'sm' })}>
                      View role
                      <ArrowUpRight />
                    </Link>
                    {!isClosed && application.status !== 'hired' && (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-muted-foreground"
                        onClick={() => setWithdrawId(application.id)}
                      >
                        Withdraw
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      aria-expanded={isOpen}
                      aria-label={isOpen ? 'Hide application details' : 'Show application details'}
                      onClick={() => setExpanded(isOpen ? null : application.id)}
                    >
                      <ChevronDown className={cn('transition-transform', isOpen && 'rotate-180')} />
                    </Button>
                  </div>
                </div>

                {isOpen && (
                  <div className="grid gap-5 border-t border-border bg-muted/20 px-4 py-4 sm:grid-cols-[minmax(0,1fr)_auto]">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                        Your cover letter
                      </p>
                      <p className="mt-1.5 max-w-xl text-[13px] leading-relaxed text-foreground/80">
                        {application.coverLetter || 'No cover letter was included with this application.'}
                      </p>
                      <p className="mt-3 text-[11px] text-muted-foreground">
                        Last updated {formatDate(application.updatedAt)} · Resume:{' '}
                        <span className="font-medium text-foreground">{application.resumeUrl}</span>
                      </p>
                    </div>

                    <div className="min-w-48 rounded-md border border-border bg-background px-3 py-2.5">
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                        Status
                      </p>
                      {isClosed ? (
                        <p className="mt-1.5 text-xs">
                          {applicationStatusLabel[application.status]} · no further steps
                        </p>
                      ) : (
                        <ol className="mt-2 space-y-2">
                          {pipeline.map((step, i) => (
                            <li key={step} className="flex items-center gap-2 text-[11px]">
                              <span
                                className={cn(
                                  'flex size-3.5 items-center justify-center rounded-full border text-[8px]',
                                  i <= stageIndex
                                    ? 'border-foreground bg-foreground text-background'
                                    : 'border-border text-transparent',
                                )}
                                aria-hidden
                              >
                                {i <= stageIndex ? '✓' : '·'}
                              </span>
                              <span
                                className={cn(
                                  i === stageIndex && 'font-medium',
                                  i > stageIndex && 'text-muted-foreground',
                                )}
                              >
                                {applicationStatusLabel[step]}
                              </span>
                              {i === stageIndex && (
                                <span className="ml-auto font-mono text-[9px] uppercase tracking-wide text-muted-foreground">
                                  Now
                                </span>
                              )}
                            </li>
                          ))}
                        </ol>
                      )}
                    </div>
                  </div>
                )}
              </Card>
            )
          })}
        </ul>
      )}

      <Dialog
        open={withdrawId !== null}
        onOpenChange={(open) => !open && setWithdrawId(null)}
        title="Withdraw this application?"
        description={
          withdrawJob
            ? `You will be removed from the hiring process for ${withdrawJob.title}. This cannot be undone here, though you can apply again later.`
            : undefined
        }
        footer={
          <>
            <Button variant="outline" onClick={() => setWithdrawId(null)}>
              Keep application
            </Button>
            <Button
              variant="destructive"
              onClick={() => {
                if (withdrawId) updateApplicationStatus(withdrawId, 'withdrawn')
                setWithdrawId(null)
              }}
            >
              Withdraw
            </Button>
          </>
        }
      >
        <p className="text-sm leading-relaxed text-muted-foreground">
          The employer will see your application as withdrawn. Any scheduled interviews should be
          cancelled directly with the hiring team.
        </p>
      </Dialog>
    </div>
  )
}
