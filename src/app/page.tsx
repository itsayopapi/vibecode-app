import { auth } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import LandingPage from '@/components/layout/LandingPage'

export default function Home() {
  const { userId } = auth()

  // If logged in, go straight to dashboard
  if (userId) {
    redirect('/dashboard')
  }

  // Otherwise show landing page
  return <LandingPage />
}
