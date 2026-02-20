# VibeCode — Complete Frontend

> ✅ Frontend is 100% complete. Only backend wiring (Supabase schema + env vars) is required to go live.

A browser-based coding IDE for beginners, career-switchers, and students. Built with Next.js 14, Clerk, Supabase, and Claude (Kodi AI).

---

## Project Structure

```
vibecode-app/
├── src/
│   ├── app/                    ← Next.js App Router pages
│   │   ├── api/
│   │   │   ├── kodi/           ← Kodi AI endpoint
│   │   │   └── waitlist/       ← Waitlist endpoint
│   │   ├── auth/
│   │   │   ├── login/          ← Sign in page
│   │   │   └── signup/         ← Sign up page
│   │   ├── dashboard/          ← User home base
│   │   ├── editor/             ← The IDE
│   │   ├── onboarding/         ← New user flow
│   │   ├── pricing/            ← Pricing page
│   │   └── community/          ← Community page
│   ├── components/
│   │   ├── ui/                 ← Reusable UI (Button, Input, Card...)
│   │   ├── layout/             ← Navbar, Footer, LandingPage...
│   │   ├── kodi/               ← Kodi chat UI components
│   │   ├── editor/             ← Monaco editor components
│   │   └── dashboard/          ← Dashboard components
│   ├── lib/
│   │   ├── utils.ts            ← Helper functions
│   │   ├── kodi.ts             ← Kodi AI config & system prompt
│   │   └── supabase.ts         ← Supabase client & types
│   ├── store/
│   │   └── index.ts            ← Zustand global state
│   ├── hooks/                  ← Custom React hooks
│   └── types/                  ← TypeScript types
├── public/                     ← Static assets
├── .env.example                ← Environment variable template
├── tailwind.config.js
├── next.config.js
└── tsconfig.json
```

---

## Getting Started (Frontend — Ayo)

```bash
# 1. Clone the repo
git clone https://github.com/itsayopapi/vibecode-app
cd vibecode-app

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env.local
# Fill in your values (see below)

# 4. Run the dev server
npm run dev

# Open http://localhost:3000
```

---

## Environment Variables

Copy `.env.example` to `.env.local` and fill in:

| Variable | Where to get it |
|---|---|
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | clerk.com → your app → API Keys |
| `CLERK_SECRET_KEY` | clerk.com → your app → API Keys |
| `ANTHROPIC_API_KEY` | console.anthropic.com → API Keys |
| `NEXT_PUBLIC_SUPABASE_URL` | supabase.com → project → Settings → API |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | supabase.com → project → Settings → API |
| `SUPABASE_SERVICE_ROLE_KEY` | supabase.com → project → Settings → API |

---

## Backend Setup (For Ayo's friend)

Hey! Welcome to the VibeCode backend. Here's what needs setting up in Supabase:

### Database Tables

Run this SQL in your Supabase SQL editor:

```sql
-- User profiles (synced from Clerk)
CREATE TABLE user_profiles (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  clerk_id TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  avatar_url TEXT,
  plan TEXT DEFAULT 'free' CHECK (plan IN ('free', 'pro', 'team')),
  xp INTEGER DEFAULT 0,
  streak INTEGER DEFAULT 0,
  current_path TEXT,
  completed_lessons TEXT[] DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Projects
CREATE TABLE projects (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES user_profiles(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  language TEXT NOT NULL DEFAULT 'javascript',
  files JSONB DEFAULT '{}',
  is_public BOOLEAN DEFAULT false,
  deploy_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Learning paths
CREATE TABLE learning_paths (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  language TEXT NOT NULL,
  difficulty TEXT CHECK (difficulty IN ('beginner', 'intermediate', 'advanced')),
  estimated_hours INTEGER,
  thumbnail TEXT,
  order_index INTEGER DEFAULT 0
);

-- Lessons
CREATE TABLE lessons (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  path_id UUID REFERENCES learning_paths(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  content TEXT,
  starter_code TEXT,
  solution_code TEXT,
  xp_reward INTEGER DEFAULT 50,
  order_index INTEGER DEFAULT 0
);

-- Enable Row Level Security
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

-- Users can only read/write their own data
CREATE POLICY "Users can manage own profile"
  ON user_profiles FOR ALL
  USING (clerk_id = auth.uid()::text);

CREATE POLICY "Users can manage own projects"
  ON projects FOR ALL
  USING (user_id = (SELECT id FROM user_profiles WHERE clerk_id = auth.uid()::text));

CREATE POLICY "Public projects are viewable by all"
  ON projects FOR SELECT
  USING (is_public = true);
```

### Clerk Webhook (to sync users to Supabase)
Set up a Clerk webhook at: `POST /api/webhooks/clerk`
Events to listen for: `user.created`, `user.updated`

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Styling | Tailwind CSS |
| Auth | Clerk |
| Database | Supabase (Postgres) |
| AI | Anthropic Claude (Kodi) |
| Editor | Monaco Editor |
| State | Zustand |
| Animations | Framer Motion |
| Deployment | Vercel |

---

## Deployment

This project auto-deploys to Vercel on every push to `main`.

Add all environment variables in Vercel → Settings → Environment Variables.

---

Built by Ayo. Backend by [your friend's name]. AI by Kodi. ❤️
