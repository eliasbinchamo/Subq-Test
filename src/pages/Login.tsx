import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'
import { AuthShell } from '@/pages/auth/AuthShell'
import { Button, Checkbox, Field, Input, Notice, Tabs } from '@/components/ui'
import { useApp, type DemoRole } from '@/lib/store'

const demoEmails: Record<DemoRole, string> = {
  job_seeker: 'maya.chen@example.com',
  employer: 'daniel@monospace.dev',
}

export function LoginPage() {
  const { signIn, toast } = useApp()
  const navigate = useNavigate()
  const [role, setRole] = useState<DemoRole>('job_seeker')
  const [email, setEmail] = useState(demoEmails.job_seeker)
  const [password, setPassword] = useState('demo1234')
  const [showPassword, setShowPassword] = useState(false)
  const [remember, setRemember] = useState(true)

  const changeRole = (value: string) => {
    const next = value as DemoRole
    setRole(next)
    setEmail(demoEmails[next])
  }

  const submit = (event: FormEvent) => {
    event.preventDefault()
    signIn(role)
    toast('Welcome back', role === 'job_seeker' ? 'Signed in as Maya Chen.' : 'Signed in as Daniel Cho.')
    navigate(role === 'job_seeker' ? '/seeker' : '/employer')
  }

  return (
    <AuthShell>
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Welcome back</h1>
        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
          Sign in to track applications or manage your hiring pipeline.
        </p>

        <Tabs
          className="mt-6"
          variant="pill"
          value={role}
          onChange={changeRole}
          items={[
            { value: 'job_seeker', label: 'Job seeker' },
            { value: 'employer', label: 'Employer' },
          ]}
        />

        <form className="mt-6 space-y-4" onSubmit={submit}>
          <Field label="Email" htmlFor="login-email">
            <Input
              id="login-email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
          </Field>

          <Field label="Password" htmlFor="login-password">
            <div className="relative">
              <Input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pr-9"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-1.5 top-1/2 flex size-6 -translate-y-1/2 items-center justify-center rounded-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {showPassword ? <EyeOff className="size-3.5" /> : <Eye className="size-3.5" />}
              </button>
            </div>
          </Field>

          <div className="flex items-center justify-between gap-3">
            <Checkbox label="Remember me" checked={remember} onChange={setRemember} />
            <button
              type="button"
              onClick={() => toast('Check your inbox', 'A reset link would be sent to your email.')}
              className="text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
            >
              Forgot password?
            </button>
          </div>

          <Button type="submit" size="lg" className="w-full">
            Sign in
          </Button>
          <Notice>
            Demo mode: credentials are prefilled and any email or password will work. Your data stays
            in this browser.
          </Notice>
        </form>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          New to Hireline?{' '}
          <Link to="/register" className="font-medium text-foreground underline-offset-4 hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </AuthShell>
  )
}
