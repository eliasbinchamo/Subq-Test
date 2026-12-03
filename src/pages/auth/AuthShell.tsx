import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { Avatar, Badge, Card, CompanyMark, StatusBadge } from '@/components/ui'
import { Logo } from '@/components/layout/brand'

export function AuthShell({ children }: { children: ReactNode }) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-[1fr_1fr]">
      <div className="flex min-h-dvh flex-col">
        <header className="flex h-16 shrink-0 items-center justify-between px-5 sm:px-8">
          <Logo />
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-md px-2 py-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-3.5" aria-hidden />
            Back to site
          </Link>
        </header>
        <main className="flex flex-1 items-center justify-center px-5 py-8 sm:px-8">
          <div className="w-full max-w-sm animate-rise">{children}</div>
        </main>
        <footer className="flex shrink-0 items-center justify-between gap-3 px-5 py-5 text-[11px] text-muted-foreground sm:px-8">
          <p>© 2026 Hireline, Inc.</p>
          <div className="flex gap-4">
            <Link to="/" className="hover:text-foreground">
              Privacy
            </Link>
            <Link to="/" className="hover:text-foreground">
              Terms
            </Link>
          </div>
        </footer>
      </div>

      <aside className="relative hidden flex-col justify-between overflow-hidden border-l border-border bg-muted/30 p-10 lg:flex xl:p-12">
        <div className="pointer-events-none absolute inset-0 bg-dot-grid opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_70%)]" aria-hidden />

        <div className="relative flex items-center justify-between">
          <Badge variant="outline" className="gap-1.5 bg-background">
            <span className="size-1.5 rounded-full bg-foreground" aria-hidden />
            Demo workspace
          </Badge>
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            Hireline / 2026
          </span>
        </div>

        <div className="relative max-w-md">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            A calmer way to hire
          </p>
          <p className="mt-4 text-balance text-[28px] font-medium leading-[1.12] tracking-tight xl:text-[32px]">
            “I stopped keeping a spreadsheet of applications. That alone was worth it.”
          </p>
          <div className="mt-6 flex items-center gap-3">
            <Avatar name="Elena Rossi" size="sm" />
            <div className="text-xs">
              <p className="font-medium">Elena Rossi</p>
              <p className="text-muted-foreground">Design systems · hired at Monospace</p>
            </div>
          </div>

          <Card className="mt-10 max-w-sm p-4 shadow-sm">
            <div className="flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-2.5">
                <CompanyMark name="Monospace" size="sm" />
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-medium leading-tight">Senior Product Designer</p>
                  <p className="truncate text-[11px] text-muted-foreground">Monospace · San Francisco</p>
                </div>
              </div>
              <StatusBadge status="interview" />
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-border pt-3 text-[11px] text-muted-foreground">
              <span>Interview · Friday, 11:00 AM</span>
              <ArrowUpRight className="size-3.5" aria-hidden />
            </div>
          </Card>
        </div>

        <dl className="relative grid grid-cols-3 gap-4 border-t border-border pt-6">
          {[
            ['8,400', 'open roles'],
            ['1,240', 'companies'],
            ['94%', 'response rate'],
          ].map(([value, label]) => (
            <div key={label}>
              <dt className="sr-only">{label}</dt>
              <dd className="font-mono text-lg font-medium tabular tracking-tight">{value}</dd>
              <dd className="mt-0.5 text-[11px] text-muted-foreground">{label}</dd>
            </div>
          ))}
        </dl>
      </aside>
    </div>
  )
}
