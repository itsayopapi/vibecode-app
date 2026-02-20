'use client'
import { useState } from 'react'
import Link from 'next/link'
import Navbar from '@/components/layout/Navbar'

const PLANS = [
  {
    id: 'free',
    name: 'Free',
    monthly: 0,
    annual: 0,
    desc: 'Everything you need to start',
    cta: 'Start for free',
    href: '/auth/signup',
    featured: false,
    features: [
      '3 projects',
      '50 Kodi AI messages/day',
      'All core languages',
      'Community access',
      'Basic learning paths',
      '1-click deploy',
    ],
    missing: ['Unlimited projects', 'Unlimited Kodi', 'Private projects', 'GitHub sync', 'Priority support'],
  },
  {
    id: 'pro',
    name: 'Pro',
    monthly: 12,
    annual: 8,
    desc: 'For serious learners and builders',
    cta: 'Get Pro',
    href: '/auth/signup?plan=pro',
    featured: true,
    features: [
      'Unlimited projects',
      'Unlimited Kodi AI',
      'All learning paths',
      'Private projects',
      'GitHub sync',
      'Live collaboration',
      'Priority support',
      'First 500 → free for life 🎉',
    ],
    missing: [],
  },
  {
    id: 'team',
    name: 'Team',
    monthly: 8,
    annual: 6,
    desc: 'For bootcamps and educators',
    cta: 'Contact us',
    href: 'mailto:ayo@vibecode.dev',
    featured: false,
    perSeat: true,
    minSeats: 5,
    features: [
      'Everything in Pro',
      'Team dashboard',
      'Admin controls',
      'Progress tracking',
      'Bulk seat management',
      'Custom learning paths',
      'Dedicated support',
    ],
    missing: [],
  },
]

const FAQS = [
  { q: 'Is the free plan actually free forever?', a: 'Yes — no credit card, no trial period, no gotchas. The free plan is free forever.' },
  { q: 'What counts as a "project"?', a: 'A project is a separate coding workspace with its own files. Free users get 3, Pro gets unlimited.' },
  { q: 'How does the "first 500 free for life" work?', a: 'The first 500 users who sign up for Pro get it free forever — no recurring charges, ever. It\'s our way of rewarding early believers.' },
  { q: 'Can I switch plans anytime?', a: 'Absolutely. Upgrade, downgrade, or cancel at any time. No penalties or lock-ins.' },
  { q: 'What is Kodi?', a: 'Kodi is your AI coding companion — built on Claude, fine-tuned to teach beginners. It explains concepts, reviews code, and guides you without just handing you answers.' },
  { q: 'Does the Team plan work for schools?', a: 'Yes! We work with bootcamps, universities, and individual educators. Reach out and we\'ll sort out the right setup for you.' },
]

export default function PricingPage() {
  const [annual, setAnnual] = useState(false)

  return (
    <div className="min-h-screen bg-bg">
      <Navbar />

      <main className="pt-28 pb-24 px-6">
        <div className="max-w-5xl mx-auto">

          {/* Header */}
          <div className="text-center mb-14">
            <div className="font-mono text-xs text-lime uppercase tracking-widest mb-3">Pricing</div>
            <h1 className="font-syne font-extrabold text-[clamp(2.5rem,5vw,4.5rem)] tracking-tight leading-[1.05] mb-4">
              Simple, honest pricing.
            </h1>
            <p className="font-mono text-muted2 text-base max-w-md mx-auto leading-relaxed">
              Start free. Upgrade when you're ready. No dark patterns, no hidden fees.
            </p>

            {/* Toggle */}
            <div className="flex items-center justify-center gap-3 mt-8">
              <span className={`font-mono text-sm transition-colors ${!annual ? 'text-white' : 'text-muted'}`}>Monthly</span>
              <button
                onClick={() => setAnnual(a => !a)}
                className={`w-12 h-6 rounded-full border transition-all relative ${annual ? 'bg-lime border-lime' : 'bg-white/[0.06] border-white/20'}`}
              >
                <span className={`absolute top-0.5 w-5 h-5 rounded-full transition-all ${annual ? 'left-6 bg-bg' : 'left-0.5 bg-white/40'}`} />
              </button>
              <span className={`font-mono text-sm transition-colors ${annual ? 'text-white' : 'text-muted'}`}>
                Annual
                <span className="ml-2 bg-lime/15 text-lime border border-lime/20 font-mono text-xs px-2 py-0.5 rounded-full">Save 30%</span>
              </span>
            </div>
          </div>

          {/* Plans */}
          <div className="grid md:grid-cols-3 gap-4 mb-16">
            {PLANS.map(plan => (
              <div
                key={plan.id}
                className={`rounded-2xl border p-6 flex flex-col relative transition-all ${
                  plan.featured
                    ? 'border-lime/30 bg-gradient-to-b from-lime/[0.07] to-lime/[0.02] shadow-[0_0_60px_rgba(198,241,53,0.08)]'
                    : 'border-white/[0.07] bg-card hover:border-white/20'
                }`}
              >
                {plan.featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-lime text-bg font-mono font-bold text-xs px-4 py-1 rounded-full whitespace-nowrap">
                    Most popular
                  </div>
                )}

                <div className="mb-5">
                  <div className="font-syne font-extrabold text-lg mb-1">{plan.name}</div>
                  <div className="font-mono text-xs text-muted mb-4">{plan.desc}</div>
                  <div className="flex items-end gap-1">
                    <span className="font-syne font-extrabold text-4xl tracking-tight">
                      ${plan.id === 'free' ? 0 : annual ? plan.annual : plan.monthly}
                    </span>
                    {plan.id !== 'free' && (
                      <span className="font-mono text-sm text-muted pb-1">
                        /mo{plan.perSeat ? '/seat' : ''}
                      </span>
                    )}
                  </div>
                  {plan.perSeat && <div className="font-mono text-xs text-muted mt-1">Min. {plan.minSeats} seats</div>}
                  {annual && plan.id !== 'free' && plan.id !== 'team' && (
                    <div className="font-mono text-xs text-lime mt-1">Billed annually · Save ${(plan.monthly - plan.annual) * 12}/yr</div>
                  )}
                </div>

                <Link
                  href={plan.href}
                  className={`w-full text-center py-3 rounded-full font-syne font-bold text-sm transition-all mb-6 ${
                    plan.featured
                      ? 'bg-lime text-bg hover:shadow-[0_0_20px_rgba(198,241,53,0.25)]'
                      : 'border border-white/[0.1] text-white hover:border-white/25 hover:bg-white/[0.04]'
                  }`}
                >
                  {plan.cta}
                </Link>

                <div className="space-y-2.5 flex-1">
                  {plan.features.map(f => (
                    <div key={f} className="flex items-start gap-2 font-mono text-sm text-muted2">
                      <span className="text-lime mt-0.5 flex-shrink-0">✓</span>
                      {f}
                    </div>
                  ))}
                  {plan.missing.map(f => (
                    <div key={f} className="flex items-start gap-2 font-mono text-sm text-muted line-through">
                      <span className="mt-0.5 flex-shrink-0 opacity-30">✗</span>
                      {f}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* FAQ */}
          <div className="max-w-2xl mx-auto">
            <h2 className="font-syne font-extrabold text-2xl tracking-tight text-center mb-8">Frequently asked</h2>
            <div className="space-y-3">
              {FAQS.map(faq => (
                <details key={faq.q} className="group bg-card border border-white/[0.07] rounded-xl overflow-hidden">
                  <summary className="flex items-center justify-between px-5 py-4 cursor-pointer list-none hover:bg-white/[0.02] transition-colors">
                    <span className="font-syne font-semibold text-sm">{faq.q}</span>
                    <span className="font-mono text-muted group-open:rotate-45 transition-transform ml-4 flex-shrink-0">+</span>
                  </summary>
                  <div className="px-5 pb-4 font-mono text-sm text-muted2 leading-relaxed border-t border-white/[0.07] pt-3">
                    {faq.a}
                  </div>
                </details>
              ))}
            </div>
          </div>

        </div>
      </main>
    </div>
  )
}
