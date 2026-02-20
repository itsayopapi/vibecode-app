import Navbar from '@/components/layout/Navbar'
import Link from 'next/link'

const CHANNELS = [
  { icon: '💬', name: '#general', members: 840, desc: 'Introduce yourself, say hi, chat freely' },
  { icon: '🆘', name: '#help-me', members: 620, desc: 'Stuck? Post your problem and get unstuck fast' },
  { icon: '🎉', name: '#wins', members: 700, desc: 'Share every win, no matter how small' },
  { icon: '🛠️', name: '#projects', members: 510, desc: 'Show what you\'re building — feedback welcome' },
  { icon: '💼', name: '#career-talk', members: 390, desc: 'Jobs, portfolios, breaking in, levelling up' },
  { icon: '🧠', name: '#deep-dives', members: 280, desc: 'Go deep on concepts, patterns, architecture' },
]

const PROJECTS = [
  { name: 'WeatherNow', desc: 'A real-time weather app using the OpenWeather API', lang: 'JavaScript', author: 'Kofi A.', emoji: '🌤️' },
  { name: 'Daily Habit Tracker', desc: 'Track your habits with streaks and visualisations', lang: 'React', author: 'Mia T.', emoji: '✅' },
  { name: 'Snake Game', desc: 'Classic Snake built in pure HTML Canvas', lang: 'HTML/CSS/JS', author: 'James O.', emoji: '🐍' },
]

const EVENTS = [
  { title: 'Beginner Build Night', date: 'Tues, Feb 25', time: '7pm GMT', type: 'Live', desc: 'Build a to-do app from scratch together' },
  { title: 'Ask Ayo Anything', date: 'Thurs, Feb 27', time: '6pm GMT', type: 'Live', desc: 'Founder Q&A — product, learning, career' },
  { title: 'Code Review Party', date: 'Sat, Mar 1', time: '2pm GMT', type: 'Live', desc: 'Submit your code, get kind feedback live' },
  { title: 'Intro to APIs', date: 'Recorded', time: 'Watch anytime', type: 'Recorded', desc: 'Deep dive: what is an API and how do you use one?' },
]

export default function CommunityPage() {
  return (
    <div className="min-h-screen bg-bg">
      <Navbar />

      <main className="pt-28 pb-24 px-6">
        <div className="max-w-5xl mx-auto space-y-16">

          {/* Header */}
          <div>
            <div className="font-mono text-xs text-lime uppercase tracking-widest mb-3">Community</div>
            <h1 className="font-syne font-extrabold text-[clamp(2.5rem,5vw,4.5rem)] tracking-tight leading-[1.05] mb-4">
              You're not alone<br />in this.
            </h1>
            <p className="font-mono text-muted2 text-base max-w-lg leading-relaxed">
              2,400+ builders learning in the open. Ask dumb questions (there are none), share wins, and get real feedback from people at every level.
            </p>

            <div className="flex flex-wrap gap-6 mt-8">
              {[
                { num: '2,400+', label: 'Members' },
                { num: '140+', label: 'Projects built' },
                { num: '38', label: 'Countries' },
                { num: '12', label: 'Weekly sessions' },
              ].map(s => (
                <div key={s.label}>
                  <div className="font-syne font-extrabold text-2xl text-lime">{s.num}</div>
                  <div className="font-mono text-xs text-muted">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Channels */}
          <div>
            <h2 className="font-syne font-extrabold text-2xl tracking-tight mb-6">Community channels</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {CHANNELS.map(c => (
                <div key={c.name} className="bg-card border border-white/[0.07] rounded-2xl p-5 hover:border-lime/20 hover:-translate-y-0.5 transition-all cursor-pointer group">
                  <div className="text-2xl mb-3">{c.icon}</div>
                  <div className="font-mono text-sm font-bold mb-1 group-hover:text-lime transition-colors">{c.name}</div>
                  <div className="font-mono text-xs text-muted mb-3 leading-relaxed">{c.desc}</div>
                  <div className="font-mono text-xs text-lime">{c.members.toLocaleString()} members</div>
                </div>
              ))}
            </div>
          </div>

          {/* Projects */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-syne font-extrabold text-2xl tracking-tight">Community projects</h2>
              <Link href="/auth/signup" className="font-mono text-xs text-lime hover:underline">Submit yours →</Link>
            </div>
            <div className="grid sm:grid-cols-3 gap-4">
              {PROJECTS.map(p => (
                <div key={p.name} className="bg-card border border-white/[0.07] rounded-2xl overflow-hidden hover:border-white/20 transition-all group">
                  <div className="h-24 flex items-center justify-center text-5xl bg-white/[0.02] border-b border-white/[0.07]">{p.emoji}</div>
                  <div className="p-4">
                    <div className="font-syne font-bold text-sm mb-1">{p.name}</div>
                    <div className="font-mono text-xs text-muted2 leading-relaxed mb-3">{p.desc}</div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs bg-white/[0.05] border border-white/[0.07] px-2 py-0.5 rounded-full text-muted">{p.lang}</span>
                      <span className="font-mono text-xs text-muted">by {p.author}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Events */}
          <div>
            <h2 className="font-syne font-extrabold text-2xl tracking-tight mb-6">Upcoming events</h2>
            <div className="space-y-3">
              {EVENTS.map(e => (
                <div key={e.title} className="bg-card border border-white/[0.07] rounded-2xl p-5 flex items-center gap-5 hover:border-white/20 transition-all">
                  <div className="flex-shrink-0 text-center min-w-[80px]">
                    <div className="font-syne font-bold text-sm">{e.date}</div>
                    <div className="font-mono text-xs text-muted">{e.time}</div>
                  </div>
                  <div className="w-px h-10 bg-white/[0.07] flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="font-syne font-bold text-sm mb-0.5">{e.title}</div>
                    <div className="font-mono text-xs text-muted2">{e.desc}</div>
                  </div>
                  <div className={`flex-shrink-0 font-mono text-xs px-3 py-1 rounded-full border ${
                    e.type === 'Live'
                      ? 'bg-lime/10 border-lime/20 text-lime'
                      : 'bg-white/[0.04] border-white/[0.1] text-muted'
                  }`}>
                    {e.type === 'Live' ? '🔴 ' : ''}{e.type}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="bg-gradient-to-r from-lime/8 to-transparent border border-lime/15 rounded-2xl p-8 flex items-center justify-between gap-6 flex-wrap">
            <div>
              <h3 className="font-syne font-extrabold text-2xl tracking-tight mb-2">Ready to join?</h3>
              <p className="font-mono text-sm text-muted2">Create a free account and you're automatically in the community.</p>
            </div>
            <Link href="/auth/signup" className="bg-lime text-bg font-syne font-extrabold px-8 py-3 rounded-full hover:shadow-[0_0_30px_rgba(198,241,53,0.25)] transition-all whitespace-nowrap">
              Join free →
            </Link>
          </div>

        </div>
      </main>
    </div>
  )
}
