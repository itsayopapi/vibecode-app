# VibeCode — Developer Guide

> Every file explained. Every decision documented. Easy to edit even if you haven't looked at it in months.

---

## What VibeCode Actually Is (Read This First)

VibeCode is a **community-first coding platform**. The four pillars, in order of importance:

1. **Community** — people learning together, sharing wins, asking questions, celebrating builds
2. **Curriculum** — very structured paths (lesson 1 → 2 → 3, locked in order), each lesson ends with a real project
3. **IDE** — a browser code editor that works instantly, no setup, tied to lesson challenges
4. **Kodi** — an AI tutor helper inside the editor. A tool, not the product.

The learn → build → share loop is the core experience:

```
Lesson → Build challenge in IDE → Share to community feed → XP + celebration → Next lesson
```

Kodi is not the main character. It sits quietly in the editor. You have to click "Ask Kodi" to open it.

---

## Project Status

| Layer                 | Status           | What's needed             |
| --------------------- | ---------------- | ------------------------- |
| Frontend — all pages | ✅ Complete      | Nothing                   |
| Auth (Clerk)          | ⚙️ Needs keys  | Add env vars to Vercel    |
| AI / Kodi (Claude)    | ⚙️ Needs key   | Add `ANTHROPIC_API_KEY` |
| Database (Supabase)   | ⚙️ Needs setup | Run SQL schema below      |
| Email (Resend)        | ✅ Live          | Already working           |
| Deployment (Vercel)   | ✅ Live          | Already deployed          |

---

## Full File Map

```
vibecode-app/
│
├── public/
│   └── favicon.svg                ← Browser tab icon (lime V on dark bg)
│
├── src/
│   ├── app/                       ← Every URL route lives here
│   │   │                            (folder name = URL path)
│   │   ├── page.tsx               ← / homepage
│   │   ├── layout.tsx             ← Wraps EVERY page (auth, fonts, metadata)
│   │   ├── globals.css            ← Global CSS (design tokens, animations)
│   │   ├── loading.tsx            ← Branded spinner between page loads
│   │   ├── error.tsx              ← Crash screen with "Try again" button
│   │   ├── not-found.tsx          ← 404 page
│   │   │
│   │   ├── auth/
│   │   │   ├── login/page.tsx     ← /auth/login — sign in
│   │   │   └── signup/page.tsx    ← /auth/signup — sign up (2-step: details → verify)
│   │   │
│   │   ├── sso-callback/page.tsx  ← Handles Google/GitHub OAuth redirect
│   │   ├── onboarding/page.tsx    ← /onboarding — new user setup (5 steps)
│   │   ├── dashboard/page.tsx     ← /dashboard — main hub
│   │   ├── editor/page.tsx        ← /editor — the IDE
│   │   ├── pricing/page.tsx       ← /pricing
│   │   ├── community/page.tsx     ← /community
│   │   ├── about/page.tsx         ← /about
│   │   ├── privacy/page.tsx       ← /privacy
│   │   └── terms/page.tsx         ← /terms
│   │
│   │   └── api/                   ← Backend — runs server-side on Vercel
│   │       ├── kodi/route.ts      ← POST — sends message to Claude, returns reply
│   │       ├── waitlist/route.ts  ← POST — saves email to Notion + sends welcome email
│   │       ├── user/route.ts      ← GET/PATCH — user profile from Supabase
│   │       ├── projects/
│   │       │   ├── route.ts       ← GET/POST — list or create projects
│   │       │   └── [id]/route.ts  ← GET/PATCH/DELETE — single project
│   │       ├── paths/route.ts     ← GET — learning paths + lessons
│   │       ├── onboarding/route.ts← POST — save chosen path after onboarding
│   │       └── webhooks/
│   │           └── clerk/route.ts ← POST — auto-creates Supabase user on signup
│   │
│   ├── components/                ← UI building blocks (no routing logic)
│   │   ├── ui/
│   │   │   └── Button.tsx         ← Reusable button (4 variants, loading state)
│   │   ├── layout/
│   │   │   ├── Navbar.tsx         ← Top nav on marketing pages
│   │   │   ├── LandingPage.tsx    ← Full homepage (hero, feed preview, how-it-works)
│   │   │   └── OnboardingFlow.tsx ← 5-step new user wizard
│   │   ├── dashboard/
│   │   │   └── DashboardLayout.tsx← Full dashboard (feed, learn, projects, community, settings)
│   │   ├── editor/
│   │   │   └── EditorLayout.tsx   ← Full IDE (lesson panel, Monaco, output, Kodi toggle)
│   │   └── kodi/
│   │       └── KodiPanel.tsx      ← Kodi AI chat sidebar (hidden by default)
│   │
│   ├── lib/                       ← Shared config and clients
│   │   ├── kodi.ts                ← Kodi's system prompt, modes, personality
│   │   ├── supabase.ts            ← Database client + TypeScript types
│   │   └── utils.ts               ← Helper functions (cn, formatDate, LANGUAGE_NAMES)
│   │
│   ├── store/index.ts             ← Global state (Zustand): Kodi, Editor, User
│   ├── hooks/index.ts             ← Data-fetching hooks (useProjects, useUserProfile)
│   ├── types/index.ts             ← Shared TypeScript types
│   └── middleware.ts              ← Auth guard — blocks /dashboard, /editor if logged out
│
├── .env.example                   ← Copy this to .env.local and fill in values
├── tailwind.config.js             ← Brand colors, fonts, animations
├── next.config.js                 ← Next.js config (Monaco, image domains)
├── package.json                   ← Dependencies + npm scripts
└── tsconfig.json                  ← TypeScript config (@/* path aliases)
```

---

## Every File — What It Does and When to Edit It

---

### `src/middleware.ts`

Runs on every request before anything renders. Checks if user is logged in. Redirects logged-out users away from protected pages.

**Edit when:** Adding a new page that requires login.

```ts
// Find this line and add your new route:
const isProtectedRoute = createRouteMatcher([
  '/dashboard(.*)',
  '/editor(.*)',
  '/your-new-page',  // ← add here
])
```

---

### `src/app/layout.tsx`

The single wrapper around every page on the site. Sets up Clerk (auth), loads fonts (Syne + DM Mono), adds toast notifications, sets HTML `<head>` metadata.

**Edit when:**

- Changing site title/description → edit the `metadata` object at the top
- Adding a global provider (analytics, etc.) → wrap it inside `<ClerkProvider>`
- Changing fonts → update the `next/font/google` imports

---

### `src/app/globals.css`

Global CSS applied everywhere. Defines custom CSS classes, the noise texture background, glass card effects, scroll animations, custom scrollbar.

**Edit when:**

- Adding a new reusable CSS class → add under `@layer components {}`
- Changing the base dark background color → edit `body { background: ... }`
- Adding a new animation → add `@keyframes` + `animation:` here

---

### `src/app/page.tsx`

The homepage (`/`). If you're logged in, redirects you to `/dashboard`. If logged out, shows `LandingPage`.

**Edit when:** Changing what logged-in users see at `/` (e.g. redirect to `/community` instead).

---

### `src/app/auth/signup/page.tsx`

The signup page (`/auth/signup`). Two steps: (1) enter name/email/password, (2) enter 6-digit email code. Also has Google and GitHub OAuth buttons.

**Edit when:**

- Changing the left panel design or copy
- Adding a new OAuth provider (e.g. Apple): add a button + `signIn.authenticateWithRedirect({ strategy: 'oauth_apple', ... })`
- Changing where new users land after signup: update `redirectUrlComplete`

---

### `src/app/auth/login/page.tsx`

The login page (`/auth/login`). Email+password login, OAuth, and a built-in "forgot password" flow that sends a Clerk reset email.

**Edit when:** Same reasons as signup. Design changes, new OAuth providers.

---

### `src/app/sso-callback/page.tsx`

A brief loading screen users hit after Google/GitHub OAuth. Calls Clerk's redirect handler, then sends new users to `/onboarding` or returning users to `/dashboard`.

**Edit when:** Changing the post-OAuth destination.

---

### `src/app/dashboard/page.tsx`

Thin wrapper — fetches the Clerk user and passes them to `DashboardLayout`. Minimal logic here.

**Edit when:** Adding server-side data fetching before the dashboard renders.

---

### `src/app/editor/page.tsx`

Thin wrapper — checks auth and renders `EditorLayout`. Can accept `?project=id` or `?lesson=n` query params.

**Edit when:** Adding logic to load a specific project or lesson from the URL.

---

### `src/app/pricing/page.tsx`

Full pricing page. Monthly/annual toggle, Free/Pro/Team plan cards, FAQ accordion. All content is hardcoded in arrays at the top.

**Edit when:**

- Changing prices → find `PLANS` array, update `monthly` and `annual` fields
- Adding/removing features → edit the `features` array inside each plan
- Adding FAQ questions → add to `FAQS` array

---

### `src/app/community/page.tsx`

Static community page showing channels, project showcase, upcoming events.

**Edit when:**

- Updating events → edit the `EVENTS` array
- Adding community projects → edit the `PROJECTS` array
- **Later:** Replace hardcoded data with real Supabase fetches

---

### `src/app/about/page.tsx`

Ayo's founder story, VibeCode values grid, product roadmap. All static.

**Edit when:** Updating the roadmap (`ROADMAP` array) or values (`VALUES` array) or founder copy.

---

### `src/app/privacy/page.tsx` and `src/app/terms/page.tsx`

Legal pages. Pure static content.

**Edit when:** Legal requirements change, or contact email changes.

---

## API Routes

> All API routes are server-side — they run on Vercel, not in the browser. Never put secrets in files that don't start with `src/app/api/`.

### `src/app/api/kodi/route.ts`

Receives a message from the Kodi panel, builds the full conversation history with Kodi's system prompt, calls the Anthropic Claude API, returns the reply.

**Requires:** `ANTHROPIC_API_KEY`

**Edit when:**

- Changing the AI model → edit `KODI_MODEL` in `src/lib/kodi.ts`
- Adding rate limiting → add logic before the `fetch` call
- Changing Kodi's personality → edit `src/lib/kodi.ts` (not this file)

---

### `src/app/api/waitlist/route.ts`

Takes an email, saves it to Notion, sends a welcome email via Resend.

**Requires:** `NOTION_TOKEN`, `NOTION_DATABASE_ID`, `RESEND_API_KEY` (all already set in Vercel)

**Edit when:**

- Changing welcome email design → edit the `html:` field (it's a big HTML string)
- Changing the "from" address → update `from:` field
- Collecting more fields → add them to the Notion page properties

---

### `src/app/api/user/route.ts`

- `GET /api/user` → returns the logged-in user's Supabase profile
- `PATCH /api/user` → updates allowed fields (XP, streak, path, completed lessons)

**Edit when:** Adding new user profile fields — add them to the `allowed` array so they can be updated.

---

### `src/app/api/projects/route.ts`

- `GET /api/projects` → all projects for current user
- `POST /api/projects` → create a project (enforces 3-project limit on free plan)

**Edit when:**

- Changing the free plan limit → find `>= 3` and change the number
- Adding new project fields → add to the `insert()` call

---

### `src/app/api/projects/[id]/route.ts`

- `GET /api/projects/:id` → fetch one project
- `PATCH /api/projects/:id` → update (used for auto-save)
- `DELETE /api/projects/:id` → delete

**Edit when:** Adding more updatable fields — add to the `allowed` array.

---

### `src/app/api/webhooks/clerk/route.ts`

Clerk calls this automatically when a user signs up. It creates a matching row in Supabase's `user_profiles` table — this is how auth and database stay in sync.

**Requires:** `SUPABASE_SERVICE_ROLE_KEY`, Clerk webhook configured in dashboard

**Edit when:** Adding new fields to `user_profiles` that should be set on signup.

---

## Components — Deep Dive

---

### `src/components/layout/LandingPage.tsx`

The full marketing homepage. Sections: nav, hero, community feed preview, how-it-works, features grid, testimonials, waitlist CTA, footer.

**Edit when:**

- Changing hero copy → find `<h1>` in the hero section
- Updating stats → find the stats array in the hero section
- Changing features → edit `PILLARS` array at the top
- Changing testimonials → edit `TESTIMONIALS` array
- Updating the live feed preview → edit `FEED_PREVIEW` array

**Note:** The feed preview is static/fake on the landing page. Real data is in the dashboard.

---

### `src/components/layout/OnboardingFlow.tsx`

5-step wizard for new users: Welcome → Experience → Goal → Pick a path → Done.

Uses Framer Motion for slide animations between steps.

**Edit when:**

- Adding a new step → add to `STEPS` array + add a `{step === 'newstep' && ...}` block
- Changing experience options → edit `EXPERIENCE_OPTIONS`
- Changing available paths → edit `PATHS`
- Saving to backend → uncomment the `fetch('/api/onboarding', ...)` line

---

### `src/components/dashboard/DashboardLayout.tsx`

The main dashboard. Five tabs in the sidebar: Home, Learn, Projects, Community, Settings.

**Home tab** — the community feed is front and centre:

- "Continue learning" card at the top (next lesson)
- Post composer (share a win/question/build)
- Scrollable community feed with likes + replies
- Right sidebar: who's online, XP leaderboard, your stats

**Learn tab** — very structured:

- Active path progress bar
- Lesson list locked in order (done ✓ → current → locked 🔒)
- Other paths grayed out until current path is done

**Projects tab** — your builds:

- Grid of project cards with Open + Deploy buttons
- New project button

**Community tab** — channels + live activity

**Settings tab** — account, preferences, plan, danger zone

**All data in this file is currently mock (hardcoded arrays).** Each array has a comment showing which Supabase table it should come from.

**Edit when:**

- Adding a new feed post type → add to `TAG` object + handle in the feed render
- Changing nav tabs → edit `NAV` array
- Replacing mock data with real data → use hooks from `src/hooks/index.ts`
- Changing leaderboard data → edit `LEADERBOARD` array (later: fetch from Supabase)

---

### `src/components/editor/EditorLayout.tsx`

The IDE. This is where users spend most of their time when doing lessons.

**Layout (left to right):**

1. **Lesson panel** (shows by default) — lesson title, objective, step-by-step checklist, hint, "Mark as done" button
2. **File tree** — create/switch files
3. **Monaco editor** — the actual code editor (same as VS Code)
4. **Output panel** (toggle) — runs JS in browser, shows HTML preview via iframe
5. **Kodi panel** (hidden by default) — only opens when you click "Ask Kodi"

**The lesson completion flow:**
Mark as done → XP toast animates in → XP toast fades → Share modal opens → User posts to community → Back to editor

**Edit when:**

- Changing the current lesson content → edit `CURRENT_LESSON` object at the top
- Adding a new language → add to `LANGUAGES` array + add starter code to `DEFAULT_CODE`
- Changing editor settings (font size, tab size) → find the `options` prop on `<MonacoEditor>`
- Making Kodi open by default → change `useState(false)` to `useState(true)` for `showKodi`
- Connecting auto-save → use `useAutoSave()` from `src/hooks/index.ts`

---

### `src/components/kodi/KodiPanel.tsx`

Kodi's chat UI. Hidden by default in the editor — you click "Ask Kodi" to open it.

**Kodi has 4 modes** (selector at the top of the panel):

- **Guide me** — hints before answers, Socratic method
- **Explain** — detailed explanations of concepts
- **Challenge me** — Kodi asks YOU questions instead
- **Review my code** — kind, thorough code review

**Edit when:**

- Adding a new quick prompt chip → edit `QUICK_PROMPTS` array
- Changing Kodi's personality → edit `src/lib/kodi.ts` (not this file)
- Adding a new mode → add to `MODES` array here + add corresponding instructions in `kodi.ts`
- Changing panel width → the `width` prop is passed from `EditorLayout` (default: 320px)

---

## Lib Files

---

### `src/lib/kodi.ts`

**The most important file for Kodi's behaviour.** Contains:

- `KODI_MODEL` — which Claude model to use (update here to use a newer model)
- `getKodiSystemPrompt(mode)` — the full system prompt. This text defines how Kodi teaches, what tone it uses, what it will/won't do
- `getRandomWelcome()` — random greeting messages when Kodi opens
- `shouldCelebrate(text)` — returns true if Kodi's response contains a win worth celebrating
- `type KodiMode` — the TypeScript type for the 4 learning modes

**Edit when:**

- Kodi is being too wordy → shorten the "keep responses concise" instructions
- Kodi is too vague → strengthen the mode-specific instructions
- Adding a new mode → add to `KodiMode` type + add a new case in `getKodiSystemPrompt`
- Changing the Claude model → update `KODI_MODEL` constant

---

### `src/lib/supabase.ts`

Creates the Supabase client and exports TypeScript types for all database tables.

**Edit when:**

- Adding a new table → add a new TypeScript type
- A table's columns change → update the corresponding type

---

### `src/lib/utils.ts`

Small helpers used everywhere:

| Function                | What it does                                                                                        |
| ----------------------- | --------------------------------------------------------------------------------------------------- |
| `cn(...classes)`      | Merges Tailwind classes safely. Always use this instead of template strings for conditional classes |
| `formatDate(date)`    | Turns a date into "Feb 20, 2026"                                                                    |
| `truncate(str, n)`    | Cuts long strings with "..."                                                                        |
| `getInitials(name)`   | "Ayo Adeyemi" → "AA"                                                                               |
| `LANGUAGE_NAMES`      | Maps `'javascript'` → `'JavaScript'`, etc.                                                     |
| `LANGUAGE_EXTENSIONS` | Maps `'javascript'` → `'.js'`, etc.                                                            |

**Edit when:** Adding a new helper used in 3+ components.

---

### `src/store/index.ts`

Global state using Zustand. Three stores:

**`useKodiStore`** — Kodi chat state

- `messages` — full chat history
- `mode` — current learning mode
- `isThinking` — whether Kodi is generating a response
- `addMessage(msg)`, `setMode(mode)`, `clearMessages()`, etc.

**`useEditorStore`** — Editor state (persisted to localStorage)

- `files` — array of open files with their content
- `activeFile` — currently selected tab
- `language`, `theme`, `fontSize`
- `output`, `isRunning`
- `updateFile(name, content)`, `addFile(file)`, `setActiveFile(name)`, etc.

**`useUserStore`** — User progress (persisted to localStorage)

- `xp`, `streak`, `completedLessons`, `currentPath`
- `addXP(amount)`, `setPath(path)`, `completeLesson(id)`, etc.

**Edit when:**

- Adding new state → add field + setter to the relevant store
- Adding a new persistent store → wrap with `persist()` middleware like `useEditorStore` does

---

### `src/hooks/index.ts`

Custom React hooks that wrap API calls. Use these in components instead of calling `fetch()` directly.

**`useProjects()`** — returns `{ projects, loading, error, createProject, updateProject, deleteProject }`

**`useUserProfile()`** — returns `{ profile, loading, updateProfile }`

**`useAutoSave(projectId, files, delay)`** — debounced auto-save to `/api/projects/:id`

**Edit when:** Adding new API calls — create a new hook here.

---

### `src/types/index.ts`

TypeScript types shared across 3+ files. Keeps types consistent.

**Edit when:** Adding new data shapes used in multiple files.

---

## Design System

All design tokens are in `tailwind.config.js`.

| Token                        | Value       | Use                                     |
| ---------------------------- | ----------- | --------------------------------------- |
| `bg-bg`                    | `#080810` | Page background                         |
| `bg-surface`               | `#11111e` | Sidebar, panels                         |
| `bg-card`                  | `#13131f` | Cards                                   |
| `text-muted`               | `#5a5a75` | Placeholder text                        |
| `text-muted2`              | `#9999b0` | Secondary text                          |
| `text-lime` or `bg-lime` | `#c6f135` | Primary brand color — CTAs, highlights |
| `text-blue-vc`             | `#4d9fff` | Secondary accent                        |
| `text-pink-vc`             | `#ff4d8f` | Danger, errors, third accent            |
| `font-syne`                | Syne        | Headings, bold labels                   |
| `font-mono`                | DM Mono     | Body, code, metadata                    |

**How to change the brand color:**
Open `tailwind.config.js`, find `lime: { DEFAULT: '#c6f135', ... }` and update the hex value. The whole site updates automatically.

---

## Common Tasks

**"I want to change what Kodi says"**
→ Open `src/lib/kodi.ts` → edit `getKodiSystemPrompt()`

**"I want to add a new page"**
→ Create `src/app/your-page/page.tsx` — Next.js auto-creates the route `/your-page`

**"I want to add a new tab to the dashboard"**
→ Open `DashboardLayout.tsx` → add to `NAV` array → add a `{tab === 'newtab' && (...)}` block

**"I want to change the pricing"**
→ Open `src/app/pricing/page.tsx` → edit the `PLANS` array at the top

**"I want to change the hero text"**
→ Open `src/components/layout/LandingPage.tsx` → find the `<h1>` in the hero section

**"I want to update what shows in the community feed"**
→ Open `DashboardLayout.tsx` → edit the `FEED` array at the top (temporary — later this comes from Supabase)

**"I want to make Kodi open by default in the editor"**
→ Open `EditorLayout.tsx` → find `const [showKodi, setShowKodi] = useState(false)` → change `false` to `true`

**"I want to make a lesson locked/unlocked"**
→ Open `DashboardLayout.tsx` → find `ALL_LESSONS` → change the `status` field: `'done' | 'current' | 'locked'`

**"Something crashed and I don't know why"**
→ Check Vercel → your project → Functions → Logs for server errors
→ Check browser DevTools → Console for client errors

**"A user signed up but they're not in Supabase"**
→ Check that the Clerk webhook is set up and pointing at `/api/webhooks/clerk`
→ Check Vercel → Functions → Logs for webhook errors

---

## Backend Checklist 

### 1. Supabase

Create a project at [supabase.com](https://supabase.com), then run this SQL in the SQL editor:

```sql
-- Users (synced from Clerk via webhook)
CREATE TABLE user_profiles (
  id              UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  clerk_id        TEXT UNIQUE NOT NULL,
  name            TEXT NOT NULL,
  email           TEXT UNIQUE NOT NULL,
  avatar_url      TEXT,
  plan            TEXT DEFAULT 'free' CHECK (plan IN ('free','pro','team')),
  xp              INTEGER DEFAULT 0,
  streak          INTEGER DEFAULT 0,
  current_path    TEXT,
  completed_lessons TEXT[] DEFAULT '{}',
  last_seen       TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at      TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Projects
CREATE TABLE projects (
  id          UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id     UUID REFERENCES user_profiles(id) ON DELETE CASCADE,
  name        TEXT NOT NULL,
  description TEXT,
  language    TEXT NOT NULL DEFAULT 'javascript',
  files       JSONB DEFAULT '{}',
  is_public   BOOLEAN DEFAULT false,
  deploy_url  TEXT,
  created_at  TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at  TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Learning paths
CREATE TABLE learning_paths (
  id               UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title            TEXT NOT NULL,
  description      TEXT,
  language         TEXT NOT NULL,
  difficulty       TEXT CHECK (difficulty IN ('beginner','intermediate','advanced')),
  estimated_hours  INTEGER,
  order_index      INTEGER DEFAULT 0
);

-- Lessons within paths
CREATE TABLE lessons (
  id           UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  path_id      UUID REFERENCES learning_paths(id) ON DELETE CASCADE,
  title        TEXT NOT NULL,
  description  TEXT,
  content      TEXT,
  starter_code TEXT,
  solution     TEXT,
  xp_reward    INTEGER DEFAULT 50,
  order_index  INTEGER DEFAULT 0
);

-- Community posts (feed)
CREATE TABLE community_posts (
  id         UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id    UUID REFERENCES user_profiles(id) ON DELETE CASCADE,
  type       TEXT CHECK (type IN ('win','question','build','milestone')),
  content    TEXT NOT NULL,
  code       TEXT,
  project_id UUID REFERENCES projects(id) ON DELETE SET NULL,
  likes      INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Row Level Security
ALTER TABLE user_profiles   ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects        ENABLE ROW LEVEL SECURITY;
ALTER TABLE community_posts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "own profile" ON user_profiles   FOR ALL USING (clerk_id = auth.uid()::text);
CREATE POLICY "own projects" ON projects       FOR ALL USING (user_id = (SELECT id FROM user_profiles WHERE clerk_id = auth.uid()::text));
CREATE POLICY "public projects" ON projects    FOR SELECT USING (is_public = true);
CREATE POLICY "own posts" ON community_posts   FOR ALL USING (user_id = (SELECT id FROM user_profiles WHERE clerk_id = auth.uid()::text));
CREATE POLICY "public posts" ON community_posts FOR SELECT USING (true);
```

Then copy: **Project URL**, **anon key**, **service_role key** (from Settings → API).

---

### 2. Clerk

1. Create account at [clerk.com](https://clerk.com)
2. Create application → name it "VibeCode"
3. Enable Google + GitHub sign-in providers
4. Copy **Publishable Key** + **Secret Key**
5. Go to Webhooks → Add endpoint:
   - URL: `https://your-vercel-url.vercel.app/api/webhooks/clerk`
   - Events: `user.created`, `user.updated`

---

### 3. Environment Variables (add all to Vercel)

| Variable                              | Where to get it                                      |
| ------------------------------------- | ---------------------------------------------------- |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Clerk dashboard → API Keys                          |
| `CLERK_SECRET_KEY`                  | Clerk dashboard → API Keys                          |
| `ANTHROPIC_API_KEY`                 | console.anthropic.com                                |
| `NEXT_PUBLIC_SUPABASE_URL`          | Supabase → Settings → API                          |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY`     | Supabase → Settings → API                          |
| `SUPABASE_SERVICE_ROLE_KEY`         | Supabase → Settings → API (keep secret)            |
| `NOTION_TOKEN`                      | ✅ Already set                                       |
| `NOTION_DATABASE_ID`                | ✅ Already set                                       |
| `RESEND_API_KEY`                    | ✅ Already set                                       |
| `NEXT_PUBLIC_APP_URL`               | Your Vercel URL, e.g.`https://vibecode.vercel.app` |

---

### 4. After Backend Is Live — Wire Real Data

These components use hardcoded mock data. Replace in this order:

- [ ] `DashboardLayout.tsx` → replace `FEED` array with real-time fetch from `community_posts`
- [ ] `DashboardLayout.tsx` → replace `ONLINE` with users where `last_seen > now - 10min`
- [ ] `DashboardLayout.tsx` → replace `LEADERBOARD` with `user_profiles` ordered by XP
- [ ] `DashboardLayout.tsx` → replace `NEXT_LESSON` with real join from user_profiles + lessons
- [ ] `DashboardLayout.tsx` → replace `MY_PROJECTS` with `useProjects()` hook
- [ ] `EditorLayout.tsx` → replace `CURRENT_LESSON` with fetch by lesson ID from URL
- [ ] `EditorLayout.tsx` → wire `useAutoSave()` to save files to projects table
- [ ] `community/page.tsx` → replace hardcoded events/projects with Supabase data

---

## How to Run Locally

```bash
# 1. Install dependencies
npm install

# 2. Set up environment variables
cp .env.example .env.local
# Open .env.local and fill in all values

# 3. Start dev server
npm run dev

# Open http://localhost:3000
```

---

*Built by Ayo. Backend by your friend. AI by Kodi. Docs by Claude. ❤️*
