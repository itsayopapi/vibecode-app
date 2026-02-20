'use client'
import { useState } from 'react'
import { useSignIn } from '@clerk/nextjs'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function LoginPage() {
  const { isLoaded, signIn, setActive } = useSignIn()
  const router = useRouter()

  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [resetSent, setResetSent] = useState(false)
  const [showReset, setShowReset] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!isLoaded) return
    setLoading(true)
    setError('')

    try {
      const result = await signIn.create({
        identifier: form.email,
        password: form.password,
      })

      if (result.status === 'complete') {
        await setActive({ session: result.createdSessionId })
        router.push('/dashboard')
      }
    } catch (err: any) {
      setError(err.errors?.[0]?.message || 'Invalid email or password.')
    } finally {
      setLoading(false)
    }
  }

  const handleOAuth = async (provider: 'oauth_google' | 'oauth_github') => {
    if (!isLoaded) return
    try {
      await signIn.authenticateWithRedirect({
        strategy: provider,
        redirectUrl: '/sso-callback',
        redirectUrlComplete: '/dashboard',
      })
    } catch (err: any) {
      setError(err.errors?.[0]?.message || 'OAuth failed. Try again.')
    }
  }

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!isLoaded) return
    setLoading(true)
    try {
      await signIn.create({
        strategy: 'reset_password_email_code',
        identifier: form.email,
      })
      setResetSent(true)
    } catch (err: any) {
      setError(err.errors?.[0]?.message || 'Could not send reset email.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-bg flex">
      {/* ── LEFT PANEL ── */}
      <div className="hidden lg:flex flex-col justify-between w-[480px] flex-shrink-0 border-r border-white/[0.07] p-10 relative overflow-hidden">
        <div className="absolute w-[400px] h-[400px] rounded-full bg-lime/5 blur-[100px] -top-20 -left-20 pointer-events-none" />
        <div className="absolute w-[300px] h-[300px] rounded-full bg-pink-vc/5 blur-[80px] bottom-0 right-0 pointer-events-none" />

        <div className="relative z-10">
          <Link href="/" className="font-syne font-extrabold text-xl tracking-tight">
            vibe<span className="text-lime">code</span>
          </Link>
        </div>

        <div className="relative z-10 space-y-8">
          <div>
            <div className="text-5xl mb-4">👋</div>
            <h2 className="font-syne font-extrabold text-3xl leading-tight tracking-tight mb-3">
              Welcome back.<br />Pick up where<br />you left off.
            </h2>
            <p className="font-mono text-sm text-muted2 leading-relaxed">
              Kodi's been waiting. Your projects are right where you left them.
            </p>
          </div>

          {/* Recent activity mockup */}
          <div className="space-y-3">
            {[
              { icon: '🏆', text: 'You earned 150 XP last session', time: '2 days ago' },
              { icon: '🚀', text: 'my-todo-app was deployed', time: '3 days ago' },
              { icon: '💬', text: 'Kodi helped you fix a loop bug', time: '3 days ago' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 bg-white/[0.03] border border-white/[0.07] rounded-xl px-4 py-3">
                <span className="text-lg">{item.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className="font-mono text-xs text-muted2 truncate">{item.text}</div>
                </div>
                <div className="font-mono text-xs text-muted flex-shrink-0">{item.time}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10">
          <p className="font-mono text-xs text-muted">
            No question too basic. No one left behind.
          </p>
        </div>
      </div>

      {/* ── RIGHT PANEL ── */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">

          <div className="lg:hidden mb-8">
            <Link href="/" className="font-syne font-extrabold text-xl tracking-tight">
              vibe<span className="text-lime">code</span>
            </Link>
          </div>

          {!showReset ? (
            <>
              <div className="mb-8">
                <h1 className="font-syne font-extrabold text-3xl tracking-tight mb-2">
                  Sign in
                </h1>
                <p className="font-mono text-sm text-muted2">
                  Good to have you back.
                </p>
              </div>

              {/* OAuth */}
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

              <div className="flex items-center gap-3 mb-6">
                <div className="flex-1 h-px bg-white/[0.07]" />
                <span className="font-mono text-xs text-muted">or sign in with email</span>
                <div className="flex-1 h-px bg-white/[0.07]" />
              </div>

              <form onSubmit={handleLogin} className="space-y-4">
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
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="font-mono text-xs text-muted2">Password</label>
                    <button
                      type="button"
                      onClick={() => setShowReset(true)}
                      className="font-mono text-xs text-lime hover:underline"
                    >
                      Forgot password?
                    </button>
                  </div>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={form.password}
                      onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                      placeholder="Your password"
                      required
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
                      Signing in...
                    </span>
                  ) : 'Sign in →'}
                </button>
              </form>
            </>
          ) : (
            /* ── PASSWORD RESET ── */
            <>
              <div className="mb-8">
                <div className="text-4xl mb-4">🔑</div>
                <h1 className="font-syne font-extrabold text-3xl tracking-tight mb-2">
                  Reset your password
                </h1>
                <p className="font-mono text-sm text-muted2">
                  {resetSent
                    ? `We sent a reset link to ${form.email}. Check your inbox!`
                    : "Enter your email and we'll send you a reset link."}
                </p>
              </div>

              {!resetSent && (
                <form onSubmit={handleReset} className="space-y-4">
                  <div>
                    <label className="font-mono text-xs text-muted2 mb-1.5 block">Email address</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                      placeholder="you@email.com"
                      required
                      className="w-full bg-white/[0.03] border border-white/[0.07] rounded-xl px-4 py-3 font-mono text-sm text-white placeholder:text-muted outline-none focus:border-lime/30 transition-all"
                    />
                  </div>

                  {error && (
                    <div className="bg-pink-vc/10 border border-pink-vc/20 rounded-xl px-4 py-3 font-mono text-xs text-pink-vc">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-lime text-bg font-syne font-extrabold text-sm py-3 rounded-xl transition-all hover:shadow-[0_0_30px_rgba(198,241,53,0.25)] disabled:opacity-40"
                  >
                    {loading ? 'Sending...' : 'Send reset link →'}
                  </button>
                </form>
              )}

              <button
                type="button"
                onClick={() => { setShowReset(false); setResetSent(false); setError('') }}
                className="w-full font-mono text-xs text-muted hover:text-muted2 transition-colors mt-4"
              >
                ← Back to sign in
              </button>
            </>
          )}

          <p className="font-mono text-sm text-muted text-center mt-8">
            Don't have an account?{' '}
            <Link href="/auth/signup" className="text-lime hover:underline">
              Sign up free
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
