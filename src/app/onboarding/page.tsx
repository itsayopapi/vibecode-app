import { auth } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import OnboardingFlow from '@/components/layout/OnboardingFlow'

export default function OnboardingPage() {
  const { userId } = auth()
  if (!userId) redirect('/auth/login')

  return <OnboardingFlow />
}
