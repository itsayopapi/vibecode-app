'use client'
import { useState } from 'react'
import { useSignUp } from '@clerk/nextjs'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { cn } from '@/lib/utils'

export default function SignUpPage() {
  const { isLoaded, signUp, setActive } = useSignUp()
  const router = useRouter()

  const [step, setStep] = useState<'details' | 'verify'>('details')
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!isLoaded) return
    setLoading(true)
    setError('')

    try {
      await signUp.create({
        firstName: form.name.split(' ')[0],
        lastName: form.name.split(' ').slice(1).join(' ') || '',
        emailAddress: form.email,
        password: form.password,
      })
      await signUp.prepareEmailAddressVerification({ strategy: 'email_code' })
      setStep('verify')
    } catch (err: any) {
      setError(err.errors?.[0]?.message || 'Something went wrong. Try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!isLoaded) return
    setLoading(true)
    setError('')

    try {
      const result = await signUp.attemptEmailAddressVerification({ code })
      if (result.status === 'complete') {
        await setActive({ session: result.createdSessionId })
        router.push('/onboarding')
      }
    } catch (err: any) {
      setError(err.errors?.[0]?.message || 'Invalid code. Try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleOAuth = async (provider: 'oauth_google' | 'oauth_github') => {
    if (!isLoaded) return
    try {
      await signUp.authenticateWithRedirect({
        strategy: provider,
        redirectUrl: '/sso-callback',
        redirectUrlComplete: '/onboarding',
      })
    } catch (err: any) {
      setError(err.errors?.[0]?.message || 'OAuth failed. Try again.')
    }
  }

  return (
    <div className="min-h-screen bg-bg flex">
      {/* ── LEFT PANEL ── */}
      <div className="hidden lg:flex flex-col justify-between w-[480px] flex-shrink-0 border-r border-white/[0.07] p-10 relative overflow-hidden">
        {/* Orbs */}
        <div className="absolute w-[400px] h-[400px] rounded-full bg-lime/5 blur-[100px] -top-20 -left-20 pointer-events-none" />
        <div className="absolute w-[300px] h-[300px] rounded-full bg-blue-vc/5 blur-[80px] bottom-0 right-0 pointer-events-none" />

        {/* Logo */}
        <div className="relative z-10">
          <Link href="/" className="font-syne font-extrabold text-xl tracking-tight">
            vibe<span className="text-lime">code</span>
          </Link>
        </div>

        {/* Middle content */}
        <div className="relative z-10 space-y-8">
          <div>
            <div className="text-5xl mb-4">🚀</div>
            <h2 className="font-syne font-extrabold text-3xl leading-tight tracking-tight mb-3">
              Your coding journey<br />starts right here.
            </h2>
            <p className="font-mono text-sm text-muted2 leading-relaxed">
              No experience needed. No setup required. Just you, Kodi, and your first project.
            </p>
          </div>

          {/* Testimonial */}
          <div className="bg-white/[0.03] border border-white/[0.07] rounded-2xl p-5">
            <div className="font-mono text-sm text-muted2 leading-relaxed italic mb-4">
              "I tried learning to code three times before VibeCode. Kodi actually explains things like a friend. Built my first app in two weeks."
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-lime/15 border border-lime/20 flex items-center justify-center font-syne font-bold text-lime text-xs">M</div>
              <div>
                <div className="font-syne font-bold text-sm">Mia T.</div>
                <div className="font-mono text-xs text-muted">Career switcher → Junior Dev</div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="flex gap-6">
            {[
              { num: '2.4k', label: 'Builders' },
              { num: '0', label: 'Installs' },
              { num: '5 min', label: 'To first project' },
            ].map(s => (
              <div key={s.label}>
                <div className="font-syne font-extrabold text-xl text-lime">{s.num}</div>
                <div className="font-mono text-xs text-muted">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <div className="relative z-10">
          <p className="font-mono text-xs text-muted">
            Built by Ayo — a developer who knows what it feels like to be lost.
          </p>
        </div>
      </div>

      {/* ── RIGHT PANEL (Form) ── */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">

          {/* Mobile logo */}
          <div className="lg:hidden mb-8">
            <Link href="/" className="font-syne font-extrabold text-xl tracking-tight">
              vibe<span className="text-lime">code</span>
            </Link>
          </div>

          {step === 'details' ? (
            <>
              <div className="mb-8">
                <h1 className="font-syne font-extrabold text-3xl tracking-tight mb-2">
                  Create your account
                </h1>
                <p className="font-mono text-sm text-muted2">
                  Free forever. No credit card needed.
                </p>
              </div>

              {/* OAuth buttons */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                <button
                  onClick={() => handleOAuth('oauth_google')}
                  className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white/[0.04] border border-white/[0.07] rounded-xl font-mono text-sm text-muted2 hover:bg-white/[0.07] hover:text-white transition-all"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
                  Google
                </button>
                <button
                  onClick={() => handleOAuth('oauth_github')}
                  className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white/[0.04] border border-white/[0.07] rounded-xl font-mono text-sm text-muted2 hover:bg-white/[0.07] hover:text-white transition-all"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>
                  GitHub
                </button>
              </div>

              {/* Divider */}
              <div className="flex items-center gap-3 mb-6">
                <div className="flex-1 h-px bg-white/[0.07]" />
                <span className="font-mono text-xs text-muted">or continue with email</span>
                <div className="flex-1 h-px bg-white/[0.07]" />
              </div>

              {/* Form */}
              <form onSubmit={handleSignUp} className="space-y-4">
                <div>
                  <label className="font-mono text-xs text-muted2 mb-1.5 block">Full name</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                    placeholder="Ayo Adeyemi"
                    required
                    className="w-full bg-white/[0.03] border border-white/[0.07] rounded-xl px-4 py-3 font-mono text-sm text-white placeholder:text-muted outline-none focus:border-lime/30 focus:bg-white/[0.05] transition-all"
                  />
                </div>

                <div>
                  <label className="font-mono text-xs text-muted2 mb-1.5 block">Email address</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                    placeholder="you@email.com"
                    required
                    className="w-full bg-white/[0.03] border border-white/[0.07] rounded-xl px-4 py-3 font-mono text-sm text-white placeholder:text-muted outline-none focus:border-lime/30 focus:bg-white/[0.05] transition-all"
                  />
                </div>

                <div>
                  <label className="font-mono text-xs text-muted2 mb-1.5 block">Password</label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={form.password}
                      onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                      placeholder="At least 8 characters"
                      required
                      minLength={8}
                      className="w-full bg-white/[0.03] border border-white/[0.07] rounded-xl px-4 py-3 pr-12 font-mono text-sm text-white placeholder:text-muted outline-none focus:border-lime/30 focus:bg-white/[0.05] transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(s => !s)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 font-mono text-xs text-muted hover:text-muted2 transition-colors"
                    >
                      {showPassword ? 'Hide' : 'Show'}
                    </button>
                  </div>
                </div>

                {error && (
                  <div className="bg-pink-vc/10 border border-pink-vc/20 rounded-xl px-4 py-3 font-mono text-xs text-pink-vc">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-lime text-bg font-syne font-extrabold text-sm py-3 rounded-xl transition-all hover:shadow-[0_0_30px_rgba(198,241,53,0.25)] disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <span className="w-4 h-4 border-2 border-bg border-t-transparent rounded-full animate-spin" />
                      Creating account...
                    </span>
                  ) : 'Create free account →'}
                </button>

                <p className="font-mono text-xs text-muted text-center">
                  By signing up you agree to our{' '}
                  <Link href="/terms" className="text-lime hover:underline">Terms</Link>
                  {' '}and{' '}
                  <Link href="/privacy" className="text-lime hover:underline">Privacy Policy</Link>
                </p>
              </form>
            </>
          ) : (
            /* ── VERIFY EMAIL STEP ── */
            <>
              <div className="mb-8">
                <div className="text-4xl mb-4">📬</div>
                <h1 className="font-syne font-extrabold text-3xl tracking-tight mb-2">
                  Check your inbox
                </h1>
                <p className="font-mono text-sm text-muted2">
                  We sent a 6-digit code to{' '}
                  <span className="text-lime">{form.email}</span>.
                  Enter it below to verify your account.
                </p>
              </div>

              <form onSubmit={handleVerify} className="space-y-4">
                <div>
                  <label className="font-mono text-xs text-muted2 mb-1.5 block">Verification code</label>
                  <input
                    type="text"
                    value={code}
                    onChange={e => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    placeholder="123456"
                    maxLength={6}
                    required
                    className="w-full bg-white/[0.03] border border-white/[0.07] rounded-xl px-4 py-3 font-mono text-2xl text-white text-center tracking-[0.5em] placeholder:text-muted outline-none focus:border-lime/30 transition-all"
                  />
                </div>

                {error && (
                  <div className="bg-pink-vc/10 border border-pink-vc/20 rounded-xl px-4 py-3 font-mono text-xs text-pink-vc">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading || code.length < 6}
                  className="w-full bg-lime text-bg font-syne font-extrabold text-sm py-3 rounded-xl transition-all hover:shadow-[0_0_30px_rgba(198,241,53,0.25)] disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <span className="w-4 h-4 border-2 border-bg border-t-transparent rounded-full animate-spin" />
                      Verifying...
                    </span>
                  ) : 'Verify & continue →'}
                </button>

                <button
                  type="button"
                  onClick={() => setStep('details')}
                  className="w-full font-mono text-xs text-muted hover:text-muted2 transition-colors"
                >
                  ← Go back
                </button>
              </form>
            </>
          )}

          {/* Sign in link */}
          <p className="font-mono text-sm text-muted text-center mt-8">
            Already have an account?{' '}
            <Link href="/auth/login" className="text-lime hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
