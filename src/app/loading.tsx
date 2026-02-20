export default function Loading() {
  return (
    <div className="min-h-screen bg-bg flex items-center justify-center">
      <div className="text-center space-y-4">
        <div className="font-syne font-extrabold text-xl tracking-tight">
          vibe<span className="text-lime">code</span>
        </div>
        <div className="flex items-center gap-2 font-mono text-sm text-muted justify-center">
          <span className="w-4 h-4 border-2 border-lime border-t-transparent rounded-full animate-spin" />
          Loading...
        </div>
      </div>
    </div>
  )
}
