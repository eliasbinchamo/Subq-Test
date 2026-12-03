import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Building2, ExternalLink, Globe, MapPin, Upload, Users } from 'lucide-react'
import {
  Badge,
  Button,
  buttonStyles,
  Card,
  CompanyMark,
  Field,
  Input,
  Select,
  Switch,
  Textarea,
} from '@/components/ui'
import { useApp } from '@/lib/store'
import { pluralize } from '@/lib/utils'

const sizeOptions = ['1-10', '11-50', '51-200', '201-500', '501-1000', '1000+']

export function EmployerCompany() {
  const { employerCompany, jobs, applications, toast } = useApp()
  const [form, setForm] = useState({
    name: employerCompany.name,
    website: employerCompany.website,
    location: employerCompany.location,
    industry: employerCompany.industry,
    companySize: employerCompany.companySize,
    foundedYear: String(employerCompany.foundedYear),
    description: employerCompany.description,
  })
  const [acceptingApplications, setAcceptingApplications] = useState(true)
  const [candidateEmails, setCandidateEmails] = useState(true)
  const [weeklyDigest, setWeeklyDigest] = useState(false)

  const set = (key: keyof typeof form, value: string) => setForm((prev) => ({ ...prev, [key]: value }))

  const companyJobs = jobs.filter((j) => j.companyId === employerCompany.id)
  const companyJobIds = new Set(companyJobs.map((j) => j.id))
  const companyApplications = applications.filter((a) => companyJobIds.has(a.jobId))

  const submit = (event: FormEvent) => {
    event.preventDefault()
    toast('Company profile saved', 'Changes are visible on your public profile in this demo.')
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Employer
          </p>
          <h1 className="mt-1.5 text-2xl font-semibold tracking-tight sm:text-3xl">Company</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            How candidates see {employerCompany.name} across Hireline.
          </p>
        </div>
        <div className="flex gap-2">
          <Link to={`/companies/${employerCompany.slug}`} className={buttonStyles({ variant: 'outline', size: 'md' })}>
            View public page
            <ArrowUpRight />
          </Link>
          <Button type="submit" form="company-form">
            Save changes
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <form id="company-form" onSubmit={submit} className="min-w-0 space-y-6">
          <Card className="p-5 sm:p-6">
            <div className="flex flex-wrap items-center gap-4">
              <CompanyMark name={form.name || employerCompany.name} size="lg" />
              <div className="min-w-0 flex-1">
                <h2 className="text-sm font-semibold">Company details</h2>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  This information appears on your public company profile and job listings.
                </p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => toast('Logo upload', 'Image uploads are not wired up in this demo.')}
              >
                <Upload />
                Change logo
              </Button>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <Field label="Company name" htmlFor="company-name">
                <Input id="company-name" value={form.name} onChange={(e) => set('name', e.target.value)} required />
              </Field>
              <Field label="Website" htmlFor="company-website">
                <Input
                  id="company-website"
                  type="url"
                  value={form.website}
                  onChange={(e) => set('website', e.target.value)}
                  placeholder="https://example.com"
                />
              </Field>
              <Field label="Industry" htmlFor="company-industry">
                <Input id="company-industry" value={form.industry} onChange={(e) => set('industry', e.target.value)} />
              </Field>
              <Field label="Team size" htmlFor="company-size">
                <Select id="company-size" value={form.companySize} onChange={(e) => set('companySize', e.target.value)}>
                  {sizeOptions.map((size) => (
                    <option key={size} value={size}>
                      {size} employees
                    </option>
                  ))}
                </Select>
              </Field>
              <Field label="Headquarters" htmlFor="company-location">
                <Input id="company-location" value={form.location} onChange={(e) => set('location', e.target.value)} />
              </Field>
              <Field label="Founded" htmlFor="company-founded">
                <Input
                  id="company-founded"
                  type="number"
                  min={1800}
                  max={2026}
                  value={form.foundedYear}
                  onChange={(e) => set('foundedYear', e.target.value)}
                />
              </Field>
              <div className="sm:col-span-2">
                <Field
                  label="About the company"
                  htmlFor="company-description"
                  hint="Two or three honest paragraphs beat a mission statement."
                >
                  <Textarea
                    id="company-description"
                    value={form.description}
                    onChange={(e) => set('description', e.target.value)}
                    className="min-h-40"
                  />
                </Field>
              </div>
            </div>
          </Card>

          <Card className="p-5 sm:p-6">
            <h2 className="text-sm font-semibold">Hiring preferences</h2>
            <p className="mt-0.5 text-xs text-muted-foreground">Defaults for every new role you post.</p>
            <div className="mt-5 space-y-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-[13px] font-medium">Accepting applications</p>
                  <p className="text-xs text-muted-foreground">Hide all apply buttons when switched off.</p>
                </div>
                <Switch
                  checked={acceptingApplications}
                  onChange={setAcceptingApplications}
                  label="Accepting applications"
                />
              </div>
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-[13px] font-medium">Candidate emails</p>
                  <p className="text-xs text-muted-foreground">Send a confirmation when someone applies.</p>
                </div>
                <Switch checked={candidateEmails} onChange={setCandidateEmails} label="Candidate emails" />
              </div>
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-[13px] font-medium">Weekly hiring digest</p>
                  <p className="text-xs text-muted-foreground">A Monday summary of pipeline movement.</p>
                </div>
                <Switch checked={weeklyDigest} onChange={setWeeklyDigest} label="Weekly hiring digest" />
              </div>
            </div>
          </Card>
        </form>

        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <Card className="p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
              Public preview
            </p>
            <div className="mt-4 flex items-start gap-3">
              <CompanyMark name={form.name || employerCompany.name} />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">{form.name || employerCompany.name}</p>
                <p className="mt-0.5 flex items-center gap-1 truncate text-[11px] text-muted-foreground">
                  <MapPin className="size-3" aria-hidden />
                  {form.location || 'Location'}
                </p>
              </div>
            </div>
            <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-muted-foreground">
              {form.description || 'Your company description will appear here.'}
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              <Badge variant="secondary">{form.industry || 'Industry'}</Badge>
              <Badge variant="outline">{form.companySize} employees</Badge>
            </div>
            <Link to={`/companies/${employerCompany.slug}`} className="mt-4 block">
              <Button variant="outline" size="sm" className="w-full">
                <ExternalLink />
                Open profile
              </Button>
            </Link>
          </Card>

          <Card className="p-5">
            <h2 className="text-sm font-semibold">At a glance</h2>
            <dl className="mt-3 space-y-3 text-[13px]">
              {[
                { label: 'Open roles', value: companyJobs.filter((j) => j.status === 'published').length, icon: Building2 },
                { label: 'Candidates', value: companyApplications.length, icon: Users },
                { label: 'Hires', value: companyApplications.filter((a) => a.status === 'hired').length, icon: Globe },
              ].map((stat) => (
                <div key={stat.label} className="flex items-center justify-between gap-3">
                  <dt className="flex items-center gap-2 text-muted-foreground">
                    <stat.icon className="size-3.5" aria-hidden />
                    {stat.label}
                  </dt>
                  <dd className="font-mono font-medium tabular">{stat.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 border-t border-border pt-3 text-[11px] leading-relaxed text-muted-foreground">
              {pluralize(companyJobs.length, 'role')} posted · {pluralize(companyApplications.length, 'application')} received
            </p>
          </Card>

          <Card className="bg-muted/40 p-4">
            <h2 className="text-xs font-semibold">Profile tips</h2>
            <ul className="mt-2 space-y-1.5 text-[11px] leading-relaxed text-muted-foreground">
              <li>• Say what you actually do, not what you aspire to.</li>
              <li>• Add a location if you hire in person.</li>
              <li>• Keep the description under 150 words.</li>
            </ul>
          </Card>
        </aside>
      </div>
    </div>
  )
}
