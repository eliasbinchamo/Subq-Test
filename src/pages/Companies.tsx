import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Building2, MapPin, Search } from 'lucide-react'
import { Badge, Card, CompanyMark, EmptyState, Input, Select } from '@/components/ui'
import { companies } from '@/data/mock'
import { useApp } from '@/lib/store'
import { pluralize } from '@/lib/utils'

export function CompaniesPage() {
  const { jobs } = useApp()
  const [query, setQuery] = useState('')
  const [industry, setIndustry] = useState('all')

  const industries = useMemo(
    () => [...new Set(companies.map((c) => c.industry))].sort(),
    [],
  )

  const openRoles = (companyId: string) =>
    jobs.filter((j) => j.companyId === companyId && j.status === 'published').length

  const filtered = companies.filter((company) => {
    const q = query.trim().toLowerCase()
    const matchesQuery =
      !q ||
      `${company.name} ${company.industry} ${company.location} ${company.description}`
        .toLowerCase()
        .includes(q)
    const matchesIndustry = industry === 'all' || company.industry === industry
    return matchesQuery && matchesIndustry
  })

  return (
    <div>
      <section className="relative overflow-hidden border-b border-border bg-muted/30">
        <div className="pointer-events-none absolute inset-0 bg-dot-grid opacity-40 [mask-image:radial-gradient(ellipse_at_top,black_5%,transparent_60%)]" aria-hidden />
        <div className="relative mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Directory
          </p>
          <h1 className="mt-2 max-w-2xl text-balance text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            Companies building with care.
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
            {companies.length} teams hiring on Hireline, from two-person studios to public companies.
            Follow the ones you want to hear from.
          </p>

          <div className="mt-7 flex max-w-2xl flex-col gap-2 sm:flex-row">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
              <label htmlFor="company-search" className="sr-only">
                Search companies
              </label>
              <Input
                id="company-search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search companies, industries, or cities"
                className="pl-9"
              />
            </div>
            <div className="sm:w-52">
              <label htmlFor="company-industry" className="sr-only">
                Filter by industry
              </label>
              <Select id="company-industry" value={industry} onChange={(e) => setIndustry(e.target.value)}>
                <option value="all">All industries</option>
                {industries.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </Select>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            <span className="font-medium text-foreground">{filtered.length}</span>{' '}
            {filtered.length === 1 ? 'company' : 'companies'}
          </p>
          <Badge variant="outline" className="gap-1.5">
            <Building2 className="size-3" aria-hidden />
            Verified profiles
          </Badge>
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            className="mt-6"
            icon={<Search />}
            title="No companies match that search"
            description="Try a different industry or a broader term."
            action={
              <button
                type="button"
                onClick={() => {
                  setQuery('')
                  setIndustry('all')
                }}
                className="text-sm underline underline-offset-4"
              >
                Clear search
              </button>
            }
          />
        ) : (
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((company) => (
              <Card as="li" key={company.id} className="group overflow-hidden transition-all hover:border-foreground/20 hover:shadow-sm">
                <Link to={`/companies/${company.slug}`} className="flex h-full flex-col p-5">
                  <div className="flex items-start justify-between gap-3">
                    <CompanyMark name={company.name} />
                    <span className="flex size-7 items-center justify-center rounded-full border border-border text-muted-foreground transition-all group-hover:border-foreground/20 group-hover:text-foreground">
                      <ArrowUpRight className="size-3.5" aria-hidden />
                    </span>
                  </div>
                  <h2 className="mt-4 text-base font-semibold tracking-tight">{company.name}</h2>
                  <p className="mt-0.5 flex items-center gap-1.5 text-xs text-muted-foreground">
                    <MapPin className="size-3" aria-hidden />
                    {company.location}
                  </p>
                  <p className="mt-3 line-clamp-2 flex-1 text-[13px] leading-relaxed text-muted-foreground">
                    {company.description}
                  </p>
                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-border pt-3">
                    <Badge variant="secondary">{company.industry}</Badge>
                    <span className="font-mono text-[11px] text-muted-foreground">
                      {pluralize(openRoles(company.id), 'role')}
                    </span>
                  </div>
                </Link>
              </Card>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
