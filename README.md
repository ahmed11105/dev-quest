# Dev Quest

A gamified full-stack web development bootcamp that teaches modern web dev through missions, boss challenges, and XP progression. Built for learners who thrive on hands-on challenges rather than traditional reading.

## What It Does

Players progress through 5 levels, each teaching a core web development skill:

| Level | Topic | What You Learn |
|-------|-------|----------------|
| 1 | JavaScript Fundamentals | Variables, functions, arrays, objects, DOM manipulation |
| 2 | APIs | Fetch, async/await, error handling, data parsing |
| 3 | Databases | SQL basics, CRUD operations, schema design |
| 4 | Authentication | Password hashing, sessions, JWT, protected routes |
| 5 | Deployment | Environment variables, CI/CD, hosting, monitoring |

Each level contains:
- **5 missions** (100 XP each) — write real code in an in-browser Monaco editor
- **1 boss challenge** (500 XP) — a larger project combining the level's concepts
- **Reference links** — official documentation (MDN, Supabase docs, etc.) to verify what you learn

Total: 5,000 XP across 25 missions and 5 bosses.

## Tech Stack

- **Framework**: Next.js 16 (App Router, TypeScript)
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Code Editor**: Monaco Editor (same editor as VS Code)
- **Icons**: Lucide React
- **Database/Auth**: Supabase (PostgreSQL + Auth)
- **Sound Effects**: Web Audio API (synthesized, no external files)

## Getting Started

### Prerequisites

- Node.js 18+
- npm
- A Supabase project (free tier works)

### Setup

1. Clone the repo and install dependencies:

   ```bash
   cd dev-quest
   npm install
   ```

2. Create a `.env.local` file in the project root with your Supabase credentials:

   ```
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

   Get these values from your Supabase project dashboard under **Settings > API**.

3. Push the database schema to your Supabase project:

   ```bash
   supabase link --project-ref your_project_ref
   supabase db push
   ```

4. Start the dev server:

   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000).

## How It Works

### Progress System

- **Without an account**: Progress saves to localStorage. You can play the entire game without signing up.
- **With an account**: Progress syncs to Supabase. Sign up to save progress across devices. Any localStorage progress syncs automatically on login.

### Code Validation

Missions use keyword-based validation — the editor checks that your code contains the required patterns (function names, syntax, etc.). Code is not executed in a sandbox, which avoids security risks while still verifying you wrote the right thing.

### Sequential Unlocking

Each mission unlocks after completing the previous one. All 5 missions + the boss must be completed to advance to the next level.

### Sound Effects

Synthesized audio feedback using the Web Audio API:
- Success chime on mission completion
- Fail buzz on incorrect submission
- Boss defeat fanfare
- Button clicks

## Project Structure

```
dev-quest/
├── src/
│   ├── app/
│   │   ├── page.tsx                    — Dashboard (level map, stats, XP bar)
│   │   ├── auth/page.tsx               — Login / signup
│   │   └── level/[levelId]/
│   │       ├── page.tsx                — Level detail (mission list)
│   │       ├── boss/page.tsx           — Boss challenge
│   │       └── mission/[missionId]/
│   │           └── page.tsx            — Mission (editor + validation)
│   ├── components/
│   │   ├── CodeEditor.tsx              — Monaco editor wrapper
│   │   ├── LevelCard.tsx               — Level card for dashboard
│   │   ├── MissionCard.tsx             — Mission card for level view
│   │   ├── Navbar.tsx                  — Top nav with auth/admin controls
│   │   └── XPBar.tsx                   — Animated XP progress bar
│   ├── data/
│   │   └── levels.ts                   — All game content (levels, missions, bosses)
│   └── lib/
│       ├── supabase.ts                 — Supabase client
│       ├── progress.ts                 — Progress load/save/sync logic
│       └── sounds.ts                   — Web Audio API sound effects
├── supabase/
│   └── migrations/                     — Database schema (SQL)
├── PROJECT.md                          — Detailed project documentation
└── .env.local                          — Supabase credentials (not committed)
```

## Database Schema

Three tables in Supabase (all with Row Level Security):

- **profiles** — User ID, display name, total XP, current level
- **mission_progress** — Per-mission completion status, code submissions, XP earned
- **boss_progress** — Per-boss completion status, code submissions, XP earned

A database trigger automatically creates a profile when a new user signs up.

## Admin Mode

For testing purposes, log in with `admin` as the email and the admin password. Admin mode provides:

- **Player View** — Play normally like any student
- **Admin View** — All levels, missions, and bosses are unlocked with full XP

Admin state is stored in localStorage only (no database involvement).

## Deployment

The app is deployed on Vercel. To deploy your own instance:

```bash
npm run build
vercel --prod --yes
```

Set these environment variables on Vercel:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

If using Supabase Auth with email confirmation or OAuth, add your Vercel production URL to **Supabase Dashboard > Auth > URL Configuration > Redirect URLs**.

## License

This project is for educational use.
