# Dev Quest - Gamified Full-Stack Web Dev Bootcamp

## Project Overview
A gamified web application that teaches full-stack web development through 5 levels of missions and boss challenges. Students progress by writing real code in an in-browser editor, earning XP, and unlocking new levels. Designed for non-traditional learners who learn best through hands-on challenges rather than reading.

## User Prompts

### Original Request (2026-03-06)
> Create a gamified full-stack web development bootcamp for a student who learns best through missions and challenges. Rules for the bootcamp: - Each level should teach a practical skill used in modern web development - Each level should contain missions, XP rewards, and a boss challenge - Missions should require the student to actually write or modify code - Difficulty should gradually increase - Focus on real-world skills used to build web applications. The student already uses AI tools like Claude for coding but wants to understand what they are building. Bootcamp structure: Level 1: JavaScript fundamentals, Level 2: APIs, Level 3: Databases, Level 4: Authentication, Level 5: Deployment. Each level should include: Learning goal, 5 missions, XP rewards, Boss challenge, Example code snippets, Real world explanation. I also want a way for the player to save their file or store their progress so that they can close it and come back to it later.

## Tech Stack
- **Framework**: Next.js 16 (App Router, TypeScript)
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Code Editor**: Monaco Editor (@monaco-editor/react)
- **Icons**: Lucide React
- **Database/Auth**: Supabase (PostgreSQL + Auth)
- **Package Manager**: npm

## Architecture
- **Frontend**: Next.js App Router with client-side rendering for interactive pages
- **Backend**: Supabase handles auth and database
- **Progress Saving**: Dual system — localStorage for instant offline saves + Supabase for cross-device sync when logged in
- **Code Validation**: Keyword-based validation (checks if required patterns appear in submitted code)

## Database Schema (Supabase)

### profiles
| Column | Type | Description |
|--------|------|-------------|
| id | UUID (PK, FK -> auth.users) | User ID |
| display_name | TEXT | Player name |
| total_xp | INTEGER | Accumulated XP |
| current_level | INTEGER | Highest unlocked level |
| created_at | TIMESTAMPTZ | |
| updated_at | TIMESTAMPTZ | Auto-updated via trigger |

### mission_progress
| Column | Type | Description |
|--------|------|-------------|
| id | UUID (PK) | |
| user_id | UUID (FK -> profiles) | |
| level_id | INTEGER | Level number (1-5) |
| mission_id | INTEGER | Mission number (1-5) |
| completed | BOOLEAN | |
| code_submission | TEXT | Student's code |
| xp_earned | INTEGER | |
| completed_at | TIMESTAMPTZ | |
| UNIQUE | (user_id, level_id, mission_id) | |

### boss_progress
| Column | Type | Description |
|--------|------|-------------|
| id | UUID (PK) | |
| user_id | UUID (FK -> profiles) | |
| level_id | INTEGER | |
| completed | BOOLEAN | |
| code_submission | TEXT | |
| xp_earned | INTEGER | |
| UNIQUE | (user_id, level_id) | |

All tables have RLS enabled. Users can only read/write their own data.
Auto-profile creation trigger on auth.users INSERT.

## Supabase Configuration
- **Project Ref**: tldxsbokckyvscqdcasz
- **Region**: West EU (Ireland)
- **Features Used**: Auth (email/password), Database (Postgres), RLS
- **Auth Trigger**: `handle_new_user()` auto-creates profile on signup

## Key Files & Folders
```
Bootcamp/dev-quest/
├── .env.local                          — Supabase URL + anon key
├── src/
│   ├── app/
│   │   ├── layout.tsx                  — Root layout (fonts, metadata)
│   │   ├── globals.css                 — Global styles (dark theme)
│   │   ├── page.tsx                    — Dashboard (level map, stats)
│   │   ├── auth/page.tsx               — Login/signup page
│   │   └── level/
│   │       └── [levelId]/
│   │           ├── page.tsx            — Level detail (missions list)
│   │           ├── boss/page.tsx       — Boss challenge page
│   │           └── mission/
│   │               └── [missionId]/
│   │                   └── page.tsx    — Mission page (editor + validation)
│   ├── components/
│   │   ├── CodeEditor.tsx              — Monaco editor wrapper
│   │   ├── LevelCard.tsx               — Level card for dashboard
│   │   ├── MissionCard.tsx             — Mission card for level view
│   │   ├── Navbar.tsx                  — Top nav with auth state
│   │   └── XPBar.tsx                   — Animated XP progress bar
│   ├── data/
│   │   └── levels.ts                   — All 5 levels, 25 missions, 5 bosses
│   └── lib/
│       ├── supabase.ts                 — Supabase client
│       ├── progress.ts                 — Progress load/save/sync logic
│       └── sounds.ts                   — Web Audio API sound effects (no external files)
└── supabase/
    └── migrations/
        └── 20260306120548_init_schema.sql — Full DB schema
```

## Environment Variables
- `NEXT_PUBLIC_SUPABASE_URL` — Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Supabase anonymous key

## Design Decisions
- **localStorage + Supabase dual save**: Students can play without signing up (localStorage), and sign up later to sync progress across devices
- **Keyword validation**: Simple but effective — checks if key patterns exist in code. No sandboxed execution needed, avoiding security risks
- **Sequential mission unlocking**: Each mission unlocks after the previous one, preventing students from skipping fundamentals
- **Monaco Editor**: Same editor as VS Code — gives students familiarity with real dev tools
- **No execution sandbox**: Code isn't actually run — validation is keyword-based. This is intentional to avoid XSS/injection risks
- **Reference links**: Each level links to official documentation (MDN, Supabase docs, etc.) so students can verify what they learn
- **Sound effects**: Web Audio API synthesized sounds (no external files) — success chime, fail buzz, boss defeat fanfare, button clicks
- **XSS-safe solution code**: All solution code uses createElement/textContent instead of innerHTML with user data

## Game Structure
- 5 Levels, 5 Missions each + 1 Boss per level
- 100 XP per mission, 500 XP per boss = 1000 XP per level
- 1000 XP per portfolio project (2000 XP for Level 5 capstone)
- Total: 5000 XP (missions + bosses) + 6000 XP (portfolio projects) = 11000 XP possible
- Levels unlock at: 0, 500, 1000, 1500, 2000 XP

## Ownership Training Layer
Each mission includes three sections:
1. **What Claude Can Help With** — things the AI can explain or show examples of
2. **What You Must Do Manually** — tasks the student must perform themselves (no copy-paste)
3. **What You Must Be Able to Explain** — concepts the student should understand and articulate

Goals: prevent passive AI usage, encourage real code interaction, train AI-assisted development skills.

## Portfolio Project Boss Challenges
Each level boss includes a standalone project the student must build and deploy:
- **Level 1**: Hacker Terminal Simulator (JS + DOM)
- **Level 2**: OSINT Dashboard (public API integration)
- **Level 3**: Profile Archive (Supabase CRUD)
- **Level 4**: Secure Console (auth + protected routes)
- **Level 5**: Social Engineering Trainer (full-stack capstone)

Students deploy their projects (e.g., to Vercel) and submit the live URL inside Dev Quest for bonus XP.

## Status
- All pages rendering correctly
- Code editor loading and accepting input
- Mission submission + validation working
- XP tracking and progress persistence (localStorage) working
- Auth page functional (Supabase email/password)
- Progress syncs to Supabase when logged in
- Sound effects on mission success/fail, boss defeat, button clicks
- Reference links (MDN, Supabase docs, etc.) on level, mission, and boss pages
- Content audited for accuracy — XSS patterns fixed, grammar corrected, mock APIs clarified
- Ownership training sections on all 25 missions
- Portfolio project challenges on all 5 boss levels with URL submission
- Project URLs stored in localStorage and Supabase (boss_progress.project_url)
- Build passes with zero errors
