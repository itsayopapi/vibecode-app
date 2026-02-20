import { auth } from '@clerk/nextjs/server'
import { NextRequest, NextResponse } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'
import { getKodiSystemPrompt, KODI_MODEL, KODI_MAX_TOKENS, type KodiMode } from '@/lib/kodi'

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
})

export async function POST(req: NextRequest) {
  // Verify user is authenticated
  const { userId } = auth()
  if (!userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const { messages, mode } = await req.json()

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: 'Messages are required' }, { status: 400 })
    }

    const response = await anthropic.messages.create({
      model: KODI_MODEL,
      max_tokens: KODI_MAX_TOKENS,
      system: getKodiSystemPrompt(mode as KodiMode || 'guide'),
      messages: messages.map((m: { role: string; content: string }) => ({
        role: m.role as 'user' | 'assistant',
        content: m.content,
      })),
    })

    const reply = response.content[0].type === 'text'
      ? response.content[0].text
      : 'Sorry, I had a little hiccup! Try asking me again 🙏'

    return NextResponse.json({ reply })

  } catch (error) {
    console.error('Kodi API error:', error)
    return NextResponse.json(
      { error: 'Kodi is having a moment — try again in a second!' },
      { status: 500 }
    )
  }
}
