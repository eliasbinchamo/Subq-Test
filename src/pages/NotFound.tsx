import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, Compass } from 'lucide-react'
import { buttonStyles } from '@/components/ui'

export function NotFoundPage() {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col items-start px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
        404 · Position not found
      </p>
      <h1 className="mt-3 max-w-2xl text-balance text-4xl font-semibold leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl">
        This page went looking for a job elsewhere.
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
        The link may be old, or the role may have been filled. Either way, there is a way back.
      </p>
      <div className="mt-8 flex flex-wrap gap-2">
        <Link to="/" className={buttonStyles({ variant: 'primary', size: 'md' })}>
          <ArrowLeft />
          Back home
        </Link>
        <Link to="/jobs" className={buttonStyles({ variant: 'outline', size: 'md' })}>
          <Compass />
          Browse jobs
          <ArrowUpRight />
        </Link>
      </div>
    </div>
  )
}
