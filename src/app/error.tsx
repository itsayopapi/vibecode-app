'use client'

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="min-h-screen bg-bg flex items-center justify-center text-center px-6">
      <div className="space-y-5 max-w-md">
        <div className="text-5xl">😅</div>
        <h2 className="font-syne font-extrabold text-2xl tracking-tight">Something went wrong</h2>
        <p className="font-mono text-sm text-muted2 leading-relaxed">
          Even Kodi hits bugs sometimes. Don't worry — you can reset and try again.
        </p>
        <p className="font-mono text-xs text-muted bg-white/[0.03] border border-white/[0.07] rounded-xl px-4 py-3">
          {error.message || 'Unknown error'}
        </p>
        <button
          onClick={reset}
          className="bg-lime text-bg font-syne font-bold px-6 py-2.5 rounded-full hover:shadow-[0_0_20px_rgba(198,241,53,0.25)] transition-all text-sm"
        >
          Try again →
        </button>
      </div>
    </div>
  )
}
