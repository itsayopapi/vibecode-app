import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json()

    if (!email || !email.includes('@') || !email.includes('.')) {
      return NextResponse.json({ error: 'Please provide a valid email address.' }, { status: 400 })
    }

    const normalizedEmail = email.toLowerCase().trim()

    // ── Save to Notion ──────────────────────────────────────
    const notionRes = await fetch('https://api.notion.com/v1/pages', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.NOTION_TOKEN}`,
        'Content-Type': 'application/json',
        'Notion-Version': '2022-06-28',
      },
      body: JSON.stringify({
        parent: { database_id: process.env.NOTION_DATABASE_ID },
        properties: {
          Email: { email: normalizedEmail },
          Status: { select: { name: 'Waitlist' } },
        },
      }),
    })

    if (!notionRes.ok) {
      console.error('Notion error:', await notionRes.json())
    }

    // ── Send welcome email via Resend ───────────────────────
    const emailRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Ayo from VibeCode <hello@ayocreativedesigns.com>',
        to: normalizedEmail,
        subject: "You're on the VibeCode waitlist 🚀",
        html: `<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"></head>
<body style="margin:0;padding:0;background:#080810;font-family:'Segoe UI',sans-serif">
<table width="100%" cellpadding="0" cellspacing="0" style="padding:40px 20px">
  <tr><td align="center">
    <table width="560" cellpadding="0" cellspacing="0" style="background:#11111e;border-radius:16px;border:1px solid rgba(255,255,255,0.08);overflow:hidden;max-width:100%">
      <tr><td style="padding:28px 36px;border-bottom:1px solid rgba(255,255,255,0.06)">
        <span style="font-size:1.3rem;font-weight:800;color:#f0f0f8">vibe<span style="color:#c6f135">code</span></span>
      </td></tr>
      <tr><td style="padding:32px 36px">
        <p style="font-size:1.8rem;font-weight:800;color:#f0f0f8;margin:0 0 6px;letter-spacing:-0.03em">You're on the list 🎉</p>
        <p style="font-family:monospace;font-size:0.8rem;color:#c6f135;text-transform:uppercase;letter-spacing:0.1em;margin:0 0 20px">Beta Waitlist Confirmed</p>
        <p style="font-family:monospace;font-size:0.9rem;color:#9999b0;line-height:1.7;margin:0 0 14px">Hey — it's Ayo. I built VibeCode because I know what it feels like to want to learn to code and have no idea where to start.</p>
        <p style="font-family:monospace;font-size:0.9rem;color:#9999b0;line-height:1.7;margin:0 0 24px">VibeCode is the platform I wish existed when I started. No setup. No jargon. An AI that actually explains things.</p>
        <table width="100%" cellpadding="0" cellspacing="0" style="background:rgba(198,241,53,0.05);border:1px solid rgba(198,241,53,0.15);border-radius:10px;margin-bottom:24px">
          <tr><td style="padding:16px 20px">
            <p style="font-family:monospace;font-size:0.65rem;color:#c6f135;text-transform:uppercase;letter-spacing:0.1em;margin:0 0 10px">What happens next</p>
            <p style="font-family:monospace;font-size:0.8rem;color:#9999b0;line-height:1.6;margin:0">→ Early access before anyone else<br>→ First 500 signups get <strong style="color:#f0f0f8">Pro — free for life</strong><br>→ I'll personally email when we're ready</p>
          </td></tr>
        </table>
        <table cellpadding="0" cellspacing="0"><tr><td style="background:#c6f135;border-radius:100px;padding:10px 24px">
          <a href="${process.env.NEXT_PUBLIC_APP_URL || 'https://vibecode.dev'}" style="color:#080810;font-size:0.85rem;font-weight:800;text-decoration:none">View the site →</a>
        </td></tr></table>
      </td></tr>
      <tr><td style="padding:16px 36px;border-top:1px solid rgba(255,255,255,0.06)">
        <p style="font-family:monospace;font-size:0.65rem;color:#6b6b85;margin:0">You signed up at vibecode.dev · Built by Ayo with love</p>
      </td></tr>
    </table>
  </td></tr>
</table>
</body></html>`,
      }),
    })

    if (!emailRes.ok) {
      console.error('Resend error:', await emailRes.json())
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Waitlist error:', error)
    return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 500 })
  }
}
