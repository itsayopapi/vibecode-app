import { auth, currentUser } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import DashboardLayout from '@/components/dashboard/DashboardLayout'

export default async function DashboardPage() {
  const { userId } = auth()
  if (!userId) redirect('/auth/login')

  const clerkUser = await currentUser()
  
  // ✅ Extract only serializable fields
  const user = {
    id: clerkUser?.id,
    firstName: clerkUser?.firstName,
    lastName: clerkUser?.lastName,
    email: clerkUser?.emailAddresses?.[0]?.emailAddress,
    imageUrl: clerkUser?.imageUrl,
  }

  return <DashboardLayout user={user} />
}