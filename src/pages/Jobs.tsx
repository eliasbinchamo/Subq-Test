import { useMemo, useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Bell, MapPin, Search, SlidersHorizontal, X } from 'lucide-react'
import { Badge, Button, Dialog, EmptyState, Input, Pagination, Select } from '@/components/ui'
import { JobCard } from '@/components/jobs/JobCard'
import {
  JobFilters,
  countActiveFilters,
  defaultFilters,
  type JobFiltersState,
} from '@/components/jobs/JobFilters'
import { companies } from '@/data/mock'
import { experienceLabel, jobTypeLabel, workModeLabel } from '@/lib/format'
import { useApp } from '@/lib/store'
import { cn, pluralize } from '@/lib/utils'

const PAGE_SIZE = 6

type SortKey = 'newest' | 'salary' | 'company'

export function JobsPage() {
  const { jobs, toast } = useApp()
  const [searchParams] = useSearchParams()
  const [filters, setFilters] = useState<JobFiltersState>(() => ({
    ...defaultFilters,
    q: searchParams.get('q') ?? '',
    location: searchParams.get('location') ?? '',
    category: searchParams.get('category') ?? 'all',
  }))
  const [query, setQuery] = useState(filters.q)
  const [location, setLocation] = useState(filters.location)
  const [sort, setSort] = useState<SortKey>('newest')
  const [page, setPage] = useState(1)
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)
  const [alertEmail, setAlertEmail] = useState('')

  const categories = useMemo(
    () => [...new Set(jobs.filter((j) => j.status === 'published').map((j) => j.category))].sort(),
    [jobs],
  )

  const filtered = useMemo(() => {
    const q = filters.q.trim().toLowerCase()
    const loc = filters.location.trim().toLowerCase()
    const result = jobs.filter((job) => {
      if (job.status !== 'published') return false
      const company = companies.find((c) => c.id === job.companyId)
      if (q) {
        const haystack = `${job.title} ${job.category} ${job.description} ${company?.name ?? ''}`.toLowerCase()
        if (!haystack.includes(q)) return false
      }
      if (loc && !`${job.location} ${job.workMode}`.toLowerCase().includes(loc)) return false
      if (filters.types.length && !filters.types.includes(job.jobType)) return false
      if (filters.modes.length && !filters.modes.includes(job.workMode)) return false
      if (filters.level !== 'all' && job.experienceLevel !== filters.level) return false
      if (filters.category !== 'all' && job.category !== filters.category) return false
      if (filters.minSalary > 0 && job.salaryMax < filters.minSalary) return false
      return true
    })

    return result.sort((a, b) => {
      if (sort === 'salary') return b.salaryMax - a.salaryMax
      if (sort === 'company') {
        const ca = companies.find((c) => c.id === a.companyId)?.name ?? ''
        const cb = companies.find((c) => c.id === b.companyId)?.name ?? ''
        return ca.localeCompare(cb)
      }
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    })
  }, [jobs, filters, sort])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)
  const visible = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)

  const applyFilters = (next: JobFiltersState) => {
    setFilters(next)
    setPage(1)
  }

  const clearAll = () => {
    applyFilters(defaultFilters)
    setQuery('')
    setLocation('')
  }

  const onSearch = (event: FormEvent) => {
    event.preventDefault()
    applyFilters({ ...filters, q: query, location })
  }

  const toggleMode = (mode: JobFiltersState['modes'][number]) => {
    applyFilters({
      ...filters,
      modes: filters.modes.includes(mode)
        ? filters.modes.filter((m) => m !== mode)
        : [mode],
    })
  }

  const chips: Array<{ key: string; label: string; remove: () => void }> = []
  if (filters.q) chips.push({ key: 'q', label: `“${filters.q}”`, remove: () => applyFilters({ ...filters, q: '' }) })
  if (filters.location)
    chips.push({ key: 'location', label: filters.location, remove: () => applyFilters({ ...filters, location: '' }) })
  if (filters.category !== 'all')
    chips.push({ key: 'category', label: filters.category, remove: () => applyFilters({ ...filters, category: 'all' }) })
  if (filters.level !== 'all')
    chips.push({
      key: 'level',
      label: experienceLabel[filters.level],
      remove: () => applyFilters({ ...filters, level: 'all' }),
    })
  filters.types.forEach((type) =>
    chips.push({
      key: `type-${type}`,
      label: jobTypeLabel[type],
      remove: () => applyFilters({ ...filters, types: filters.types.filter((t) => t !== type) }),
    }),
  )
  filters.modes.forEach((mode) =>
    chips.push({
      key: `mode-${mode}`,
      label: workModeLabel[mode],
      remove: () => applyFilters({ ...filters, modes: filters.modes.filter((m) => m !== mode) }),
    }),
  )
  if (filters.minSalary > 0)
    chips.push({
      key: 'salary',
      label: `$${Math.round(filters.minSalary / 1000)}k+`,
      remove: () => applyFilters({ ...filters, minSalary: 0 }),
    })

  return (
    <div>
      {/* Search header */}
      <section className="border-b border-border bg-muted/30">
        <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Job board
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Find your next role</h1>
          <p className="mt-2 max-w-lg text-sm text-muted-foreground">
            {pluralize(jobs.filter((j) => j.status === 'published').length, 'role')} across{' '}
            {pluralize(companies.length, 'company', 'companies')}. Search by title, team, or the work you
            want to do.
          </p>

          <form
            onSubmit={onSearch}
            role="search"
            aria-label="Search jobs"
            className="mt-6 flex max-w-3xl flex-col gap-1 rounded-xl border border-border bg-card p-1.5 shadow-sm sm:flex-row sm:items-center"
          >
            <div className="flex min-w-0 flex-1 items-center gap-2 px-2.5 py-2">
              <Search className="size-4 shrink-0 text-muted-foreground" aria-hidden />
              <label htmlFor="jobs-q" className="sr-only">
                Search roles
              </label>
              <Input
                id="jobs-q"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Role, company, or keyword"
                className="h-auto border-0 bg-transparent p-0 shadow-none focus-visible:ring-0"
              />
            </div>
            <span className="hidden h-6 w-px bg-border sm:block" aria-hidden />
            <div className="flex min-w-0 flex-1 items-center gap-2 px-2.5 py-2">
              <MapPin className="size-4 shrink-0 text-muted-foreground" aria-hidden />
              <label htmlFor="jobs-location" className="sr-only">
                Location
              </label>
              <Input
                id="jobs-location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="City or remote"
                className="h-auto border-0 bg-transparent p-0 shadow-none focus-visible:ring-0"
              />
            </div>
            <Button type="submit" className="sm:w-auto">
              Search
            </Button>
          </form>

          <div className="mt-4 flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-[11px] text-muted-foreground">Quick filters</span>
            {(['remote', 'hybrid', 'onsite'] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => toggleMode(mode)}
                aria-pressed={filters.modes.includes(mode)}
                className={cn(
                  'rounded-full border px-3 py-1 text-[11px] transition-colors',
                  filters.modes.includes(mode)
                    ? 'border-foreground bg-foreground text-background'
                    : 'border-border bg-background text-muted-foreground hover:border-foreground/30 hover:text-foreground',
                )}
              >
                {workModeLabel[mode]}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <div className="grid gap-8 lg:grid-cols-[236px_minmax(0,1fr)]">
          {/* Filters sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 space-y-6">
              <JobFilters
                filters={filters}
                onChange={applyFilters}
                categories={categories}
                onClear={clearAll}
              />
              <div className="rounded-lg border border-border bg-card p-4">
                <div className="flex items-center gap-2">
                  <Bell className="size-3.5" aria-hidden />
                  <h2 className="text-[13px] font-medium">Job alert</h2>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  New roles that match these filters, once a week.
                </p>
                <form
                  className="mt-3 space-y-2"
                  onSubmit={(e) => {
                    e.preventDefault()
                    toast('Job alert created', 'We will email matching roles every Tuesday.')
                    setAlertEmail('')
                  }}
                >
                  <label htmlFor="alert-email" className="sr-only">
                    Email for job alerts
                  </label>
                  <Input
                    id="alert-email"
                    type="email"
                    required
                    value={alertEmail}
                    onChange={(e) => setAlertEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="h-8 text-xs"
                  />
                  <Button type="submit" variant="outline" size="sm" className="w-full">
                    Create alert
                  </Button>
                </form>
              </div>
            </div>
          </aside>

          {/* Results */}
          <div className="min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-muted-foreground">
                <span className="font-medium text-foreground">{filtered.length}</span>{' '}
                {filtered.length === 1 ? 'role' : 'roles'}
                {filters.q && <> for “{filters.q}”</>}
              </p>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="lg:hidden"
                  onClick={() => setMobileFiltersOpen(true)}
                >
                  <SlidersHorizontal />
                  Filters
                  {countActiveFilters(filters) > 0 && (
                    <span className="rounded-full bg-foreground px-1.5 text-[10px] text-background">
                      {countActiveFilters(filters)}
                    </span>
                  )}
                </Button>
                <label htmlFor="sort" className="sr-only">
                  Sort results
                </label>
                <Select
                  id="sort"
                  value={sort}
                  onChange={(e) => setSort(e.target.value as SortKey)}
                  className="w-40"
                >
                  <option value="newest">Newest first</option>
                  <option value="salary">Highest pay</option>
                  <option value="company">Company A–Z</option>
                </Select>
              </div>
            </div>

            {chips.length > 0 && (
              <div className="mt-3 flex flex-wrap items-center gap-1.5">
                {chips.map((chip) => (
                  <Badge key={chip.key} variant="secondary" className="gap-1 pr-1">
                    {chip.label}
                    <button
                      type="button"
                      onClick={chip.remove}
                      aria-label={`Remove filter ${chip.label}`}
                      className="rounded-full p-0.5 transition-colors hover:bg-foreground/10"
                    >
                      <X className="size-3" />
                    </button>
                  </Badge>
                ))}
                <button
                  type="button"
                  onClick={clearAll}
                  className="ml-1 text-[11px] text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                >
                  Clear all
                </button>
              </div>
            )}

            <div className="mt-5 space-y-3">
              {visible.length > 0 ? (
                visible.map((job) => <JobCard key={job.id} job={job} />)
              ) : (
                <EmptyState
                  icon={<Search />}
                  title="No roles match those filters"
                  description="Try removing a filter or searching for a broader term. New roles are added every week."
                  action={
                    <Button variant="outline" size="sm" onClick={clearAll}>
                      Clear all filters
                    </Button>
                  }
                />
              )}
            </div>

            <Pagination
              page={currentPage}
              totalPages={totalPages}
              onChange={(p) => {
                setPage(p)
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
              className="mt-8"
            />
          </div>
        </div>
      </div>

      <Dialog
        open={mobileFiltersOpen}
        onOpenChange={setMobileFiltersOpen}
        title="Filter jobs"
        description="Narrow the board to the roles that fit."
        footer={
          <>
            <Button variant="outline" onClick={clearAll}>
              Clear all
            </Button>
            <Button onClick={() => setMobileFiltersOpen(false)}>
              Show {filtered.length} {filtered.length === 1 ? 'role' : 'roles'}
            </Button>
          </>
        }
      >
        <JobFilters
          filters={filters}
          onChange={applyFilters}
          categories={categories}
          onClear={clearAll}
        />
      </Dialog>
    </div>
  )
}
