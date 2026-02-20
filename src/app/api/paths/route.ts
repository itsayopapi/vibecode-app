import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

// GET /api/paths — get all learning paths with their lessons
export async function GET() {
  const { data: paths, error } = await supabase
    .from('learning_paths')
    .select(`*, lessons(*)`)
    .order('order_index', { ascending: true })

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(paths)
}
