import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Check, Circle, Plus, X } from 'lucide-react'
import {
  Badge,
  Button,
  buttonStyles,
  Card,
  CompanyMark,
  Field,
  Input,
  Select,
  Textarea,
} from '@/components/ui'
import type { ExperienceLevel, Job, JobType, WorkMode } from '@/data/types'
import { experienceLabel, formatSalary, jobTypeLabel, workModeLabel } from '@/lib/format'
import { useApp } from '@/lib/store'
import { cn } from '@/lib/utils'

const categories = [
  'Design',
  'Engineering',
  'Product',
  'Data',
  'Marketing',
  'Operations',
  'Finance',
  'Customer Success',
  'Creative',
  'Sales',
  'People',
]

const workModes: WorkMode[] = ['onsite', 'hybrid', 'remote']
const jobTypes: JobType[] = ['full_time', 'part_time', 'contract', 'internship', 'temporary']
const experienceLevels: ExperienceLevel[] = ['internship', 'entry', 'mid', 'senior', 'lead', 'executive']

export function EmployerJobForm() {
  const { employer, employerCompany, addJob, toast } = useApp()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    title: '',
    category: 'Design',
    location: employerCompany.location,
    workMode: 'hybrid' as WorkMode,
    jobType: 'full_time' as JobType,
    experienceLevel: 'mid' as ExperienceLevel,
    salaryMin: '',
    salaryMax: '',
    description: '',
  })
  const [responsibilities, setResponsibilities] = useState<string[]>([''])
  const [requirements, setRequirements] = useState<string[]>([''])

  const set = <K extends keyof typeof form>(key: K, value: (typeof form)[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }))

  const checks = [
    { label: 'Role title', done: form.title.trim().length > 2 },
    { label: 'Location', done: form.location.trim().length > 1 },
    { label: 'Salary range', done: Boolean(form.salaryMin && form.salaryMax) },
    { label: 'Description', done: form.description.trim().length > 40 },
    { label: 'Responsibilities', done: responsibilities.some((r) => r.trim()) },
  ]
  const ready = checks.every((c) => c.done)

  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (!ready) {
      toast('A few details are missing', 'Complete the checklist before publishing.')
      return
    }
    const min = Number(form.salaryMin)
    const max = Number(form.salaryMax)
    if (min > max) {
      toast('Check your salary range', 'The minimum cannot be higher than the maximum.')
      return
    }
    const now = new Date()
    const job: Job = {
      id: `j_local_${Date.now()}`,
      companyId: employerCompany.id,
      postedBy: employer.id,
      title: form.title.trim(),
      slug: `${form.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')}-${Date.now().toString(36)}`,
      description: form.description.trim(),
      requirements: requirements.map((s) => s.trim()).filter(Boolean),
      responsibilities: responsibilities.map((s) => s.trim()).filter(Boolean),
      location: form.location.trim(),
      workMode: form.workMode,
      jobType: form.jobType,
      experienceLevel: form.experienceLevel,
      category: form.category,
      salaryMin: min,
      salaryMax: max,
      salaryCurrency: 'USD',
      status: 'published',
      featured: false,
      expiresAt: new Date(now.getTime() + 60 * 86400000).toISOString(),
      createdAt: now.toISOString(),
      updatedAt: now.toISOString(),
    }
    addJob(job)
    navigate('/employer/jobs')
  }

  return (
    <form id="job-form" onSubmit={submit}>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <Link
            to="/employer/jobs"
            className="inline-flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-3.5" aria-hidden />
            Back to jobs
          </Link>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">Post a job</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            A clear, specific listing attracts better candidates. You can edit it later.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link to="/employer/jobs" className={buttonStyles({ variant: 'ghost', size: 'md' })}>
            Cancel
          </Link>
          <Button type="submit">Publish job</Button>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-w-0 space-y-6">
          {/* Role basics */}
          <Card className="p-5 sm:p-6">
            <h2 className="text-sm font-semibold">Role basics</h2>
            <p className="mt-0.5 text-xs text-muted-foreground">The details candidates scan first.</p>

            <div className="mt-5 space-y-4">
              <Field label="Job title" htmlFor="job-title">
                <Input
                  id="job-title"
                  value={form.title}
                  onChange={(e) => set('title', e.target.value)}
                  placeholder="e.g. Senior Product Designer"
                  required
                />
              </Field>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Category" htmlFor="job-category">
                  <Select id="job-category" value={form.category} onChange={(e) => set('category', e.target.value)}>
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </Select>
                </Field>
                <Field label="Location" htmlFor="job-location" hint="Include a city, or “Remote”.">
                  <Input
                    id="job-location"
                    value={form.location}
                    onChange={(e) => set('location', e.target.value)}
                    placeholder="San Francisco, CA"
                    required
                  />
                </Field>
              </div>

              <fieldset>
                <legend className="text-[13px] font-medium">Work mode</legend>
                <div className="mt-2 flex flex-wrap gap-2">
                  {workModes.map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      aria-pressed={form.workMode === mode}
                      onClick={() => set('workMode', mode)}
                      className={cn(
                        'rounded-md border px-3 py-1.5 text-xs font-medium transition-colors',
                        form.workMode === mode
                          ? 'border-foreground bg-foreground text-background'
                          : 'border-border bg-background text-muted-foreground hover:border-foreground/30 hover:text-foreground',
                      )}
                    >
                      {workModeLabel[mode]}
                    </button>
                  ))}
                </div>
              </fieldset>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Job type" htmlFor="job-type">
                  <Select id="job-type" value={form.jobType} onChange={(e) => set('jobType', e.target.value as JobType)}>
                    {jobTypes.map((type) => (
                      <option key={type} value={type}>
                        {jobTypeLabel[type]}
                      </option>
                    ))}
                  </Select>
                </Field>
                <Field label="Experience level" htmlFor="job-level">
                  <Select
                    id="job-level"
                    value={form.experienceLevel}
                    onChange={(e) => set('experienceLevel', e.target.value as ExperienceLevel)}
                  >
                    {experienceLevels.map((level) => (
                      <option key={level} value={level}>
                        {experienceLabel[level]}
                      </option>
                    ))}
                  </Select>
                </Field>
              </div>
            </div>
          </Card>

          {/* Compensation */}
          <Card className="p-5 sm:p-6">
            <h2 className="text-sm font-semibold">Compensation</h2>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Roles with transparent pay get significantly more qualified applicants.
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <Field label="Minimum salary" htmlFor="job-salary-min">
                <div className="relative">
                  <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                    $
                  </span>
                  <Input
                    id="job-salary-min"
                    type="number"
                    min={0}
                    step={1000}
                    value={form.salaryMin}
                    onChange={(e) => set('salaryMin', e.target.value)}
                    placeholder="120000"
                    className="pl-7 font-mono tabular"
                  />
                </div>
              </Field>
              <Field label="Maximum salary" htmlFor="job-salary-max">
                <div className="relative">
                  <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                    $
                  </span>
                  <Input
                    id="job-salary-max"
                    type="number"
                    min={0}
                    step={1000}
                    value={form.salaryMax}
                    onChange={(e) => set('salaryMax', e.target.value)}
                    placeholder="160000"
                    className="pl-7 font-mono tabular"
                  />
                </div>
              </Field>
            </div>
            <p className="mt-2 flex items-center justify-between text-[11px] text-muted-foreground">
              <span>Annual base · USD</span>
              <span className="font-mono">
                {formatSalary(Number(form.salaryMin) || null, Number(form.salaryMax) || null)}
              </span>
            </p>
          </Card>

          {/* Description */}
          <Card className="p-5 sm:p-6">
            <h2 className="text-sm font-semibold">The role in detail</h2>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Write like a human. Explain the work, the team, and what success looks like.
            </p>

            <div className="mt-5 space-y-5">
              <Field label="About the role" htmlFor="job-description">
                <Textarea
                  id="job-description"
                  value={form.description}
                  onChange={(e) => set('description', e.target.value)}
                  placeholder={`What the team is building, why this role exists, and what the first six months look like…`}
                  className="min-h-36"
                  required
                />
              </Field>

              <ListEditor
                label="Responsibilities"
                hint="What will this person own day to day?"
                placeholder="Own end-to-end design for the editor experience"
                items={responsibilities}
                onChange={setResponsibilities}
              />

              <ListEditor
                label="Requirements"
                hint="Be specific about must-haves; list the nice-to-haves separately."
                placeholder="5+ years of product design experience"
                items={requirements}
                onChange={setRequirements}
              />
            </div>
          </Card>
        </div>

        {/* Sidebar */}
        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <Card className="p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
              Live preview
            </p>
            <div className="mt-3 rounded-lg border border-border p-4">
              <div className="flex items-center gap-2.5">
                <CompanyMark name={employerCompany.name} size="sm" />
                <div className="min-w-0">
                  <p className="truncate text-xs font-medium leading-tight">{employerCompany.name}</p>
                  <p className="truncate text-[10px] text-muted-foreground">
                    {form.location || 'Location'}
                  </p>
                </div>
              </div>
              <p className="mt-3 text-sm font-semibold leading-snug">
                {form.title || 'Your job title'}
              </p>
              <div className="mt-2 flex flex-wrap gap-1">
                <Badge variant="secondary">{workModeLabel[form.workMode]}</Badge>
                <Badge variant="outline">{jobTypeLabel[form.jobType]}</Badge>
                <Badge variant="outline">{experienceLabel[form.experienceLevel]}</Badge>
              </div>
              <p className="mt-3 border-t border-border pt-3 font-mono text-xs tabular">
                {formatSalary(Number(form.salaryMin) || null, Number(form.salaryMax) || null)}
              </p>
            </div>
          </Card>

          <Card className="p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold">Ready to publish?</h2>
              <span className="font-mono text-[10px] text-muted-foreground">
                {checks.filter((c) => c.done).length}/{checks.length}
              </span>
            </div>
            <ul className="mt-3 space-y-2">
              {checks.map((check) => (
                <li key={check.label} className="flex items-center gap-2 text-xs">
                  {check.done ? (
                    <Check className="size-3.5 shrink-0" aria-hidden />
                  ) : (
                    <Circle className="size-3.5 shrink-0 text-muted-foreground/50" aria-hidden />
                  )}
                  <span className={check.done ? 'text-muted-foreground line-through' : ''}>
                    {check.label}
                  </span>
                </li>
              ))}
            </ul>
            <Button type="submit" className="mt-4 w-full" disabled={!ready}>
              Publish job
            </Button>
            <p className="mt-2 text-center text-[10px] text-muted-foreground">
              Live immediately · editable anytime
            </p>
          </Card>

          <Card className="bg-muted/40 p-4">
            <h2 className="text-xs font-semibold">A good listing, quickly</h2>
            <ul className="mt-2 space-y-1.5 text-[11px] leading-relaxed text-muted-foreground">
              <li>• Lead with the problem the team is solving.</li>
              <li>• Name the salary range. It filters both ways.</li>
              <li>• Keep requirements to five real must-haves.</li>
              <li>• Say how the interview process works.</li>
            </ul>
          </Card>
        </aside>
      </div>
    </form>
  )
}

function ListEditor({
  label,
  hint,
  placeholder,
  items,
  onChange,
}: {
  label: string
  hint?: string
  placeholder: string
  items: string[]
  onChange: (items: string[]) => void
}) {
  return (
    <div>
      <div className="flex items-center justify-between">
        <span className="text-[13px] font-medium">{label}</span>
        <span className="text-[11px] text-muted-foreground">{items.filter((i) => i.trim()).length} added</span>
      </div>
      {hint && <p className="mt-0.5 text-xs text-muted-foreground">{hint}</p>}
      <div className="mt-2 space-y-2">
        {items.map((item, index) => (
          <div key={index} className="flex gap-2">
            <Input
              value={item}
              onChange={(e) => onChange(items.map((value, i) => (i === index ? e.target.value : value)))}
              placeholder={placeholder}
              aria-label={`${label} item ${index + 1}`}
            />
            <Button
              variant="ghost"
              size="icon"
              aria-label={`Remove ${label} item ${index + 1}`}
              disabled={items.length === 1}
              onClick={() => onChange(items.filter((_, i) => i !== index))}
            >
              <X />
            </Button>
          </div>
        ))}
      </div>
      <Button variant="outline" size="sm" className="mt-2" onClick={() => onChange([...items, ''])}>
        <Plus />
        Add item
      </Button>
    </div>
  )
}
