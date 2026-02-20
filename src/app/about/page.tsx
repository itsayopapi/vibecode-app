import Navbar from '@/components/layout/Navbar'
import Link from 'next/link'

const VALUES = [
  { emoji: '👶', title: 'Beginners first', desc: 'Every decision we make starts with one question: is this good for someone who has never coded before?' },
  { emoji: '💡', title: 'Explain, don\'t just solve', desc: 'Kodi never just hands you the answer. Understanding is the point, not just working code.' },
  { emoji: '🚪', title: 'No gatekeeping', desc: 'Coding is for everyone. Not just CS graduates, not just people who grew up around computers.' },
  { emoji: '🏗️', title: 'Real skills', desc: 'We build real projects that do real things. No toy examples that never go anywhere.' },
  { emoji: '🌍', title: 'Accessible to everyone', desc: 'Free tier is genuinely useful. The best tools should not be locked behind a paywall.' },
  { emoji: '🔨', title: 'Build in public', desc: 'We share our progress, our failures, and our learnings openly. We eat our own dog food.' },
]

const ROADMAP = [
  { quarter: 'Q4 2025', title: 'Beta launch', done: true, items: ['Browser IDE', 'Kodi AI', 'JS + Python support'] },
  { quarter: 'Q1 2026', title: 'Community', done: true, items: ['Community channels', 'Live sessions', 'Project showcase'] },
  { quarter: 'Q2 2026', title: 'Collaboration', done: false, items: ['Real-time multiplayer editing', 'Shared projects', 'Classroom mode'] },
  { quarter: 'Q3 2026', title: 'Team plan', done: false, items: ['Bootcamp support', 'Progress dashboards', 'Custom paths'] },
  { quarter: '2027', title: 'Jobs board', done: false, items: ['Hiring from the community', 'Portfolio builder', 'Skill verification'] },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-bg">
      <Navbar />

      <main className="pt-28 pb-24 px-6">
        <div className="max-w-5xl mx-auto">

          {/* Hero */}
          <div className="grid lg:grid-cols-[1fr_300px] gap-12 mb-20">
            <div>
              <div className="font-mono text-xs text-lime uppercase tracking-widest mb-3">Our story</div>
              <h1 className="font-syne font-extrabold text-[clamp(2.5rem,5vw,4.5rem)] tracking-tight leading-[1.05] mb-6">
                Built by someone<br />who almost quit.
              </h1>

              <div className="space-y-5 font-mono text-sm text-muted2 leading-[1.8]">
                <p>
                  I remember the exact moment I almost gave up on coding. It was 11pm. I had three browser tabs open, a YouTube tutorial on pause, and absolutely no idea what I was doing. I closed my laptop and thought — <span className="text-white italic">"coding just isn't for me."</span>
                </p>
                <p>
                  That wasn't the last time I tried. But every time I started, I hit the same wall: the tools assumed too much. The tutorials moved too fast. The communities were full of people who forgot what it felt like to know nothing.
                </p>
                <blockquote className="border-l-2 border-lime pl-5 text-white italic text-base my-6">
                  "Wouldn't it just be easier to have a platform that does all of this for me?"
                </blockquote>
                <p>
                  Eventually I figured it out — became a developer — but I never forgot that feeling. That's why I built VibeCode. Not for the people who find coding easy. For the people who don't. For the people who've tried and stopped. For the people who want to build things but don't know where to start.
                </p>
                <p className="text-white font-semibold">
                  VibeCode is the platform I wish existed when I started. I built it for you.
                </p>
              </div>

              <div className="flex items-center gap-4 mt-8">
                <div className="w-12 h-12 rounded-full bg-lime/15 border border-lime/25 flex items-center justify-center font-syne font-extrabold text-lime text-lg">A</div>
                <div>
                  <div className="font-syne font-bold">Ayo</div>
                  <div className="font-mono text-xs text-muted">Founder, VibeCode</div>
                </div>
              </div>
            </div>

            {/* Sticky founder card */}
            <div className="lg:sticky lg:top-24 h-fit">
              <div className="bg-card border border-white/[0.07] rounded-2xl p-6 text-center">
                <div className="w-20 h-20 rounded-full bg-lime/15 border-2 border-lime/25 flex items-center justify-center font-syne font-extrabold text-lime text-3xl mx-auto mb-4">A</div>
                <div className="font-syne font-extrabold text-lg mb-0.5">Ayo</div>
                <div className="font-mono text-xs text-muted mb-4">Founder & Builder</div>
                <div className="space-y-2 text-left mb-5">
                  {[
                    'Developer turned founder',
                    'Building in public',
                    'Lagos → London',
                    'Obsessed with beginners',
                  ].map(t => (
                    <div key={t} className="flex items-center gap-2 font-mono text-xs text-muted2">
                      <span className="text-lime">→</span> {t}
                    </div>
                  ))}
                </div>
                <div className="flex gap-2">
                  <a href="https://twitter.com" target="_blank" rel="noopener" className="flex-1 border border-white/[0.07] text-muted font-mono text-xs py-2 rounded-xl hover:border-white/20 hover:text-white transition-all">Twitter</a>
                  <a href="https://linkedin.com" target="_blank" rel="noopener" className="flex-1 border border-white/[0.07] text-muted font-mono text-xs py-2 rounded-xl hover:border-white/20 hover:text-white transition-all">LinkedIn</a>
                </div>
              </div>
            </div>
          </div>

          {/* Values */}
          <div className="mb-20">
            <h2 className="font-syne font-extrabold text-3xl tracking-tight mb-8">What we believe</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {VALUES.map(v => (
                <div key={v.title} className="bg-card border border-white/[0.07] rounded-2xl p-5 hover:border-lime/20 transition-all">
                  <div className="text-2xl mb-3">{v.emoji}</div>
                  <div className="font-syne font-bold text-sm mb-2">{v.title}</div>
                  <div className="font-mono text-xs text-muted2 leading-relaxed">{v.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Roadmap */}
          <div className="mb-20">
            <h2 className="font-syne font-extrabold text-3xl tracking-tight mb-8">Where we're going</h2>
            <div className="relative">
              <div className="absolute left-4 top-0 bottom-0 w-px bg-white/[0.07]" />
              <div className="space-y-6">
                {ROADMAP.map(r => (
                  <div key={r.quarter} className="relative pl-12">
                    <div className={`absolute left-[13px] top-1.5 w-2.5 h-2.5 rounded-full border-2 ${r.done ? 'bg-lime border-lime' : 'bg-bg border-white/30'}`} />
                    <div className={`font-mono text-xs uppercase tracking-widest mb-1 ${r.done ? 'text-lime' : 'text-muted'}`}>{r.quarter}</div>
                    <div className="font-syne font-bold text-base mb-2">{r.title}</div>
                    <div className="flex flex-wrap gap-2">
                      {r.items.map(item => (
                        <span key={item} className={`font-mono text-xs px-2.5 py-1 rounded-full border ${r.done ? 'bg-lime/8 border-lime/20 text-lime' : 'bg-white/[0.03] border-white/[0.07] text-muted2'}`}>
                          {r.done ? '✓ ' : ''}{item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <h3 className="font-syne font-extrabold text-3xl tracking-tight mb-3">Come build with us.</h3>
            <p className="font-mono text-muted2 text-sm mb-6 max-w-md mx-auto">We're just getting started. The best parts of VibeCode haven't been built yet. You can be there from the beginning.</p>
            <Link href="/auth/signup" className="bg-lime text-bg font-syne font-extrabold px-10 py-3.5 rounded-full hover:shadow-[0_0_40px_rgba(198,241,53,0.3)] transition-all inline-block">
              Join the beta →
            </Link>
          </div>

        </div>
      </main>
    </div>
  )
}
