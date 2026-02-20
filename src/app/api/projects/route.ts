import { auth } from '@clerk/nextjs/server'
import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

// GET /api/projects — get all projects for the current user
export async function GET() {
  const { userId } = auth()
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { data: profile } = await supabase
    .from('user_profiles')
    .select('id')
    .eq('clerk_id', userId)
    .single()

  if (!profile) return NextResponse.json({ error: 'User not found' }, { status: 404 })

  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('user_id', profile.id)
    .order('updated_at', { ascending: false })

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(data)
}

// POST /api/projects — create a new project
export async function POST(req: NextRequest) {
  const { userId } = auth()
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { data: profile } = await supabase
    .from('user_profiles')
    .select('id, plan')
    .eq('clerk_id', userId)
    .single()

  if (!profile) return NextResponse.json({ error: 'User not found' }, { status: 404 })

  // Free plan: max 3 projects
  if (profile.plan === 'free') {
    const { count } = await supabase
      .from('projects')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', profile.id)

    if ((count || 0) >= 3) {
      return NextResponse.json({
        error: 'Free plan limit reached. Upgrade to Pro for unlimited projects.',
        upgrade: true,
      }, { status: 403 })
    }
  }

  const body = await req.json()
  const { name, description, language, files } = body

  const { data, error } = await supabase
    .from('projects')
    .insert({
      user_id: profile.id,
      name: name || 'Untitled project',
      description,
      language: language || 'javascript',
      files: files || { 'index.js': '// Start coding!\nconsole.log("Hello, world!")\n' },
      is_public: false,
    })
    .select()
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(data, { status: 201 })
}
