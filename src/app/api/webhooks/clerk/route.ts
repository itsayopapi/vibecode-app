import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

// This webhook fires when users sign up or update via Clerk
// Set up in Clerk dashboard → Webhooks → add your URL: /api/webhooks/clerk
// Events: user.created, user.updated

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

export async function POST(req: NextRequest) {
  try {
    const payload = await req.json()
    const { type, data } = payload

    if (type === 'user.created') {
      const { id, email_addresses, first_name, last_name, image_url } = data

      const email = email_addresses?.[0]?.email_address
      const name = [first_name, last_name].filter(Boolean).join(' ') || 'VibeCode User'

      const { error } = await supabaseAdmin.from('user_profiles').insert({
        clerk_id: id,
        name,
        email,
        avatar_url: image_url,
        plan: 'free',
        xp: 0,
        streak: 0,
        completed_lessons: [],
      })

      if (error) {
        console.error('Supabase insert error:', error)
        return NextResponse.json({ error: 'DB error' }, { status: 500 })
      }
    }

    if (type === 'user.updated') {
      const { id, email_addresses, first_name, last_name, image_url } = data
      const email = email_addresses?.[0]?.email_address
      const name = [first_name, last_name].filter(Boolean).join(' ')

      const { error } = await supabaseAdmin
        .from('user_profiles')
        .update({ name, email, avatar_url: image_url })
        .eq('clerk_id', id)

      if (error) {
        console.error('Supabase update error:', error)
        return NextResponse.json({ error: 'DB error' }, { status: 500 })
      }
    }

    return NextResponse.json({ received: true })
  } catch (err) {
    console.error('Webhook error:', err)
    return NextResponse.json({ error: 'Webhook failed' }, { status: 400 })
  }
}
