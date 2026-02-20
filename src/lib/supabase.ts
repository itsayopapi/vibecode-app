import { createClient } from '@supabase/supabase-js'

// ─────────────────────────────────────────────────────────
//  Supabase client — used for all database operations
//  Your backend friend sets up the actual database schema
//  You use this client to read/write data
// ─────────────────────────────────────────────────────────

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

// Public client — safe to use in browser (respects Row Level Security)
export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Types for our database tables
// (Your backend friend will create these tables in Supabase)
export type UserProfile = {
  id: string
  clerk_id: string
  name: string
  email: string
  avatar_url?: string
  plan: 'free' | 'pro' | 'team'
  xp: number
  streak: number
  current_path?: string
  completed_lessons: string[]
  created_at: string
}

export type Project = {
  id: string
  user_id: string
  name: string
  description?: string
  language: string
  files: Record<string, string> // filename → content
  is_public: boolean
  deploy_url?: string
  created_at: string
  updated_at: string
}

export type LearningPath = {
  id: string
  title: string
  description: string
  language: string
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  lessons: Lesson[]
  estimated_hours: number
  thumbnail: string
}

export type Lesson = {
  id: string
  path_id: string
  title: string
  description: string
  content: string
  starter_code?: string
  solution_code?: string
  xp_reward: number
  order: number
}

export type KodiMessage = {
  id: string
  role: 'user' | 'assistant'
  content: string
  created_at: string
}
