import type { ExperienceLevel, JobType, WorkMode } from '@/data/types'
import { Checkbox, Field, Select } from '@/components/ui'
import { experienceLabel, jobTypeLabel, workModeLabel } from '@/lib/format'
import { cn } from '@/lib/utils'

export interface JobFiltersState {
  q: string
  location: string
  types: JobType[]
  modes: WorkMode[]
  level: ExperienceLevel | 'all'
  category: string
  minSalary: number
}

export const defaultFilters: JobFiltersState = {
  q: '',
  location: '',
  types: [],
  modes: [],
  level: 'all',
  category: 'all',
  minSalary: 0,
}

export function countActiveFilters(filters: JobFiltersState): number {
  return (
    (filters.q ? 1 : 0) +
    (filters.location ? 1 : 0) +
    filters.types.length +
    filters.modes.length +
    (filters.level !== 'all' ? 1 : 0) +
    (filters.category !== 'all' ? 1 : 0) +
    (filters.minSalary > 0 ? 1 : 0)
  )
}

const jobTypes: JobType[] = ['full_time', 'part_time', 'contract', 'internship', 'temporary']
const workModes: WorkMode[] = ['remote', 'hybrid', 'onsite']
const levels: ExperienceLevel[] = ['internship', 'entry', 'mid', 'senior', 'lead', 'executive']

export function JobFilters({
  filters,
  onChange,
  categories,
  onClear,
  className,
}: {
  filters: JobFiltersState
  onChange: (filters: JobFiltersState) => void
  categories: string[]
  onClear: () => void
  className?: string
}) {
  const set = <K extends keyof JobFiltersState>(key: K, value: JobFiltersState[K]) =>
    onChange({ ...filters, [key]: value })

  const toggleArray = <T,>(list: T[], item: T): T[] =>
    list.includes(item) ? list.filter((v) => v !== item) : [...list, item]

  return (
    <div className={cn('space-y-6', className)}>
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold">Filters</h2>
        <button
          type="button"
          onClick={onClear}
          className="text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
        >
          Clear all
        </button>
      </div>

      <Field label="Category" htmlFor="filter-category">
        <Select
          id="filter-category"
          value={filters.category}
          onChange={(e) => set('category', e.target.value)}
        >
          <option value="all">All categories</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </Select>
      </Field>

      <fieldset>
        <legend className="mb-2.5 text-[13px] font-medium">Job type</legend>
        <div className="space-y-2.5">
          {jobTypes.map((type) => (
            <Checkbox
              key={type}
              label={jobTypeLabel[type]}
              checked={filters.types.includes(type)}
              onChange={() => set('types', toggleArray(filters.types, type))}
            />
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-2.5 text-[13px] font-medium">Work mode</legend>
        <div className="space-y-2.5">
          {workModes.map((mode) => (
            <Checkbox
              key={mode}
              label={workModeLabel[mode]}
              checked={filters.modes.includes(mode)}
              onChange={() => set('modes', toggleArray(filters.modes, mode))}
            />
          ))}
        </div>
      </fieldset>

      <Field label="Experience level" htmlFor="filter-level">
        <Select
          id="filter-level"
          value={filters.level}
          onChange={(e) => set('level', e.target.value as ExperienceLevel | 'all')}
        >
          <option value="all">Any level</option>
          {levels.map((level) => (
            <option key={level} value={level}>
              {experienceLabel[level]}
            </option>
          ))}
        </Select>
      </Field>

      <div>
        <div className="flex items-center justify-between">
          <label htmlFor="filter-salary" className="text-[13px] font-medium">
            Minimum salary
          </label>
          <span className="font-mono text-xs tabular text-muted-foreground">
            {filters.minSalary === 0 ? 'Any' : `$${Math.round(filters.minSalary / 1000)}k+`}
          </span>
        </div>
        <input
          id="filter-salary"
          type="range"
          min={0}
          max={200000}
          step={10000}
          value={filters.minSalary}
          onChange={(e) => set('minSalary', Number(e.target.value))}
          className="mt-3 w-full accent-[var(--foreground)]"
        />
        <div className="mt-1 flex justify-between font-mono text-[10px] text-muted-foreground">
          <span>$0</span>
          <span>$200k</span>
        </div>
      </div>
    </div>
  )
}
