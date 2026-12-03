import { Link } from 'react-router-dom'
import { ArrowRight, Bell, Bookmark } from 'lucide-react'
import { JobCard } from '@/components/jobs/JobCard'
import { Button, buttonStyles, Card, EmptyState } from '@/components/ui'
import { useApp } from '@/lib/store'
import { pluralize } from '@/lib/utils'

export function SeekerSavedJobs() {
  const { savedJobIds, jobs } = useApp()
  const saved = savedJobIds
    .map((id) => jobs.find((job) => job.id === id))
    .filter((job): job is NonNullable<typeof job> => Boolean(job) && job!.status === 'published')

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Job seeker
          </p>
          <h1 className="mt-1.5 text-2xl font-semibold tracking-tight sm:text-3xl">Saved jobs</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {pluralize(saved.length, 'role')} bookmarked. Saved jobs stay in this browser.
          </p>
        </div>
        <Link to="/jobs" className={buttonStyles({ variant: 'outline', size: 'md' })}>
          Find more roles
          <ArrowRight />
        </Link>
      </div>

      {saved.length === 0 ? (
        <EmptyState
          icon={<Bookmark />}
          title="Nothing saved yet"
          description="Tap the bookmark on any job card to keep it here for later."
          action={
            <Link to="/jobs">
              <Button variant="outline" size="sm">
                Browse jobs
              </Button>
            </Link>
          }
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {saved.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      )}

      <Card className="flex flex-col items-start justify-between gap-4 p-5 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-border bg-muted">
            <Bell className="size-4" aria-hidden />
          </span>
          <div>
            <h2 className="text-sm font-medium">Want these in your inbox?</h2>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Get a weekly digest of roles that match the jobs you save.
            </p>
          </div>
        </div>
        <Button variant="outline" size="sm">
          Turn on job alerts
        </Button>
      </Card>
    </div>
  )
}
