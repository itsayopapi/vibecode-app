import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-bg flex items-center justify-center text-center px-6">
      <div className="space-y-5">
        <div className="font-syne font-extrabold text-[6rem] leading-none text-lime/20">404</div>
        <h1 className="font-syne font-extrabold text-3xl tracking-tight">Page not found</h1>
        <p className="font-mono text-sm text-muted2 max-w-sm">
          Even Kodi doesn't know where this page went. Let's get you back on track.
        </p>
        <div className="flex gap-3 justify-center">
          <Link href="/" className="bg-lime text-bg font-syne font-bold px-6 py-2.5 rounded-full hover:shadow-[0_0_20px_rgba(198,241,53,0.25)] transition-all text-sm">
            Go home →
          </Link>
          <Link href="/dashboard" className="border border-white/[0.1] text-white font-mono text-sm px-6 py-2.5 rounded-full hover:border-white/25 hover:bg-white/[0.04] transition-all">
            Dashboard
          </Link>
        </div>
      </div>
    </div>
  )
}
