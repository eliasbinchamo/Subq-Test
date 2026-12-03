import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Building2, Check, User } from 'lucide-react'
import { AuthShell } from '@/pages/auth/AuthShell'
import { Button, Checkbox, Field, Input, Notice } from '@/components/ui'
import { useApp, type DemoRole } from '@/lib/store'
import { cn } from '@/lib/utils'

const roleOptions: Array<{
  value: DemoRole
  title: string
  description: string
  icon: typeof User
}> = [
  {
    value: 'job_seeker',
    title: 'I’m looking for work',
    description: 'Build a profile, save roles, and track every application.',
    icon: User,
  },
  {
    value: 'employer',
    title: 'I’m hiring',
    description: 'Post jobs and manage candidates in one pipeline.',
    icon: Building2,
  },
]

export function RegisterPage() {
  const { signIn, toast } = useApp()
  const navigate = useNavigate()
  const [role, setRole] = useState<DemoRole>('job_seeker')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [company, setCompany] = useState('')
  const [terms, setTerms] = useState(false)

  const submit = (event: FormEvent) => {
    event.preventDefault()
    signIn(role)
    toast('Account created', `Welcome to Hireline${name ? `, ${name.split(' ')[0]}` : ''}.`)
    navigate(role === 'job_seeker' ? '/seeker' : '/employer')
  }

  return (
    <AuthShell>
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Create your account</h1>
        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
          One profile, every opportunity. It takes about a minute.
        </p>

        <form className="mt-6 space-y-4" onSubmit={submit}>
          <fieldset>
            <legend className="mb-2 text-[13px] font-medium">I am here to…</legend>
            <div className="grid gap-2">
              {roleOptions.map((option) => {
                const active = role === option.value
                return (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setRole(option.value)}
                    className={cn(
                      'flex items-start gap-3 rounded-lg border px-3.5 py-3 text-left transition-colors',
                      active
                        ? 'border-foreground bg-muted/60'
                        : 'border-border bg-background hover:border-foreground/25',
                    )}
                  >
                    <span
                      className={cn(
                        'mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-md border',
                        active ? 'border-transparent bg-foreground text-background' : 'border-border text-muted-foreground',
                      )}
                    >
                      <option.icon className="size-3.5" aria-hidden />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[13px] font-medium leading-tight">{option.title}</span>
                      <span className="mt-0.5 block text-xs leading-relaxed text-muted-foreground">
                        {option.description}
                      </span>
                    </span>
                    {active && <Check className="mt-1 size-3.5 shrink-0" aria-hidden />}
                  </button>
                )
              })}
            </div>
          </fieldset>

          {role === 'employer' && (
            <Field label="Company name" htmlFor="register-company">
              <Input
                id="register-company"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="e.g. Monospace"
                autoComplete="organization"
              />
            </Field>
          )}

          <Field label="Full name" htmlFor="register-name">
            <Input
              id="register-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Maya Chen"
              autoComplete="name"
              required
            />
          </Field>

          <Field label="Work email" htmlFor="register-email">
            <Input
              id="register-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
              required
            />
          </Field>

          <Field label="Password" htmlFor="register-password" hint="At least 8 characters.">
            <Input
              id="register-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              autoComplete="new-password"
              minLength={8}
              required
            />
          </Field>

          <Checkbox
            label="I agree to the Terms of Service and Privacy Policy"
            checked={terms}
            onChange={setTerms}
          />

          <Button type="submit" size="lg" className="w-full" disabled={!terms}>
            Create account
          </Button>

          <Notice>
            This is a demo. Accounts are simulated in your browser and no email is sent.
          </Notice>
        </form>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Already have an account?{' '}
          <Link to="/login" className="font-medium text-foreground underline-offset-4 hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </AuthShell>
  )
}
