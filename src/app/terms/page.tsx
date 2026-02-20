import Navbar from '@/components/layout/Navbar'

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-bg">
      <Navbar />
      <main className="pt-28 pb-24 px-6 max-w-3xl mx-auto">
        <div className="font-mono text-xs text-lime uppercase tracking-widest mb-3">Legal</div>
        <h1 className="font-syne font-extrabold text-4xl tracking-tight mb-2">Terms of Service</h1>
        <p className="font-mono text-xs text-muted mb-12">Last updated: February 2026</p>
        <div className="space-y-8 font-mono text-sm text-muted2 leading-[1.8]">
          {[
            { title: 'Using VibeCode', body: 'VibeCode is a platform for learning to code and building projects. By using it you agree not to use it to build harmful software, attempt to reverse engineer our systems, or misuse Kodi AI in ways that violate Anthropic\'s usage policies.' },
            { title: 'Your content', body: 'You own the code you write. We do not claim any rights to your projects. You can export, delete, or take your work anywhere at any time.' },
            { title: 'Free vs paid plans', body: 'The free plan is free forever. Paid plans are billed monthly or annually. You can cancel anytime. No refunds are offered for partial billing periods, but we\'re always happy to discuss edge cases.' },
            { title: 'AI usage', body: 'Kodi is powered by Claude (Anthropic). Do not share sensitive personal information with Kodi. AI-generated code should be reviewed before use in production applications.' },
            { title: 'Account termination', body: 'We reserve the right to suspend accounts that violate these terms. You can delete your account at any time from your settings page.' },
            { title: 'Limitation of liability', body: 'VibeCode is provided as-is. We\'re not liable for any losses resulting from use of the platform, including lost code or project data. Back up your important work.' },
            { title: 'Contact', body: 'Questions? Email legal@vibecode.dev — we\'re a small team and we actually read our emails.' },
          ].map(s => (
            <div key={s.title}>
              <h2 className="font-syne font-bold text-lg text-white mb-2">{s.title}</h2>
              <p>{s.body}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
