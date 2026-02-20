'use client'
import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { UserButton } from '@clerk/nextjs'
import { useUserStore } from '@/store'
import type { UserResource } from '@clerk/types'

// ─────────────────────────────────────────────────────────────────────────────
// MOCK DATA — every section marked TODO: replace with real Supabase fetch
// ─────────────────────────────────────────────────────────────────────────────

// TODO: fetch from supabase → community_posts table, order by created_at desc
const FEED = [
  { id:'1', type:'win',       user:'Kofi A.',  init:'K', col:'lime', time:'2m ago',  text:"Just deployed my first portfolio! Took 3 weeks but I did it 🎉",   project:'portfolio-v1', likes:14 },
  { id:'2', type:'question',  user:'Sara J.',  init:'S', col:'blue', time:'8m ago',  text:"Why won't my flexbox items center vertically? I've tried everything", code:'display: flex;\njustify-content: center;', likes:3, answers:4 },
  { id:'3', type:'build',     user:'James O.', init:'J', col:'pink', time:'15m ago', text:'Finished the to-do app challenge from lesson 6!', project:'todo-app', likes:8 },
  { id:'4', type:'milestone', user:'Amara K.', init:'A', col:'lime', time:'22m ago', text:'Hit 500 XP and a 7-day streak! 🔥', likes:21 },
  { id:'5', type:'question',  user:'Liam T.',  init:'L', col:'blue', time:'34m ago', text:"What's actually the difference between let and const in practice?", likes:6, answers:9 },
  { id:'6', type:'build',     user:'Nadia R.', init:'N', col:'pink', time:'1h ago',  text:'Weather app is live! First time using a real API 🌤️', project:'weather-now', likes:19 },
]

// TODO: fetch from supabase → user_profiles where last_seen > now() - interval '10 minutes'
const ONLINE = [
  { name:'Kofi A.',  init:'K', col:'lime', doing:'On lesson 7'      },
  { name:'Sara J.',  init:'S', col:'blue', doing:'Building project'  },
  { name:'James O.', init:'J', col:'pink', doing:'In the editor'    },
  { name:'Amara K.', init:'A', col:'lime', doing:'Lesson 3'         },
  { name:'Priya M.', init:'P', col:'blue', doing:'Just joined! 👋'  },
]

// TODO: fetch from supabase → user_profiles order by xp desc limit 5
const LEADERBOARD = [
  { rank:1, name:'Amara K.', init:'A', col:'lime', xp:1840, streak:14 },
  { rank:2, name:'Kofi A.',  init:'K', col:'blue', xp:1620, streak:11 },
  { rank:3, name:'Nadia R.', init:'N', col:'pink', xp:1340, streak:8  },
  { rank:4, name:'You',      init:'?', col:'lime', xp:750,  streak:5, isMe:true },
  { rank:5, name:'James O.', init:'J', col:'blue', xp:690,  streak:3  },
]

// TODO: fetch from supabase → join user_profiles + learning_paths + lessons
const NEXT_LESSON = { pathTitle:'Web Development', n:3, total:24, progress:37, title:'Build a to-do app', desc:'Apply arrays and DOM to build your first real app', xp:100, duration:'25 min' }

// TODO: fetch from supabase → projects where user_id = me order by updated_at desc
const MY_PROJECTS = [
  { id:'1', name:'my-portfolio',  lang:'HTML/CSS',   emoji:'🌐', updated:'2h ago',  live:true  },
  { id:'2', name:'quiz-game',     lang:'JavaScript', emoji:'🎮', updated:'3d ago',  live:false },
  { id:'3', name:'weather-app',   lang:'JavaScript', emoji:'🌤️', updated:'5d ago', live:true  },
]

// TODO: fetch from supabase → learning_paths table
const ALL_LESSONS = [
  { n:1,  title:'What is HTML?',         status:'done',    xp:50,  dur:'15 min' },
  { n:2,  title:'Styling with CSS',      status:'done',    xp:75,  dur:'20 min' },
  { n:3,  title:'Build a to-do app',     status:'current', xp:100, dur:'25 min' },
  { n:4,  title:'JavaScript basics',     status:'locked',  xp:100, dur:'30 min' },
  { n:5,  title:'Variables & data types',status:'locked',  xp:100, dur:'20 min' },
  { n:6,  title:'Functions & scope',     status:'locked',  xp:125, dur:'25 min' },
  { n:7,  title:'Arrays & loops',        status:'locked',  xp:125, dur:'30 min' },
  { n:8,  title:'DOM manipulation',      status:'locked',  xp:150, dur:'35 min' },
  { n:9,  title:'Fetch & APIs',          status:'locked',  xp:150, dur:'40 min' },
  { n:10, title:'Build a weather app',   status:'locked',  xp:200, dur:'45 min' },
]

const CHANNELS = [
  { icon:'💬', name:'#general',    members:840, desc:'Introduce yourself, say hi',   unread:12 },
  { icon:'🆘', name:'#help-me',    members:620, desc:'Stuck? Get unstuck fast',       unread:34 },
  { icon:'🎉', name:'#wins',       members:700, desc:'Share every win',               unread:8  },
  { icon:'🛠️', name:'#projects',  members:510, desc:"Show what you're building",     unread:5  },
  { icon:'💼', name:'#career',     members:390, desc:'Jobs, portfolios, advice',      unread:0  },
  { icon:'🧠', name:'#deep-dives', members:280, desc:'Go deep on concepts',           unread:3  },
]

// ─────────────────────────────────────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────────────────────────────────────
const AV: Record<string, string> = {
  lime: 'bg-lime/15 border-lime/25 text-lime',
  blue: 'bg-blue-vc/15 border-blue-vc/25 text-blue-vc',
  pink: 'bg-pink-vc/15 border-pink-vc/25 text-pink-vc',
}
const TAG: Record<string, { label:string; style:string; icon:string }> = {
  win:       { label:'Win',       icon:'🏆', style:'text-lime    bg-lime/10    border-lime/20'      },
  question:  { label:'Question',  icon:'❓', style:'text-blue-vc bg-blue-vc/10 border-blue-vc/20'  },
  build:     { label:'Build',     icon:'🚀', style:'text-pink-vc bg-pink-vc/10 border-pink-vc/20'  },
  milestone: { label:'Milestone', icon:'⭐', style:'text-lime    bg-lime/10    border-lime/20'      },
}

const NAV = [
  { id:'feed',      icon:'🏠', label:'Home'      },
  { id:'learn',     icon:'🗺️', label:'Learn'     },
  { id:'projects',  icon:'📁', label:'Projects'  },
  { id:'community', icon:'👥', label:'Community' },
  { id:'settings',  icon:'⚙️', label:'Settings'  },
]

interface Props { user: UserResource | null }

export default function DashboardLayout({ user }: Props) {
  const [tab, setTab]           = useState('feed')
  const [liked, setLiked]       = useState<Set<string>>(new Set())
  const [postText, setPostText] = useState('')
  const [postType, setPostType] = useState<'win'|'question'|'build'>('win')
  const router  = useRouter()
  const { xp, streak } = useUserStore()
  const firstName = user?.firstName || 'there'
  const level     = Math.floor(xp / 200) + 1
  const xpToNext  = 200 - (xp % 200)

  const toggleLike = (id: string) =>
    setLiked(p => { const n = new Set(p); n.has(id) ? n.delete(id) : n.add(id); return n })

  // ── Shared: Avatar pill
  const Av = ({ init, col, size = 8 }: { init:string; col:string; size?:number }) => (
    <div className={`w-${size} h-${size} rounded-full border flex items-center justify-center font-bold text-xs flex-shrink-0 ${AV[col]}`}>
      {init}
    </div>
  )

  return (
    <div className="min-h-screen bg-bg flex">

      {/* ── SIDEBAR ─────────────────────────────────────────────────────────── */}
      <aside className="w-16 lg:w-56 flex-shrink-0 border-r border-white/[0.07] bg-surface flex flex-col h-screen sticky top-0 z-20">
        <div className="h-14 flex items-center px-4 border-b border-white/[0.07]">
          <Link href="/" className="font-syne font-extrabold text-lg tracking-tight hidden lg:block">
            vibe<span className="text-lime">code</span>
          </Link>
          <span className="text-lime font-extrabold text-xl lg:hidden">V</span>
        </div>

        <nav className="flex-1 py-4 px-2 space-y-1 overflow-y-auto">
          {NAV.map(item => (
            <button key={item.id} onClick={() => setTab(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all ${
                tab === item.id
                  ? 'bg-lime/10 text-lime border border-lime/20'
                  : 'text-muted hover:text-white hover:bg-white/[0.04]'
              }`}>
              <span>{item.icon}</span>
              <span className="font-syne font-semibold text-sm hidden lg:block">{item.label}</span>
            </button>
          ))}

          <div className="pt-3 mt-2 border-t border-white/[0.07]">
            <button onClick={() => router.push('/editor')}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl bg-lime/8 border border-lime/20 text-lime hover:bg-lime/12 transition-all">
              <span>💻</span>
              <span className="font-syne font-bold text-sm hidden lg:block">Open IDE</span>
            </button>
          </div>
        </nav>

        <div className="p-3 border-t border-white/[0.07] hidden lg:block">
          <div className="bg-white/[0.03] border border-white/[0.06] rounded-xl p-3 space-y-2">
            <div className="flex justify-between">
              <span className="font-mono text-xs text-muted">Level {level}</span>
              <span className="font-mono text-xs text-lime font-bold">{xp} XP</span>
            </div>
            <div className="h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
              <div className="h-full bg-lime rounded-full" style={{ width:`${((xp%200)/200)*100}%` }} />
            </div>
            <div className="font-mono text-xs text-muted">{xpToNext} XP to Level {level+1}</div>
            <div className="flex items-center gap-1.5 pt-1 border-t border-white/[0.05]">
              <span>🔥</span>
              <span className="font-mono text-xs text-muted">{streak}-day streak</span>
            </div>
          </div>
        </div>

        <div className="p-3 border-t border-white/[0.07] flex items-center gap-3">
          <UserButton appearance={{ elements: { avatarBox: 'w-8 h-8 ring-1 ring-lime/20' } }} />
          <div className="hidden lg:block min-w-0">
            <div className="font-syne font-bold text-sm truncate">{firstName}</div>
            <div className="font-mono text-xs text-muted">Free plan</div>
          </div>
        </div>
      </aside>

      {/* ── MAIN ────────────────────────────────────────────────────────────── */}
      <main className="flex-1 overflow-y-auto min-w-0">
        <div className="h-14 border-b border-white/[0.07] px-6 flex items-center justify-between sticky top-0 bg-bg/90 backdrop-blur-xl z-10">
          <h1 className="font-syne font-extrabold text-lg">
            {tab === 'feed' ? `Hey ${firstName} 👋` : NAV.find(n => n.id === tab)?.label}
          </h1>
          <button onClick={() => router.push('/editor')}
            className="bg-lime text-bg font-syne font-bold text-sm px-4 py-1.5 rounded-full hover:shadow-[0_0_20px_rgba(198,241,53,0.2)] transition-all">
            + New project
          </button>
        </div>

        <div className="p-6 max-w-7xl mx-auto">

          {/* ══ HOME FEED ══════════════════════════════════════════════════════ */}
          {tab === 'feed' && (
            <div className="grid lg:grid-cols-[1fr_288px] gap-6 items-start">

              {/* LEFT — feed */}
              <div className="space-y-4 min-w-0">

                {/* Next lesson — THE most important card, sits above feed */}
                <div className="bg-gradient-to-r from-lime/10 via-lime/[0.04] to-transparent border border-lime/20 rounded-2xl p-5 flex items-center gap-5">
                  <div className="w-14 h-14 rounded-xl bg-lime/10 border border-lime/20 flex items-center justify-center text-2xl flex-shrink-0">🗺️</div>
                  <div className="flex-1 min-w-0">
                    <div className="font-mono text-xs text-lime uppercase tracking-widest mb-0.5">
                      {NEXT_LESSON.pathTitle} · Lesson {NEXT_LESSON.n}/{NEXT_LESSON.total}
                    </div>
                    <div className="font-syne font-extrabold text-lg tracking-tight leading-tight mb-1">{NEXT_LESSON.title}</div>
                    <div className="font-mono text-xs text-muted2 mb-2">{NEXT_LESSON.desc}</div>
                    <div className="h-1.5 bg-white/[0.07] rounded-full overflow-hidden max-w-48">
                      <div className="h-full bg-lime rounded-full" style={{ width:`${NEXT_LESSON.progress}%` }} />
                    </div>
                  </div>
                  <div className="flex-shrink-0 text-right space-y-2">
                    <div className="font-mono text-xs text-muted">{NEXT_LESSON.duration} · +{NEXT_LESSON.xp} XP</div>
                    <button onClick={() => setTab('learn')}
                      className="bg-lime text-bg font-syne font-extrabold text-sm px-5 py-2 rounded-full hover:shadow-[0_0_20px_rgba(198,241,53,0.25)] transition-all block whitespace-nowrap">
                      Continue →
                    </button>
                  </div>
                </div>

                {/* Post composer */}
                <div className="bg-card border border-white/[0.07] rounded-2xl p-4">
                  <div className="flex gap-3 mb-3">
                    <div className="w-8 h-8 rounded-full bg-lime/15 border border-lime/25 text-lime flex items-center justify-center font-bold text-xs flex-shrink-0">
                      {firstName[0]?.toUpperCase()}
                    </div>
                    <textarea value={postText} onChange={e => setPostText(e.target.value)}
                      placeholder="Share a win, ask a question, or show what you built..."
                      rows={2}
                      className="flex-1 bg-white/[0.03] border border-white/[0.07] rounded-xl px-3 py-2 font-mono text-sm text-white placeholder:text-muted outline-none focus:border-lime/30 resize-none transition-all" />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex gap-2">
                      {(['win','question','build'] as const).map(t => (
                        <button key={t} onClick={() => setPostType(t)}
                          className={`font-mono text-xs px-3 py-1 rounded-full border capitalize transition-all ${
                            postType === t ? TAG[t].style + ' border-current' : 'border-white/[0.07] text-muted hover:border-white/20'
                          }`}>
                          {TAG[t].icon} {t}
                        </button>
                      ))}
                    </div>
                    <button disabled={!postText.trim()}
                      className="bg-lime text-bg font-syne font-bold text-xs px-4 py-1.5 rounded-full disabled:opacity-30 hover:shadow-[0_0_15px_rgba(198,241,53,0.2)] transition-all">
                      Post
                    </button>
                  </div>
                </div>

                {/* Community feed */}
                {FEED.map(item => {
                  const tag = TAG[item.type]
                  const isLiked = liked.has(item.id)
                  return (
                    <div key={item.id} className="bg-card border border-white/[0.07] rounded-2xl p-5 hover:border-white/[0.12] transition-all">
                      <div className="flex items-start gap-3">
                        <Av init={item.init} col={item.col} size={9} />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap mb-2">
                            <span className="font-syne font-bold text-sm">{item.user}</span>
                            <span className={`font-mono text-xs px-2 py-0.5 rounded-full border ${tag.style}`}>{tag.icon} {tag.label}</span>
                            <span className="font-mono text-xs text-muted ml-auto">{item.time}</span>
                          </div>
                          <p className="font-mono text-sm text-muted2 leading-relaxed mb-3">{item.text}</p>
                          {'code' in item && item.code && (
                            <pre className="bg-black/40 border border-white/[0.07] rounded-xl px-4 py-3 font-mono text-xs text-lime mb-3 overflow-x-auto">{item.code}</pre>
                          )}
                          {'project' in item && item.project && (
                            <div className="inline-flex items-center gap-2 bg-white/[0.03] border border-white/[0.07] rounded-lg px-3 py-1.5 font-mono text-xs text-muted2 mb-3">
                              <span>📁</span>{item.project}<span className="text-lime">↗</span>
                            </div>
                          )}
                          <div className="flex items-center gap-4">
                            <button onClick={() => toggleLike(item.id)}
                              className={`flex items-center gap-1.5 font-mono text-xs transition-colors ${isLiked ? 'text-lime' : 'text-muted hover:text-white'}`}>
                              {isLiked ? '❤️' : '🤍'} {item.likes + (isLiked ? 1 : 0)}
                            </button>
                            {'answers' in item && (
                              <button className="flex items-center gap-1.5 font-mono text-xs text-muted hover:text-white transition-colors">
                                💬 {item.answers} answers
                              </button>
                            )}
                            <button className="font-mono text-xs text-muted hover:text-lime transition-colors ml-auto">
                              Reply →
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* RIGHT — sidebar */}
              <div className="space-y-4 lg:sticky lg:top-20">

                {/* Who's online */}
                <div className="bg-card border border-white/[0.07] rounded-2xl overflow-hidden">
                  <div className="px-4 py-3 border-b border-white/[0.07] flex items-center justify-between">
                    <div className="font-syne font-bold text-sm">Online now</div>
                    <div className="flex items-center gap-1.5 font-mono text-xs text-lime">
                      <span className="w-1.5 h-1.5 rounded-full bg-lime animate-pulse" />{ONLINE.length} builders
                    </div>
                  </div>
                  <div className="p-3 space-y-1">
                    {ONLINE.map(u => (
                      <div key={u.name} className="flex items-center gap-3 px-2 py-1.5 rounded-xl hover:bg-white/[0.03] transition-all">
                        <div className="relative flex-shrink-0">
                          <Av init={u.init} col={u.col} size={7} />
                          <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-lime border-2 border-bg" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="font-syne font-semibold text-xs">{u.name}</div>
                          <div className="font-mono text-xs text-muted truncate">{u.doing}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* XP Leaderboard */}
                <div className="bg-card border border-white/[0.07] rounded-2xl overflow-hidden">
                  <div className="px-4 py-3 border-b border-white/[0.07] flex items-center justify-between">
                    <div className="font-syne font-bold text-sm">Leaderboard</div>
                    <div className="font-mono text-xs text-muted">This week</div>
                  </div>
                  <div className="p-3 space-y-1">
                    {LEADERBOARD.map(u => (
                      <div key={u.rank}
                        className={`flex items-center gap-3 px-2 py-2 rounded-xl transition-all ${u.isMe ? 'bg-lime/8 border border-lime/20' : 'hover:bg-white/[0.03]'}`}>
                        <div className={`w-5 text-center font-syne font-extrabold text-xs flex-shrink-0 ${u.rank===1?'text-yellow-400':u.rank===2?'text-zinc-300':u.rank===3?'text-amber-600':'text-muted'}`}>
                          {u.rank===1?'🥇':u.rank===2?'🥈':u.rank===3?'🥉':u.rank}
                        </div>
                        <Av init={u.init} col={u.col} size={7} />
                        <div className="flex-1 min-w-0">
                          <div className={`font-syne font-bold text-xs ${u.isMe?'text-lime':''}`}>{u.name}{u.isMe?' (you)':''}</div>
                          <div className="font-mono text-xs text-muted">{u.xp} XP · 🔥{u.streak}d</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Your stats */}
                <div className="bg-card border border-white/[0.07] rounded-2xl p-4">
                  <div className="font-syne font-bold text-sm mb-3">Your stats</div>
                  <div className="space-y-2.5">
                    {[
                      { label:'Total XP',  val:xp.toString(),             icon:'⭐' },
                      { label:'Streak',    val:`${streak} days`,          icon:'🔥' },
                      { label:'Level',     val:level.toString(),           icon:'🏆' },
                      { label:'Projects',  val:MY_PROJECTS.length.toString(), icon:'📁' },
                    ].map(s => (
                      <div key={s.label} className="flex items-center justify-between">
                        <div className="flex items-center gap-2 font-mono text-xs text-muted"><span>{s.icon}</span>{s.label}</div>
                        <div className="font-syne font-bold text-sm text-lime">{s.val}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ══ LEARN ══════════════════════════════════════════════════════════ */}
          {tab === 'learn' && (
            <div className="max-w-3xl space-y-6">
              {/* Path header */}
              <div className="bg-gradient-to-r from-lime/10 to-transparent border border-lime/20 rounded-2xl p-6">
                <div className="font-mono text-xs text-lime uppercase tracking-widest mb-2">Current path</div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="text-4xl">🌐</div>
                  <div>
                    <div className="font-syne font-extrabold text-2xl tracking-tight">Web Development</div>
                    <div className="font-mono text-sm text-muted2">Lesson {NEXT_LESSON.n} of {NEXT_LESSON.total} · {NEXT_LESSON.progress}% complete</div>
                  </div>
                </div>
                <div className="h-2 bg-white/[0.07] rounded-full overflow-hidden">
                  <div className="h-full bg-lime rounded-full" style={{ width:`${NEXT_LESSON.progress}%` }} />
                </div>
              </div>

              {/* Lesson list — locked in order */}
              <div className="space-y-2">
                {ALL_LESSONS.map(lesson => (
                  <div key={lesson.n}
                    onClick={() => lesson.status !== 'locked' && router.push('/editor')}
                    className={`flex items-center gap-4 p-4 rounded-2xl border transition-all ${
                      lesson.status === 'current' ? 'border-lime/30 bg-lime/8 cursor-pointer hover:bg-lime/12' :
                      lesson.status === 'done'    ? 'border-white/[0.07] bg-card cursor-pointer hover:border-white/20 opacity-80' :
                                                    'border-white/[0.04] bg-card/50 opacity-35 cursor-not-allowed'
                    }`}>
                    <div className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0 ${
                      lesson.status === 'done'    ? 'bg-lime text-bg' :
                      lesson.status === 'current' ? 'bg-lime/20 text-lime border-2 border-lime' :
                                                    'bg-white/[0.05] text-muted border border-white/[0.07]'
                    }`}>
                      {lesson.status === 'done' ? '✓' : lesson.status === 'locked' ? '🔒' : lesson.n}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-syne font-bold text-sm">{lesson.title}</div>
                      <div className="font-mono text-xs text-muted">{lesson.dur}</div>
                    </div>
                    <div className="font-mono text-xs text-lime flex-shrink-0">+{lesson.xp} XP</div>
                    {lesson.status === 'current' && (
                      <div className="bg-lime text-bg font-mono font-bold text-xs px-3 py-1 rounded-full flex-shrink-0">Start →</div>
                    )}
                  </div>
                ))}
              </div>

              {/* Other paths — locked until this one is done */}
              <div>
                <div className="font-syne font-bold text-base mb-4 pt-4 border-t border-white/[0.07]">Other paths — unlocked after completion</div>
                <div className="grid sm:grid-cols-3 gap-3">
                  {[
                    { emoji:'🐍', title:'Python Basics',   lessons:18, level:'Beginner'    },
                    { emoji:'⚛️', title:'React Frontend',  lessons:28, level:'Intermediate' },
                    { emoji:'🏗️', title:'Full Stack',      lessons:40, level:'Advanced'     },
                  ].map(p => (
                    <div key={p.title} className="bg-card border border-white/[0.04] rounded-2xl p-4 opacity-40">
                      <div className="text-3xl mb-2">{p.emoji}</div>
                      <div className="font-syne font-bold text-sm mb-1">{p.title}</div>
                      <div className="font-mono text-xs text-muted mb-2">{p.lessons} lessons · {p.level}</div>
                      <div className="font-mono text-xs text-muted">🔒 Finish current path first</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ══ PROJECTS ═══════════════════════════════════════════════════════ */}
          {tab === 'projects' && (
            <div className="max-w-5xl space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-syne font-extrabold text-2xl tracking-tight">My Projects</h2>
                  <p className="font-mono text-sm text-muted mt-1">{MY_PROJECTS.length} projects · {MY_PROJECTS.filter(p=>p.live).length} live</p>
                </div>
                <button onClick={() => router.push('/editor')}
                  className="bg-lime text-bg font-syne font-bold text-sm px-5 py-2 rounded-full hover:shadow-[0_0_20px_rgba(198,241,53,0.2)] transition-all">
                  + New project
                </button>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {MY_PROJECTS.map(p => (
                  <div key={p.id} className="bg-card border border-white/[0.07] rounded-2xl overflow-hidden hover:border-white/20 transition-all">
                    <div className="h-28 flex items-center justify-center text-5xl bg-white/[0.02] border-b border-white/[0.07]">{p.emoji}</div>
                    <div className="p-4">
                      <div className="flex items-center justify-between mb-1">
                        <div className="font-syne font-bold text-sm">{p.name}</div>
                        {p.live && <span className="font-mono text-xs bg-lime/10 border border-lime/20 text-lime px-2 py-0.5 rounded-full">live</span>}
                      </div>
                      <div className="font-mono text-xs text-muted mb-4">{p.lang} · {p.updated}</div>
                      <div className="flex gap-2">
                        <button onClick={() => router.push(`/editor?project=${p.id}`)}
                          className="flex-1 bg-lime/10 border border-lime/20 text-lime font-mono text-xs py-1.5 rounded-xl hover:bg-lime/20 transition-all">Open</button>
                        <button className="flex-1 border border-white/[0.07] text-muted font-mono text-xs py-1.5 rounded-xl hover:border-white/20 hover:text-white transition-all">
                          {p.live ? 'View live' : 'Deploy'}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
                <button onClick={() => router.push('/editor')}
                  className="bg-card/50 border border-dashed border-white/[0.1] rounded-2xl h-48 flex flex-col items-center justify-center gap-3 hover:border-lime/30 transition-all group">
                  <div className="text-3xl text-muted group-hover:text-lime transition-colors">+</div>
                  <div className="font-mono text-sm text-muted group-hover:text-lime transition-colors">New project</div>
                </button>
              </div>
            </div>
          )}

          {/* ══ COMMUNITY ══════════════════════════════════════════════════════ */}
          {tab === 'community' && (
            <div className="max-w-5xl space-y-6">
              <div>
                <h2 className="font-syne font-extrabold text-2xl tracking-tight">Community</h2>
                <p className="font-mono text-sm text-muted mt-1">2,400+ builders · 38 countries · all levels welcome</p>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {CHANNELS.map(ch => (
                  <button key={ch.name} className="bg-card border border-white/[0.07] rounded-2xl p-5 text-left hover:border-lime/20 hover:-translate-y-0.5 transition-all group">
                    <div className="flex items-start justify-between mb-3">
                      <div className="text-2xl">{ch.icon}</div>
                      {ch.unread > 0 && (
                        <div className="bg-lime text-bg font-mono font-bold text-xs min-w-5 h-5 px-1.5 rounded-full flex items-center justify-center">
                          {ch.unread > 9 ? '9+' : ch.unread}
                        </div>
                      )}
                    </div>
                    <div className="font-mono text-sm font-bold mb-1 group-hover:text-lime transition-colors">{ch.name}</div>
                    <div className="font-mono text-xs text-muted mb-3 leading-relaxed">{ch.desc}</div>
                    <div className="font-mono text-xs text-lime">{ch.members.toLocaleString()} members</div>
                  </button>
                ))}
              </div>

              {/* Live activity strip */}
              <div className="bg-card border border-white/[0.07] rounded-2xl overflow-hidden">
                <div className="px-5 py-3 border-b border-white/[0.07] flex items-center justify-between">
                  <div className="font-syne font-bold text-sm">Live activity</div>
                  <div className="flex items-center gap-1.5 font-mono text-xs text-lime">
                    <span className="w-1.5 h-1.5 rounded-full bg-lime animate-pulse" />Live
                  </div>
                </div>
                {FEED.slice(0,4).map(item => (
                  <div key={item.id} className="flex items-center gap-3 px-5 py-3 border-b border-white/[0.05] last:border-0 hover:bg-white/[0.02] transition-all">
                    <Av init={item.init} col={item.col} size={7} />
                    <div className="flex-1 min-w-0 font-mono text-xs">
                      <span className="font-bold text-white">{item.user}</span>
                      <span className="text-muted"> · {item.text.slice(0,55)}{item.text.length>55?'...':''}</span>
                    </div>
                    <div className="font-mono text-xs text-muted flex-shrink-0">{item.time}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ══ SETTINGS ═══════════════════════════════════════════════════════ */}
          {tab === 'settings' && (
            <div className="max-w-xl space-y-6">
              <div>
                <h2 className="font-syne font-extrabold text-2xl tracking-tight">Settings</h2>
                <p className="font-mono text-sm text-muted mt-1">Manage your account and preferences</p>
              </div>
              {[
                { label:'Account',     items:['Edit profile','Change email','Change password','Connected accounts'] },
                { label:'Preferences', items:['Editor theme','Font size','Email notifications'] },
                { label:'Plan',        items:['Current plan: Free','Upgrade to Pro →','Billing history'] },
                { label:'Danger zone', items:['Delete all projects','Delete account'] },
              ].map(sec => (
                <div key={sec.label} className="bg-card border border-white/[0.07] rounded-2xl overflow-hidden">
                  <div className="px-5 py-3 border-b border-white/[0.07]">
                    <div className="font-syne font-bold text-sm">{sec.label}</div>
                  </div>
                  {sec.items.map((item, i) => (
                    <button key={item}
                      className={`w-full px-5 py-3.5 flex items-center justify-between hover:bg-white/[0.02] transition-all font-mono text-sm ${
                        i < sec.items.length-1 ? 'border-b border-white/[0.05]' : ''
                      } ${item.toLowerCase().includes('delete') ? 'text-pink-vc' : 'text-muted2'}`}>
                      {item}<span className="text-muted">→</span>
                    </button>
                  ))}
                </div>
              ))}
            </div>
          )}

        </div>
      </main>
    </div>
  )
}
