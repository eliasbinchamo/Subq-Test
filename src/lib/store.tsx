import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import type { Application, ApplicationStatus, Company, Job, JobStatus, User } from '@/data/types'
import {
  DEMO_COMPANY_ID,
  DEMO_EMPLOYER_ID,
  DEMO_SEEKER_ID,
  applications as seedApplications,
  companies,
  jobs as seedJobs,
  savedJobs as seedSavedJobs,
  users,
} from '@/data/mock'

export type DemoRole = 'job_seeker' | 'employer'
type Theme = 'light' | 'dark'

export interface Toast {
  id: number
  title: string
  description?: string
}

const KEYS = {
  saved: 'hireline.v1.saved',
  applications: 'hireline.v1.applications',
  jobs: 'hireline.v1.jobs',
  session: 'hireline.v1.session',
  theme: 'hireline.theme',
} as const

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

function persist(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* storage unavailable — keep the in-memory state */
  }
}

interface AppContextValue {
  jobs: Job[]
  applications: Application[]
  savedJobIds: string[]
  session: DemoRole | null
  theme: Theme
  toasts: Toast[]
  seeker: User
  employer: User
  employerCompany: Company
  toggleSavedJob: (jobId: string) => void
  isSaved: (jobId: string) => boolean
  applyToJob: (jobId: string, coverLetter: string, resumeName: string) => boolean
  hasApplied: (jobId: string) => boolean
  updateApplicationStatus: (id: string, status: ApplicationStatus) => void
  addJob: (job: Job) => void
  updateJobStatus: (id: string, status: JobStatus) => void
  signIn: (role: DemoRole) => void
  signOut: () => void
  toggleTheme: () => void
  toast: (title: string, description?: string) => void
  dismissToast: (id: number) => void
}

const AppContext = createContext<AppContextValue | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [jobs, setJobs] = useState<Job[]>(() => load(KEYS.jobs, seedJobs))
  const [applications, setApplications] = useState<Application[]>(() =>
    load(KEYS.applications, seedApplications),
  )
  const [savedJobIds, setSavedJobIds] = useState<string[]>(() =>
    load(
      KEYS.saved,
      seedSavedJobs.filter((s) => s.userId === DEMO_SEEKER_ID).map((s) => s.jobId),
    ),
  )
  const [session, setSession] = useState<DemoRole | null>(() => load(KEYS.session, null))
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.classList.contains('dark') ? 'dark' : 'light',
  )
  const [toasts, setToasts] = useState<Toast[]>([])
  const toastId = useRef(0)

  useEffect(() => persist(KEYS.jobs, jobs), [jobs])
  useEffect(() => persist(KEYS.applications, applications), [applications])
  useEffect(() => persist(KEYS.saved, savedJobIds), [savedJobIds])
  useEffect(() => persist(KEYS.session, session), [session])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    try {
      localStorage.setItem(KEYS.theme, theme)
    } catch {
      /* ignore */
    }
  }, [theme])

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const toast = useCallback(
    (title: string, description?: string) => {
      const id = ++toastId.current
      setToasts((prev) => [...prev.slice(-2), { id, title, description }])
      window.setTimeout(() => dismissToast(id), 4200)
    },
    [dismissToast],
  )

  const toggleSavedJob = useCallback(
    (jobId: string) => {
      setSavedJobIds((prev) => {
        const exists = prev.includes(jobId)
        toast(exists ? 'Removed from saved jobs' : 'Saved for later')
        return exists ? prev.filter((id) => id !== jobId) : [jobId, ...prev]
      })
    },
    [toast],
  )

  const isSaved = useCallback((jobId: string) => savedJobIds.includes(jobId), [savedJobIds])

  const hasApplied = useCallback(
    (jobId: string) =>
      applications.some((a) => a.jobId === jobId && a.applicantId === DEMO_SEEKER_ID),
    [applications],
  )

  const applyToJob = useCallback(
    (jobId: string, coverLetter: string, resumeName: string) => {
      if (applications.some((a) => a.jobId === jobId && a.applicantId === DEMO_SEEKER_ID)) {
        toast('You already applied to this role')
        return false
      }
      const now = new Date().toISOString()
      const application: Application = {
        id: `a_local_${Date.now()}`,
        jobId,
        applicantId: DEMO_SEEKER_ID,
        coverLetter,
        resumeUrl: resumeName,
        status: 'applied',
        createdAt: now,
        updatedAt: now,
      }
      setApplications((prev) => [application, ...prev])
      toast('Application sent', 'You can track it from your dashboard.')
      return true
    },
    [applications, toast],
  )

  const updateApplicationStatus = useCallback(
    (id: string, status: ApplicationStatus) => {
      setApplications((prev) =>
        prev.map((a) =>
          a.id === id ? { ...a, status, updatedAt: new Date().toISOString() } : a,
        ),
      )
      toast('Candidate moved', `Status updated to ${status.replace('_', ' ')}.`)
    },
    [toast],
  )

  const addJob = useCallback(
    (job: Job) => {
      setJobs((prev) => [job, ...prev])
      toast('Job published', 'Your role is now live on Hireline.')
    },
    [toast],
  )

  const updateJobStatus = useCallback(
    (id: string, status: JobStatus) => {
      setJobs((prev) => prev.map((j) => (j.id === id ? { ...j, status } : j)))
      toast(status === 'paused' ? 'Job paused' : status === 'closed' ? 'Job closed' : 'Job updated')
    },
    [toast],
  )

  const signIn = useCallback((role: DemoRole) => setSession(role), [])
  const signOut = useCallback(() => setSession(null), [])
  const toggleTheme = useCallback(
    () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark')),
    [],
  )

  const seeker = users.find((u) => u.id === DEMO_SEEKER_ID)!
  const employer = users.find((u) => u.id === DEMO_EMPLOYER_ID)!
  const employerCompany = companies.find((c) => c.id === DEMO_COMPANY_ID)!

  const value = useMemo<AppContextValue>(
    () => ({
      jobs,
      applications,
      savedJobIds,
      session,
      theme,
      toasts,
      seeker,
      employer,
      employerCompany,
      toggleSavedJob,
      isSaved,
      applyToJob,
      hasApplied,
      updateApplicationStatus,
      addJob,
      updateJobStatus,
      signIn,
      signOut,
      toggleTheme,
      toast,
      dismissToast,
    }),
    [
      jobs,
      applications,
      savedJobIds,
      session,
      theme,
      toasts,
      seeker,
      employer,
      employerCompany,
      toggleSavedJob,
      isSaved,
      applyToJob,
      hasApplied,
      updateApplicationStatus,
      addJob,
      updateJobStatus,
      signIn,
      signOut,
      toggleTheme,
      toast,
      dismissToast,
    ],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp(): AppContextValue {
  const context = useContext(AppContext)
  if (!context) throw new Error('useApp must be used within AppProvider')
  return context
}
