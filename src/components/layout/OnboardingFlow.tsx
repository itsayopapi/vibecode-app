'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useUser } from '@clerk/nextjs'
import { motion, AnimatePresence } from 'framer-motion'
import { useUserStore } from '@/store'

const STEPS = ['welcome', 'experience', 'goal', 'path', 'ready'] as const
type Step = typeof STEPS[number]

const EXPERIENCE_OPTIONS = [
  { id: 'zero', emoji: '👶', title: 'Complete beginner', desc: 'Never written a line of code' },
  { id: 'little', emoji: '🌱', title: 'A little bit', desc: 'Tried a tutorial or two' },
  { id: 'some', emoji: '🌿', title: 'Some experience', desc: 'Built a few small things' },
  { id: 'career', emoji: '🔄', title: 'Career switcher', desc: 'I work in another field' },
]

const GOAL_OPTIONS = [
  { id: 'job', emoji: '💼', title: 'Get a tech job', desc: 'Break into the industry' },
  { id: 'project', emoji: '🚀', title: 'Build my own project', desc: 'Bring an idea to life' },
  { id: 'freelance', emoji: '💰', title: 'Freelance', desc: 'Pick up coding clients' },
  { id: 'curiosity', emoji: '🧠', title: 'Just curious', desc: 'Learn for the love of it' },
]

const PATHS = [
  { id: 'webdev', emoji: '🌐', title: 'Web Development', desc: 'HTML, CSS, JavaScript → build websites', duration: '8 weeks', level: 'Beginner friendly' },
  { id: 'python', emoji: '🐍', title: 'Python Basics', desc: 'Learn the world\'s most readable language', duration: '6 weeks', level: 'Beginner friendly' },
  { id: 'react', emoji: '⚛️', title: 'React & Frontends', desc: 'Build modern interactive UIs', duration: '10 weeks', level: 'Some JS needed' },
  { id: 'fullstack', emoji: '🏗️', title: 'Full Stack', desc: 'Frontend + backend + databases', duration: '16 weeks', level: 'Intermediate' },
]

export default function OnboardingFlow() {
  const { user } = useUser()
  const router = useRouter()
  const { setPath } = useUserStore()

  const [step, setStep] = useState<Step>('welcome')
  const [experience, setExperience] = useState('')
  const [goal, setGoal] = useState('')
  const [selectedPath, setSelectedPath] = useState('')
  const [loading, setLoading] = useState(false)

  const stepIndex = STEPS.indexOf(step)
  const progress = ((stepIndex) / (STEPS.length - 1)) * 100

  const next = () => setStep(STEPS[stepIndex + 1])
  const back = () => setStep(STEPS[stepIndex - 1])

  const finish = async () => {
    setLoading(true)
    setPath(selectedPath)
    // TODO: Save to Supabase via API
    // await fetch('/api/onboarding', { method: 'POST', body: JSON.stringify({ experience, goal, path: selectedPath }) })
    setTimeout(() => router.push('/dashboard'), 800)
  }

  const firstName = user?.firstName || 'there'

  return (
    <div className="min-h-screen bg-bg flex flex-col">
      {/* Progress bar */}
      <div className="h-1 bg-white/[0.05]">
        <motion.div
          className="h-full bg-lime"
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        />
      </div>

      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.07]">
        <div className="font-syne font-extrabold text-lg tracking-tight">
          vibe<span className="text-lime">code</span>
        </div>
        <div className="font-mono text-xs text-muted">
          Step {stepIndex + 1} of {STEPS.length}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >

              {/* STEP: WELCOME */}
              {step === 'welcome' && (
                <div className="text-center space-y-6">
                  <div className="text-6xl">👋</div>
                  <div>
                    <h1 className="font-syne font-extrabold text-4xl tracking-tight mb-3">
                      Hey {firstName}!<br />Welcome to VibeCode.
                    </h1>
                    <p className="font-mono text-sm text-muted2 leading-relaxed max-w-md mx-auto">
                      Before you dive in, let's take 60 seconds to personalise your experience. Kodi will use this to teach you better.
                    </p>
                  </div>
                  <div className="flex flex-col gap-3 max-w-xs mx-auto">
                    <div className="flex items-center gap-3 bg-white/[0.03] border border-white/[0.07] rounded-xl px-4 py-3 font-mono text-sm text-muted2">
                      <span>⚡</span> Takes less than 60 seconds
                    </div>
                    <div className="flex items-center gap-3 bg-white/[0.03] border border-white/[0.07] rounded-xl px-4 py-3 font-mono text-sm text-muted2">
                      <span>🎯</span> Personalises your learning path
                    </div>
                    <div className="flex items-center gap-3 bg-white/[0.03] border border-white/[0.07] rounded-xl px-4 py-3 font-mono text-sm text-muted2">
                      <span>🤖</span> Helps Kodi teach you better
                    </div>
                  </div>
                  <button onClick={next} className="bg-lime text-bg font-syne font-extrabold px-10 py-3 rounded-full hover:shadow-[0_0_30px_rgba(198,241,53,0.3)] transition-all">
                    Let's go →
                  </button>
                </div>
              )}

              {/* STEP: EXPERIENCE */}
              {step === 'experience' && (
                <div className="space-y-6">
                  <div>
                    <h2 className="font-syne font-extrabold text-3xl tracking-tight mb-2">How much coding experience do you have?</h2>
                    <p className="font-mono text-sm text-muted2">No wrong answers — this just helps Kodi calibrate.</p>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {EXPERIENCE_OPTIONS.map(opt => (
                      <button
                        key={opt.id}
                        onClick={() => setExperience(opt.id)}
                        className={`p-4 rounded-2xl border text-left transition-all ${
                          experience === opt.id
                            ? 'border-lime/40 bg-lime/8 shadow-[0_0_20px_rgba(198,241,53,0.1)]'
                            : 'border-white/[0.07] bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]'
                        }`}
                      >
                        <div className="text-2xl mb-2">{opt.emoji}</div>
                        <div className="font-syne font-bold text-sm mb-1">{opt.title}</div>
                        <div className="font-mono text-xs text-muted">{opt.desc}</div>
                      </button>
                    ))}
                  </div>
                  <div className="flex gap-3">
                    <button onClick={back} className="flex-1 border border-white/[0.07] text-muted font-mono text-sm py-3 rounded-full hover:border-white/20 transition-all">← Back</button>
                    <button onClick={next} disabled={!experience} className="flex-1 bg-lime text-bg font-syne font-extrabold py-3 rounded-full disabled:opacity-30 hover:shadow-[0_0_20px_rgba(198,241,53,0.2)] transition-all">Continue →</button>
                  </div>
                </div>
              )}

              {/* STEP: GOAL */}
              {step === 'goal' && (
                <div className="space-y-6">
                  <div>
                    <h2 className="font-syne font-extrabold text-3xl tracking-tight mb-2">What's your main goal?</h2>
                    <p className="font-mono text-sm text-muted2">This shapes the projects Kodi recommends for you.</p>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {GOAL_OPTIONS.map(opt => (
                      <button
                        key={opt.id}
                        onClick={() => setGoal(opt.id)}
                        className={`p-4 rounded-2xl border text-left transition-all ${
                          goal === opt.id
                            ? 'border-lime/40 bg-lime/8 shadow-[0_0_20px_rgba(198,241,53,0.1)]'
                            : 'border-white/[0.07] bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]'
                        }`}
                      >
                        <div className="text-2xl mb-2">{opt.emoji}</div>
                        <div className="font-syne font-bold text-sm mb-1">{opt.title}</div>
                        <div className="font-mono text-xs text-muted">{opt.desc}</div>
                      </button>
                    ))}
                  </div>
                  <div className="flex gap-3">
                    <button onClick={back} className="flex-1 border border-white/[0.07] text-muted font-mono text-sm py-3 rounded-full hover:border-white/20 transition-all">← Back</button>
                    <button onClick={next} disabled={!goal} className="flex-1 bg-lime text-bg font-syne font-extrabold py-3 rounded-full disabled:opacity-30 hover:shadow-[0_0_20px_rgba(198,241,53,0.2)] transition-all">Continue →</button>
                  </div>
                </div>
              )}

              {/* STEP: PICK PATH */}
              {step === 'path' && (
                <div className="space-y-6">
                  <div>
                    <h2 className="font-syne font-extrabold text-3xl tracking-tight mb-2">Pick your first learning path</h2>
                    <p className="font-mono text-sm text-muted2">You can always switch later. Kodi will guide you through it.</p>
                  </div>
                  <div className="space-y-3">
                    {PATHS.map(path => (
                      <button
                        key={path.id}
                        onClick={() => setSelectedPath(path.id)}
                        className={`w-full p-4 rounded-2xl border text-left transition-all flex items-center gap-4 ${
                          selectedPath === path.id
                            ? 'border-lime/40 bg-lime/8 shadow-[0_0_20px_rgba(198,241,53,0.1)]'
                            : 'border-white/[0.07] bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]'
                        }`}
                      >
                        <div className="text-3xl">{path.emoji}</div>
                        <div className="flex-1 min-w-0">
                          <div className="font-syne font-bold text-sm mb-0.5">{path.title}</div>
                          <div className="font-mono text-xs text-muted">{path.desc}</div>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <div className="font-mono text-xs text-lime">{path.duration}</div>
                          <div className="font-mono text-xs text-muted">{path.level}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                  <div className="flex gap-3">
                    <button onClick={back} className="flex-1 border border-white/[0.07] text-muted font-mono text-sm py-3 rounded-full hover:border-white/20 transition-all">← Back</button>
                    <button onClick={next} disabled={!selectedPath} className="flex-1 bg-lime text-bg font-syne font-extrabold py-3 rounded-full disabled:opacity-30 hover:shadow-[0_0_20px_rgba(198,241,53,0.2)] transition-all">Continue →</button>
                  </div>
                </div>
              )}

              {/* STEP: READY */}
              {step === 'ready' && (
                <div className="text-center space-y-6">
                  <div className="text-6xl animate-bounce">🎉</div>
                  <div>
                    <h2 className="font-syne font-extrabold text-4xl tracking-tight mb-3">You're all set, {firstName}!</h2>
                    <p className="font-mono text-sm text-muted2 leading-relaxed max-w-md mx-auto">
                      Kodi is ready. Your first project is waiting. Remember — no question is too basic here.
                    </p>
                  </div>
                  <div className="bg-white/[0.03] border border-lime/20 rounded-2xl p-5 text-left max-w-sm mx-auto space-y-3">
                    <div className="font-mono text-xs text-lime uppercase tracking-widest mb-3">Your setup</div>
                    <div className="flex items-center gap-2 font-mono text-sm text-muted2">
                      <span className="text-lime">✓</span> Experience: {EXPERIENCE_OPTIONS.find(e => e.id === experience)?.title}
                    </div>
                    <div className="flex items-center gap-2 font-mono text-sm text-muted2">
                      <span className="text-lime">✓</span> Goal: {GOAL_OPTIONS.find(g => g.id === goal)?.title}
                    </div>
                    <div className="flex items-center gap-2 font-mono text-sm text-muted2">
                      <span className="text-lime">✓</span> Path: {PATHS.find(p => p.id === selectedPath)?.title}
                    </div>
                  </div>
                  <button
                    onClick={finish}
                    disabled={loading}
                    className="bg-lime text-bg font-syne font-extrabold px-12 py-3 rounded-full hover:shadow-[0_0_30px_rgba(198,241,53,0.3)] transition-all disabled:opacity-50"
                  >
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-bg border-t-transparent rounded-full animate-spin" />
                        Setting up...
                      </span>
                    ) : 'Take me to my dashboard →'}
                  </button>
                </div>
              )}

            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
