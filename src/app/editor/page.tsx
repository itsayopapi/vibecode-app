import { auth } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import EditorLayout from '@/components/editor/EditorLayout'

export default function EditorPage() {
  const { userId } = auth()
  if (!userId) redirect('/auth/login')

  return <EditorLayout />
}
