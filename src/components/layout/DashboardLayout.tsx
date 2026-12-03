import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import {
  ArrowLeftRight,
  Bookmark,
  Briefcase,
  Building2,
  ChevronRight,
  ExternalLink,
  FileText,
  LayoutDashboard,
  LogOut,
  Menu,
  Plus,
  Settings,
  User,
  Users,
  X,
  type LucideIcon,
} from 'lucide-react'
import { Avatar, Button, buttonStyles } from '@/components/ui'
import { Logo, ThemeToggle } from '@/components/layout/brand'
import { useApp } from '@/lib/store'
import { cn } from '@/lib/utils'

interface NavItem {
  to: string
  label: string
  icon: LucideIcon
  end?: boolean
}

const seekerNav: NavItem[] = [
  { to: '/seeker', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/seeker/applications', label: 'Applications', icon: FileText },
  { to: '/seeker/saved', label: 'Saved jobs', icon: Bookmark },
  { to: '/seeker/profile', label: 'Profile', icon: User },
]

const employerNav: NavItem[] = [
  { to: '/employer', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/employer/jobs', label: 'Jobs', icon: Briefcase },
  { to: '/employer/candidates', label: 'Candidates', icon: Users },
  { to: '/employer/company', label: 'Company', icon: Building2 },
]

const crumbLabels: Record<string, string> = {
  seeker: 'Job seeker',
  employer: 'Employer',
  applications: 'Applications',
  saved: 'Saved jobs',
  profile: 'Profile',
  jobs: 'Jobs',
  new: 'Post a job',
  candidates: 'Candidates',
  company: 'Company',
  settings: 'Settings',
}

function SidebarContent({ role, onNavigate }: { role: 'seeker' | 'employer'; onNavigate?: () => void }) {
  const { seeker, employer, employerCompany, session, signOut } = useApp()
  const nav = role === 'seeker' ? seekerNav : employerNav
  const account = role === 'seeker' ? seeker : employer

  return (
    <div className="flex h-full flex-col">
      <div className="flex h-16 shrink-0 items-center border-b border-sidebar-border px-5">
        <Logo />
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-5">
        {role === 'employer' && (
          <div className="mb-5 rounded-lg border border-sidebar-border bg-sidebar-accent/40 p-3">
            <div className="flex items-center gap-2.5">
              <span className="flex size-8 items-center justify-center rounded-md border border-border bg-background font-mono text-[11px] font-medium">
                {employerCompany.name.charAt(0)}
              </span>
              <div className="min-w-0">
                <p className="truncate text-[13px] font-medium leading-tight">{employerCompany.name}</p>
                <p className="truncate text-[11px] text-muted-foreground">Employer workspace</p>
              </div>
            </div>
            <Link
              to="/employer/jobs/new"
              onClick={onNavigate}
              className={buttonStyles({ variant: 'primary', size: 'sm', className: 'mt-3 w-full' })}
            >
              <Plus /> Post a job
            </Link>
          </div>
        )}

        <p className="px-3 pb-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
          Workspace
        </p>
        <nav aria-label="Dashboard" className="space-y-0.5">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={onNavigate}
              className={({ isActive }) =>
                cn(
                  'group flex items-center gap-2.5 rounded-md px-3 py-2 text-[13px] transition-colors',
                  isActive
                    ? 'bg-sidebar-accent font-medium text-sidebar-accent-foreground'
                    : 'text-muted-foreground hover:bg-sidebar-accent/60 hover:text-foreground',
                )
              }
            >
              <item.icon className="size-4 opacity-70" aria-hidden />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <p className="mt-6 px-3 pb-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
          Account
        </p>
        <nav aria-label="Account" className="space-y-0.5">
          <Link
            to={role === 'seeker' ? '/seeker/profile' : '/employer/company'}
            onClick={onNavigate}
            className="flex items-center gap-2.5 rounded-md px-3 py-2 text-[13px] text-muted-foreground transition-colors hover:bg-sidebar-accent/60 hover:text-foreground"
          >
            <Settings className="size-4 opacity-70" aria-hidden />
            Settings
          </Link>
          <Link
            to={role === 'seeker' ? '/employer' : '/seeker'}
            onClick={onNavigate}
            className="flex items-center gap-2.5 rounded-md px-3 py-2 text-[13px] text-muted-foreground transition-colors hover:bg-sidebar-accent/60 hover:text-foreground"
          >
            <ArrowLeftRight className="size-4 opacity-70" aria-hidden />
            {role === 'seeker' ? 'Employer demo' : 'Job seeker demo'}
          </Link>
        </nav>
      </div>

      <div className="shrink-0 border-t border-sidebar-border p-3">
        <div className="flex items-center gap-2.5 rounded-md p-2">
          <Avatar name={account.fullName} size="sm" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[13px] font-medium leading-tight">{account.fullName}</p>
            <p className="truncate text-[11px] text-muted-foreground">
              {session ? (role === 'seeker' ? 'Job seeker' : 'Employer') : 'Demo account'}
            </p>
          </div>
          {session ? (
            <Button variant="ghost" size="icon-sm" aria-label="Sign out" onClick={() => signOut()}>
              <LogOut />
            </Button>
          ) : (
            <Link
              to="/login"
              className="text-[11px] font-medium underline underline-offset-4 hover:no-underline"
            >
              Sign in
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}

export function DashboardLayout({ role }: { role: 'seeker' | 'employer' }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setMobileOpen(false), [pathname])

  const segments = pathname.split('/').filter(Boolean)
  const crumbs = segments.map((segment) => crumbLabels[segment] ?? segment)

  return (
    <div className="min-h-dvh bg-background lg:flex">
      <aside className="sticky top-0 hidden h-dvh w-60 shrink-0 border-r border-sidebar-border bg-sidebar text-sidebar-foreground lg:block">
        <SidebarContent role={role} />
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-foreground/40 backdrop-blur-[2px] animate-fade"
            onClick={() => setMobileOpen(false)}
            aria-hidden
          />
          <div className="absolute inset-y-0 left-0 w-72 border-r border-sidebar-border bg-sidebar text-sidebar-foreground shadow-xl animate-rise">
            <Button
              variant="ghost"
              size="icon-sm"
              className="absolute right-3 top-4 z-10"
              aria-label="Close navigation"
              onClick={() => setMobileOpen(false)}
            >
              <X />
            </Button>
            <SidebarContent role={role} onNavigate={() => setMobileOpen(false)} />
          </div>
        </div>
      )}

      <div className="flex min-h-dvh min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-3 border-b border-border bg-background/85 px-4 backdrop-blur-md sm:px-6">
          <div className="flex min-w-0 items-center gap-2">
            <Button
              variant="ghost"
              size="icon-sm"
              className="lg:hidden"
              aria-label="Open navigation"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
            >
              <Menu />
            </Button>
            <nav aria-label="Breadcrumb" className="min-w-0">
              <ol className="flex items-center gap-1.5 text-[13px]">
                <li className="text-muted-foreground">
                  <Link to="/" className="transition-colors hover:text-foreground">
                    Hireline
                  </Link>
                </li>
                {crumbs.map((crumb, i) => (
                  <li key={`${crumb}-${i}`} className="flex min-w-0 items-center gap-1.5">
                    <ChevronRight className="size-3 shrink-0 text-muted-foreground/60" aria-hidden />
                    <span
                      className={cn(
                        'truncate',
                        i === crumbs.length - 1 ? 'font-medium text-foreground' : 'text-muted-foreground',
                      )}
                    >
                      {crumb}
                    </span>
                  </li>
                ))}
              </ol>
            </nav>
          </div>

          <div className="flex shrink-0 items-center gap-1">
            <ThemeToggle />
            <Link
              to="/"
              className={buttonStyles({ variant: 'ghost', size: 'icon-sm' })}
              aria-label="View public site"
            >
              <ExternalLink />
            </Link>
            <span className="mx-1 hidden h-5 w-px bg-border sm:block" aria-hidden />
            <Link
              to={role === 'seeker' ? '/seeker/profile' : '/employer/company'}
              className="rounded-full"
              aria-label="Open account"
            >
              <Avatar name={role === 'seeker' ? 'Maya Chen' : 'Daniel Cho'} size="sm" />
            </Link>
          </div>
        </header>

        <main id="main" className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
