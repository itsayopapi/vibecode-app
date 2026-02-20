// Global TypeScript types for VibeCode

export type Plan = 'free' | 'pro' | 'team'

export type Difficulty = 'beginner' | 'intermediate' | 'advanced'

export type KodiMode = 'guide' | 'explain' | 'challenge' | 'review'

export type MessageRole = 'user' | 'assistant'

export interface Message {
  id: string
  role: MessageRole
  content: string
  created_at: string
}

export interface OnboardingData {
  experience: 'zero' | 'little' | 'some' | 'career'
  goal: 'job' | 'project' | 'freelance' | 'curiosity'
  path: 'webdev' | 'python' | 'react' | 'fullstack'
}

export interface ApiError {
  error: string
  upgrade?: boolean
}
