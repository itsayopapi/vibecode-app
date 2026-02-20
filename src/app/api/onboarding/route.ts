import { auth } from '@clerk/nextjs/server'
import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

// POST /api/onboarding — save user onboarding answers
export async function POST(req: NextRequest) {
  const { userId } = auth()
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { experience, goal, path } = await req.json()

  const { error } = await supabase
    .from('user_profiles')
    .update({ current_path: path })
    .eq('clerk_id', userId)

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  // TODO: Save experience + goal to a user_meta table if needed
  return NextResponse.json({ success: true })
}
