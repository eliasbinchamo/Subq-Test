import { Link } from 'react-router-dom'
import { ArrowUpRight, Bookmark } from 'lucide-react'
import type { Job } from '@/data/types'
import { companies } from '@/data/mock'
import { Badge, Button, Card, CompanyMark } from '@/components/ui'
import { experienceLabel, formatSalary, jobTypeLabel, timeAgo, workModeLabel } from '@/lib/format'
import { useApp } from '@/lib/store'
import { cn } from '@/lib/utils'

export function JobCard({ job, className }: { job: Job; className?: string }) {
  const { isSaved, toggleSavedJob, hasApplied } = useApp()
  const company = companies.find((c) => c.id === job.companyId)
  const saved = isSaved(job.id)
  const applied = hasApplied(job.id)
  const summary = job.description.split('\n')[0]

  return (
    <Card
      as="article"
      className={cn(
        'group flex flex-col p-5 transition-all duration-200 hover:border-foreground/20 hover:shadow-sm',
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <Link
          to={`/companies/${company?.slug}`}
          className="flex min-w-0 items-center gap-3 rounded-sm"
          aria-label={`View ${company?.name} company profile`}
        >
          <CompanyMark name={company?.name ?? 'H'} />
          <div className="min-w-0">
            <p className="truncate text-[13px] font-medium leading-tight">{company?.name}</p>
            <p className="mt-0.5 truncate text-[11px] text-muted-foreground">{job.location}</p>
          </div>
        </Link>
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label={saved ? `Remove ${job.title} from saved jobs` : `Save ${job.title}`}
          aria-pressed={saved}
          onClick={() => toggleSavedJob(job.id)}
          className={cn('-mr-1 -mt-1', saved && 'text-foreground')}
        >
          <Bookmark className={cn(saved && 'fill-current')} />
        </Button>
      </div>

      <h3 className="mt-4 text-[17px] font-semibold leading-snug tracking-tight">
        <Link to={`/jobs/${job.slug}`} className="underline-offset-4 hover:underline">
          {job.title}
        </Link>
      </h3>

      <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
        <Badge variant="secondary">{workModeLabel[job.workMode]}</Badge>
        <Badge variant="outline">{jobTypeLabel[job.jobType]}</Badge>
        <Badge variant="outline">{experienceLabel[job.experienceLevel]}</Badge>
        {applied && <Badge variant="muted">Applied</Badge>}
      </div>

      <p className="mt-3 line-clamp-2 text-[13px] leading-relaxed text-muted-foreground">{summary}</p>

      <div className="mt-5 flex items-end justify-between gap-3 border-t border-border pt-4">
        <div>
          <p className="font-mono text-[13px] font-medium tabular">
            {formatSalary(job.salaryMin, job.salaryMax, job.salaryCurrency)}
          </p>
          <p className="mt-0.5 text-[11px] text-muted-foreground">per year · posted {timeAgo(job.createdAt)}</p>
        </div>
        <Link
          to={`/jobs/${job.slug}`}
          className="inline-flex items-center gap-1 text-xs font-medium text-foreground underline-offset-4 hover:underline"
        >
          View role
          <ArrowUpRight className="size-3.5" aria-hidden />
        </Link>
      </div>
    </Card>
  )
}
