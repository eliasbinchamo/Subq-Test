import { Link } from 'react-router-dom'
import { Moon, Sun } from 'lucide-react'
import { useApp } from '@/lib/store'
import { Button } from '@/components/ui'
import { cn } from '@/lib/utils'

export function Logo({ className, to = '/' }: { className?: string; to?: string }) {
  return (
    <Link
      to={to}
      aria-label="Hireline home"
      className={cn('inline-flex items-center gap-2.5 rounded-sm', className)}
    >
      <span className="flex size-7 items-center justify-center rounded-md bg-foreground text-background">
        <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <path d="M3 2v12M13 2v12M3 8h10" strokeLinecap="square" />
        </svg>
      </span>
      <span className="text-[17px] font-semibold tracking-[-0.03em]">Hireline</span>
    </Link>
  )
}

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggleTheme } = useApp()
  return (
    <Button
      variant="ghost"
      size="icon-sm"
      onClick={toggleTheme}
      aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      className={className}
    >
      {theme === 'dark' ? <Sun /> : <Moon />}
    </Button>
  )
}
