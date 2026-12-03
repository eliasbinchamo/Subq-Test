import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2, FileText } from 'lucide-react'
import type { Job } from '@/data/types'
import { Button, buttonStyles, Dialog, Field, Input, Notice, Select, Textarea } from '@/components/ui'
import { formatSalary } from '@/lib/format'
import { useApp } from '@/lib/store'

const resumeOptions = ['Maya-Chen-Resume-2026.pdf', 'Maya-Chen-Design-Portfolio.pdf']

export function ApplyDialog({
  job,
  open,
  onOpenChange,
}: {
  job: Job
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const { applyToJob, hasApplied, seeker } = useApp()
  const [coverLetter, setCoverLetter] = useState('')
  const [resume, setResume] = useState(resumeOptions[0])
  const applied = hasApplied(job.id)

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    const ok = applyToJob(job.id, coverLetter, resume)
    if (ok) {
      setCoverLetter('')
      onOpenChange(false)
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      title={applied ? 'Application sent' : `Apply to ${job.title}`}
      description={
        applied
          ? 'This role is already in your applications. We will notify you when the employer responds.'
          : 'Your profile and resume are shared with the hiring team. Applications usually take under two minutes.'
      }
      footer={
        applied ? (
          <Link to="/seeker/applications" className={buttonStyles({ variant: 'primary', size: 'md' })}>
            View my applications
          </Link>
        ) : (
          <>
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" form="apply-form">
              Send application
            </Button>
          </>
        )
      }
    >
      {applied ? (
        <div className="flex flex-col items-center gap-3 rounded-lg border border-border bg-muted/40 px-6 py-10 text-center">
          <CheckCircle2 className="size-8" aria-hidden />
          <p className="text-sm font-medium">You are all set</p>
          <p className="max-w-xs text-xs leading-relaxed text-muted-foreground">
            Your application was delivered. Track its status, interview invites, and notes from your
            dashboard.
          </p>
        </div>
      ) : (
        <form id="apply-form" onSubmit={handleSubmit} className="space-y-5">
          <div className="rounded-lg border border-border bg-muted/30 px-3.5 py-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
              Applying as
            </p>
            <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-sm font-medium">{seeker.fullName}</p>
                <p className="text-xs text-muted-foreground">{seeker.email}</p>
              </div>
              <span className="font-mono text-xs tabular text-muted-foreground">
                {formatSalary(job.salaryMin, job.salaryMax, job.salaryCurrency)}
              </span>
            </div>
          </div>

          <Field label="Resume" htmlFor="apply-resume" hint="PDF, DOC or DOCX up to 5 MB.">
            <Select id="apply-resume" value={resume} onChange={(e) => setResume(e.target.value)}>
              {resumeOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </Select>
          </Field>

          <Field
            label="Cover letter"
            htmlFor="apply-cover"
            optional
            hint="A few sentences about why this role is a good fit goes a long way."
          >
            <Textarea
              id="apply-cover"
              value={coverLetter}
              maxLength={1200}
              onChange={(e) => setCoverLetter(e.target.value)}
              placeholder="Hi team — I am excited about this role because…"
              className="min-h-32"
            />
            <div className="mt-1 text-right font-mono text-[10px] tabular text-muted-foreground">
              {coverLetter.length}/1200
            </div>
          </Field>

          <div className="flex items-center gap-2.5 rounded-md border border-dashed border-border px-3 py-2.5 text-xs text-muted-foreground">
            <FileText className="size-4 shrink-0" aria-hidden />
            <span>{resume} · updated 2 weeks ago</span>
          </div>

          <Notice>
            This is a demo experience. Applications are stored locally in your browser rather than
            sent to a real employer.
          </Notice>

          <div className="sr-only">
            <Field label="Full name" htmlFor="apply-name">
              <Input id="apply-name" value={seeker.fullName} readOnly />
            </Field>
          </div>
        </form>
      )}
    </Dialog>
  )
}
