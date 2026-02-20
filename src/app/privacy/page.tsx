import Navbar from '@/components/layout/Navbar'

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-bg">
      <Navbar />
      <main className="pt-28 pb-24 px-6 max-w-3xl mx-auto">
        <div className="font-mono text-xs text-lime uppercase tracking-widest mb-3">Legal</div>
        <h1 className="font-syne font-extrabold text-4xl tracking-tight mb-2">Privacy Policy</h1>
        <p className="font-mono text-xs text-muted mb-12">Last updated: February 2026</p>
        <div className="prose prose-invert max-w-none space-y-8 font-mono text-sm text-muted2 leading-[1.8]">
          {[
            { title: 'What we collect', body: 'We collect the email address and name you provide when signing up. When you use the editor, we store the code you write to enable saving and syncing your projects. We do not sell your data to anyone.' },
            { title: 'How we use it', body: 'Your email is used to send account-related emails and (with your permission) product updates. Your code is stored so you can access it across sessions. Kodi AI conversations are sent to Anthropic\'s API to generate responses — please do not share sensitive personal data in Kodi.' },
            { title: 'Third-party services', body: 'We use Clerk for authentication, Supabase for database storage, Anthropic for AI features, and Resend for email delivery. Each of these services has their own privacy policies.' },
            { title: 'Data deletion', body: 'You can delete your account at any time from Settings → Danger zone. This permanently removes all your data, projects, and personal information from our systems within 30 days.' },
            { title: 'Cookies', body: 'We use minimal, necessary cookies for authentication. We do not use tracking or advertising cookies.' },
            { title: 'Contact', body: 'Questions about privacy? Email us at privacy@vibecode.dev and we\'ll respond within 48 hours.' },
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
