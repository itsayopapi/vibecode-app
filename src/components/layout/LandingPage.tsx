'use client'
import { useState } from 'react'
import Link from 'next/link'

// ─────────────────────────────────────────────────────────────────────────────
// VibeCode Landing Page
// Positioning: community-first coding platform for beginners and career-switchers
// Competitors we beat: Replit (no community), Codecademy (no real projects),
//   freeCodeCamp (no IDE, no AI), Discord (no learning)
// ─────────────────────────────────────────────────────────────────────────────

const PILLARS = [
  {
    icon: '👥',
    title: 'A community that actually helps',
    desc: "You're not coding alone. 2,400+ builders celebrate wins, answer questions, and share projects every day. The community IS the product.",
  },
  {
    icon: '🗺️',
    title: 'Structured paths, real projects',
    desc: 'Every lesson ends with something you built. Not a quiz — an actual project you can share, deploy, and put in a portfolio.',
  },
  {
    icon: '💻',
    title: 'A browser IDE that just works',
    desc: "Open a tab, start coding. No installs, no config, no 2-hour setup tutorial. Your environment is ready in seconds.",
  },
  {
    icon: '🤖',
    title: 'Kodi — your AI tutor, not a crutch',
    desc: "Kodi gives you hints before answers. It explains WHY something broke, not just the fix. You actually learn, not just copy.",
  },
  {
    icon: '🚀',
    title: 'Deploy real things',
    desc: 'One click and your project has a real URL. Show your mum. Put it on your CV. That feeling of "I built this" never gets old.',
  },
  {
    icon: '🏆',
    title: 'Progress that means something',
    desc: 'XP, streaks, and a leaderboard that makes consistent practice feel like a game. Friendly competition, not gatekeeping.',
  },
]

const HOW_IT_WORKS = [
  { n:'01', title:'Join and pick a path', desc:'Sign up free, tell us your experience level, and choose your first learning path. Takes 60 seconds.' },
  { n:'02', title:'Learn by building', desc:'Each lesson is short, focused, and ends with a real project challenge — not a multiple choice quiz.' },
  { n:'03', title:'Share your wins', desc:'Finished a lesson? Post it to the community. Someone will celebrate with you. Someone will get inspired.' },
  { n:'04', title:'Deploy and keep going', desc:"One click and your project is live. Then onto the next lesson. That's the loop that builds real skills." },
]

const TESTIMONIALS = [
  { q:"I tried learning to code three times before VibeCode. The community made me feel like I wasn't the only one who struggled. I finished my first path in 4 weeks.", name:'Mia T.', role:'Career switcher → Junior Dev', init:'M', col:'lime' },
  { q:"Built my portfolio site in 2 weeks. What got me was that every lesson felt like it mattered — you could see what you built and show people.", name:'Kofi A.', role:'Student, Age 19', init:'K', col:'blue' },
  { q:"I posted a question in #help-me at 11pm and had three answers within 10 minutes. That's the difference. Other platforms feel empty.", name:'Sara J.', role:'Complete beginner', init:'S', col:'pink' },
]

const FEED_PREVIEW = [
  { type:'win',       user:'Nadia R.', init:'N', col:'pink', time:'4m ago',  text:'Weather app is LIVE! First time using a real API 🌤️'    },
  { type:'question',  user:'Liam T.',  init:'L', col:'blue', time:'12m ago', text:"What's the difference between let and const in practice?" },
  { type:'build',     user:'James O.', init:'J', col:'lime', time:'19m ago', text:'Finished lesson 6 — to-do app done! 🎉'                  },
  { type:'milestone', user:'Amara K.', init:'A', col:'blue', time:'28m ago', text:'500 XP and a 7-day streak 🔥'                            },
]

const AV: Record<string,string> = {
  lime: 'bg-lime/15 border-lime/25 text-lime',
  blue: 'bg-blue-vc/15 border-blue-vc/25 text-blue-vc',
  pink: 'bg-pink-vc/15 border-pink-vc/25 text-pink-vc',
}
const TAG: Record<string,{icon:string;style:string}> = {
  win:       { icon:'🏆', style:'text-lime    bg-lime/10    border-lime/20'      },
  question:  { icon:'❓', style:'text-blue-vc bg-blue-vc/10 border-blue-vc/20'  },
  build:     { icon:'🚀', style:'text-pink-vc bg-pink-vc/10 border-pink-vc/20'  },
  milestone: { icon:'⭐', style:'text-lime    bg-lime/10    border-lime/20'      },
}

export default function LandingPage() {
  const [email,      setEmail]      = useState('')
  const [submitted,  setSubmitted]  = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error,      setError]      = useState('')

  const handleWaitlist = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    setError('')
    try {
      const res  = await fetch('/api/waitlist', { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({ email }) })
      const data = await res.json()
      if (res.ok) setSubmitted(true)
      else setError(data.error || 'Something went wrong')
    } catch { setError('Something went wrong. Try again.') }
    finally  { setSubmitting(false) }
  }

  return (
    <div className="min-h-screen bg-bg overflow-x-hidden">

      {/* Background orbs */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute w-[700px] h-[700px] rounded-full bg-lime/[0.04] blur-[120px] -top-40 -left-40" />
        <div className="absolute w-[500px] h-[500px] rounded-full bg-blue-vc/[0.05] blur-[100px] -bottom-20 -right-20" />
      </div>

      {/* ── NAV ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 h-14 flex items-center justify-between px-6 border-b border-white/[0.07] bg-bg/80 backdrop-blur-xl">
        <div className="font-syne font-extrabold text-lg tracking-tight">vibe<span className="text-lime">code</span></div>
        <div className="hidden md:flex items-center gap-1">
          {[['Features','#features'],['How it works','#how'],['Community','#community'],['Pricing','/pricing']].map(([label,href]) => (
            <a key={label} href={href} className="font-mono text-sm text-muted px-3 py-1.5 rounded-lg hover:text-white hover:bg-white/[0.04] transition-all">{label}</a>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <Link href="/auth/login" className="font-mono text-sm text-muted hover:text-white transition-colors hidden md:block">Log in</Link>
          <Link href="/auth/signup" className="bg-lime text-bg font-syne font-bold text-sm px-4 py-2 rounded-full hover:shadow-[0_0_20px_rgba(198,241,53,0.25)] transition-all">
            Start free →
          </Link>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-20 pb-16">
        <div className="relative z-10 max-w-4xl mx-auto space-y-7">
          <div className="inline-flex items-center gap-2 border border-lime/25 bg-lime/[0.05] text-lime text-xs font-mono px-4 py-1.5 rounded-full uppercase tracking-widest">
            <span className="w-1.5 h-1.5 rounded-full bg-lime animate-pulse" />
            2,400+ builders · now in beta
          </div>

          <h1 className="font-syne font-extrabold text-[clamp(3rem,9vw,7.5rem)] leading-[0.93] tracking-[-0.045em]">
            Learn to code.<br />Build things.<br /><span className="text-lime">Together.</span>
          </h1>

          <p className="font-mono text-[clamp(0.9rem,2vw,1.1rem)] text-muted2 max-w-[46ch] mx-auto leading-[1.7]">
            VibeCode is the platform for people who want to learn by doing — with a community cheering them on, a curriculum that builds real projects, and a browser IDE that just works.
          </p>

          <div className="flex gap-3 flex-wrap justify-center">
            <Link href="/auth/signup" className="bg-lime text-bg font-syne font-extrabold text-base px-8 py-3.5 rounded-full hover:shadow-[0_0_40px_rgba(198,241,53,0.3)] transition-all">
              Start building free →
            </Link>
            <a href="#how" className="border border-white/[0.1] text-white font-syne font-semibold text-base px-8 py-3.5 rounded-full hover:border-white/25 hover:bg-white/[0.04] transition-all">
              See how it works
            </a>
          </div>

          {/* Stats */}
          <div className="flex gap-8 flex-wrap justify-center pt-2">
            {[
              { n:'2.4k',   l:'Community members' },
              { n:'0',      l:'Installs required'  },
              { n:'4',      l:'Learning paths'     },
              { n:'100%',   l:'Free to start'      },
            ].map(s => (
              <div key={s.l} className="text-center">
                <div className="font-syne font-extrabold text-2xl text-lime tracking-tight">{s.n}</div>
                <div className="font-mono text-xs text-muted mt-0.5">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── COMMUNITY FEED PREVIEW ── */}
      <section id="community" className="px-6 pb-20 relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <div className="font-mono text-xs text-lime uppercase tracking-widest mb-3">The community</div>
            <h2 className="font-syne font-extrabold text-[clamp(2rem,4vw,3.5rem)] tracking-tight leading-tight mb-3">
              You'll never feel alone<br />learning here.
            </h2>
            <p className="font-mono text-sm text-muted2 max-w-lg mx-auto leading-relaxed">
              The community feed is the heartbeat of VibeCode. Wins, questions, projects — shared openly, celebrated together.
            </p>
          </div>

          <div className="grid lg:grid-cols-[1fr_300px] gap-6 items-start">
            {/* Live feed preview */}
            <div className="bg-card border border-white/[0.07] rounded-2xl overflow-hidden">
              <div className="px-5 py-3 border-b border-white/[0.07] flex items-center justify-between">
                <div className="font-syne font-bold text-sm">Live community feed</div>
                <div className="flex items-center gap-1.5 font-mono text-xs text-lime">
                  <span className="w-1.5 h-1.5 rounded-full bg-lime animate-pulse" />Live
                </div>
              </div>
              {FEED_PREVIEW.map(item => {
                const tag = TAG[item.type]
                return (
                  <div key={item.user+item.time} className="flex items-start gap-3 px-5 py-4 border-b border-white/[0.05] last:border-0 hover:bg-white/[0.02] transition-all">
                    <div className={`w-8 h-8 rounded-full border flex items-center justify-center font-bold text-xs flex-shrink-0 ${AV[item.col]}`}>{item.init}</div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-syne font-bold text-sm">{item.user}</span>
                        <span className={`font-mono text-xs px-2 py-0.5 rounded-full border ${tag.style}`}>{tag.icon} {item.type}</span>
                        <span className="font-mono text-xs text-muted ml-auto">{item.time}</span>
                      </div>
                      <p className="font-mono text-sm text-muted2">{item.text}</p>
                    </div>
                  </div>
                )
              })}
              <div className="px-5 py-3 border-t border-white/[0.07] text-center">
                <Link href="/auth/signup" className="font-mono text-xs text-lime hover:underline">Join the community to see more →</Link>
              </div>
            </div>

            {/* Online now */}
            <div className="space-y-4">
              <div className="bg-card border border-white/[0.07] rounded-2xl overflow-hidden">
                <div className="px-4 py-3 border-b border-white/[0.07] flex items-center justify-between">
                  <div className="font-syne font-bold text-sm">Online right now</div>
                  <div className="flex items-center gap-1.5 font-mono text-xs text-lime">
                    <span className="w-1.5 h-1.5 rounded-full bg-lime animate-pulse" />5
                  </div>
                </div>
                <div className="p-3 space-y-2">
                  {[
                    { name:'Kofi A.',  init:'K', col:'lime', doing:'On lesson 7'     },
                    { name:'Sara J.',  init:'S', col:'blue', doing:'Building project' },
                    { name:'Priya M.', init:'P', col:'pink', doing:'Just joined! 👋' },
                  ].map(u => (
                    <div key={u.name} className="flex items-center gap-3 px-2 py-1.5 rounded-xl hover:bg-white/[0.03]">
                      <div className="relative">
                        <div className={`w-7 h-7 rounded-full border flex items-center justify-center font-bold text-xs ${AV[u.col]}`}>{u.init}</div>
                        <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-lime border-2 border-bg" />
                      </div>
                      <div className="min-w-0">
                        <div className="font-syne font-semibold text-xs">{u.name}</div>
                        <div className="font-mono text-xs text-muted">{u.doing}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-card border border-white/[0.07] rounded-2xl p-5">
                <div className="font-mono text-xs text-muted uppercase tracking-widest mb-3">Community channels</div>
                {['#general · 840 members','#help-me · 620 members','#wins · 700 members','#projects · 510 members'].map(ch => (
                  <div key={ch} className="font-mono text-xs text-muted2 py-1.5 border-b border-white/[0.05] last:border-0">{ch}</div>
                ))}
                <Link href="/auth/signup" className="block mt-3 font-mono text-xs text-lime hover:underline">Join all channels free →</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="how" className="px-6 py-20 relative z-10 bg-gradient-to-b from-transparent via-white/[0.01] to-transparent">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="font-mono text-xs text-lime uppercase tracking-widest mb-3">How it works</div>
            <h2 className="font-syne font-extrabold text-[clamp(2rem,4vw,3.5rem)] tracking-tight leading-tight">
              Learn. Build. Share.<br />Repeat.
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOW_IT_WORKS.map(step => (
              <div key={step.n} className="relative">
                <div className="font-syne font-extrabold text-5xl text-lime/10 mb-3">{step.n}</div>
                <div className="font-syne font-extrabold text-base mb-2">{step.title}</div>
                <div className="font-mono text-xs text-muted2 leading-relaxed">{step.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PILLARS ── */}
      <section id="features" className="px-6 py-20 relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="font-mono text-xs text-lime uppercase tracking-widest mb-3">Why VibeCode</div>
            <h2 className="font-syne font-extrabold text-[clamp(2rem,4vw,3.5rem)] tracking-tight leading-tight">
              Built different.<br />On purpose.
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/[0.07] border border-white/[0.07] rounded-2xl overflow-hidden">
            {PILLARS.map(p => (
              <div key={p.title} className="bg-card p-6 hover:bg-[#141420] transition-colors">
                <div className="text-3xl mb-3">{p.icon}</div>
                <div className="font-syne font-bold text-base mb-2">{p.title}</div>
                <div className="font-mono text-sm text-muted2 leading-relaxed">{p.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="px-6 py-20 relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="font-mono text-xs text-lime uppercase tracking-widest mb-3">Real people</div>
            <h2 className="font-syne font-extrabold text-[clamp(2rem,4vw,3.5rem)] tracking-tight">Real progress.</h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            {TESTIMONIALS.map(t => (
              <div key={t.name} className="bg-card border border-white/[0.07] rounded-2xl p-5 hover:border-lime/20 hover:-translate-y-1 transition-all">
                <div className="text-lime text-xs mb-3">★★★★★</div>
                <p className="font-mono text-sm leading-relaxed text-muted2 mb-5 italic">"{t.q}"</p>
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full border flex items-center justify-center font-bold text-xs ${AV[t.col]}`}>{t.init}</div>
                  <div>
                    <div className="font-syne font-bold text-sm">{t.name}</div>
                    <div className="font-mono text-xs text-muted">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="px-6 py-24 text-center relative z-10">
        <div className="max-w-xl mx-auto">
          <h2 className="font-syne font-extrabold text-[clamp(2.5rem,6vw,5rem)] tracking-[-0.04em] leading-[1] mb-4">
            Ready to start<br /><span className="text-lime">building?</span>
          </h2>
          <p className="font-mono text-muted2 mb-8 leading-relaxed">
            Join the beta. Free forever. First 500 Pro signups keep it free for life.
          </p>
          {submitted ? (
            <div className="bg-lime/10 border border-lime/25 rounded-2xl p-6 font-mono text-lime">
              🎉 You're on the list! Check your inbox for a welcome from Ayo.
            </div>
          ) : (
            <form onSubmit={handleWaitlist} className="flex gap-2 max-w-sm mx-auto flex-wrap justify-center">
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="your@email.com" required
                className="flex-1 min-w-[200px] bg-card border border-white/[0.07] rounded-full px-5 py-3 font-mono text-sm text-white placeholder:text-muted outline-none focus:border-lime/30 transition-all" />
              <button type="submit" disabled={submitting}
                className="bg-lime text-bg font-syne font-extrabold text-sm px-6 py-3 rounded-full hover:shadow-[0_0_30px_rgba(198,241,53,0.3)] disabled:opacity-50 transition-all whitespace-nowrap">
                {submitting ? 'Joining...' : 'Join waitlist'}
              </button>
              {error && <p className="w-full font-mono text-xs text-pink-vc text-center">{error}</p>}
            </form>
          )}
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t border-white/[0.07] px-6 py-10 relative z-10">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-2 md:col-span-1">
            <div className="font-syne font-extrabold text-lg mb-3">vibe<span className="text-lime">code</span></div>
            <p className="font-mono text-xs text-muted leading-relaxed">For people brave enough to start. Community first. Always.</p>
          </div>
          {[
            { title:'Product', links:[['Features','#features'],['Pricing','/pricing'],['Roadmap','/about']] },
            { title:'Company', links:[['About','/about'],['Community','/community'],['Blog','#']] },
            { title:'Legal',   links:[['Privacy','/privacy'],['Terms','/terms']] },
          ].map(col => (
            <div key={col.title}>
              <div className="font-mono text-xs text-muted uppercase tracking-widest mb-3">{col.title}</div>
              <div className="space-y-2">
                {col.links.map(([label,href]) => (
                  <Link key={label} href={href} className="block font-mono text-sm text-muted2 hover:text-white transition-colors">{label}</Link>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="border-t border-white/[0.07] pt-6 flex flex-wrap justify-between gap-4 font-mono text-xs text-muted">
          <span>© 2026 VibeCode — Made for people brave enough to start.</span>
          <span>Built by Ayo, with love ❤️</span>
        </div>
      </footer>
    </div>
  )
}
