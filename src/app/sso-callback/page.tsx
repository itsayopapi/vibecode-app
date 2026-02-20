'use client'
import { useEffect } from 'react'
import { useClerk } from '@clerk/nextjs'
import { useRouter } from 'next/navigation'

// This page handles the redirect back from Google/GitHub OAuth
export default function SSOCallback() {
  const { handleRedirectCallback } = useClerk()
  const router = useRouter()

  useEffect(() => {
    handleRedirectCallback({
      afterSignInUrl: '/dashboard',
      afterSignUpUrl: '/onboarding',
    })
  }, [])

  return (
    <div className="min-h-screen bg-bg flex items-center justify-center">
      <div className="text-center space-y-4">
        <div className="font-syne font-extrabold text-xl tracking-tight">
          vibe<span className="text-lime">code</span>
        </div>
        <div className="flex items-center gap-2 font-mono text-sm text-muted">
          <span className="w-4 h-4 border-2 border-lime border-t-transparent rounded-full animate-spin" />
          Signing you in...
        </div>
      </div>
    </div>
  )
}
