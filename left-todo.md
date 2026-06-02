# FitTrack Pro — Agent Handoff Document

> Pass this entire file to your IDE agent as context. It contains everything needed to continue Phase 1 development without reading the original conversation.

---

## 1. Project Overview

**FitTrack Pro** is a self-hosted, single-user PWA for personal health tracking. It runs entirely on a local server (Intel N100, 16 GB RAM) accessible via VPN. No cloud, no external accounts, no telemetry.

**Three core modules:**
- **Gym** — log workouts (exercises, sets, reps, weight, rest timers), track progressive overload, AI-suggested workout swaps
- **Nutrition** — log meals by photo (local AI estimates calories), track macros, daily surplus/deficit vs TDEE
- **Meds & Supplements** — schedule and log medications, creatine, pre-workout; Web Push reminders; compliance tracking

**Main dashboard** aggregates all three: today's calorie balance, recovery status (muscle group cooldown), supplement checklist, and a one-line AI insight.

---

## 2. Target Devices (Critical — affects all UI decisions)

| Device | Screen | CSS Width | Notes |
|---|---|---|---|
| Desktop browser | Any | ≥ 768px | Left sidebar nav |
| iPhone 13 Pro Max | 6.7" Super Retina | ~430px | Bottom nav, safe-area insets for notch |
| BlackBerry Q20 (Q25 Android mod) | 3.5", 720×720px | ~320px | Bottom nav, physical keyboard (no virtual KB), minimum touch target 48px |

**Minimum supported CSS width: 320px.** Every layout must work at 320px. The Blackberry is the hardest constraint — test everything at this width.

---

## 3. Complete Tech Stack

### Infrastructure
| Layer | Choice | Reason |
|---|---|---|
| Containerisation | Docker + Docker Compose | Single `docker-compose up` deployment |
| Reverse proxy / static server | Nginx (inside client container) | Serves React build + proxies `/api/*` to Express |
| Networking | Bridge network `fittrack-net` | Services talk by name; only port 8080 exposed |
| Data persistence | Named Docker volumes | `fittrack-data` (SQLite + uploads), `ollama-data` (model weights) |

### Backend (API)
| Layer | Choice |
|---|---|
| Runtime | Node.js 20 Alpine |
| Framework | Express 4 + TypeScript |
| Database | SQLite via `better-sqlite3` (sync, WAL mode, single file) |
| Auth | express-session (MemoryStore) + bcrypt PIN hash |
| File uploads | multer (food photos, stored in `/data/uploads`) |
| AI client | Custom Ollama HTTP wrapper (`src/lib/ollama.ts`) |

### Frontend (Client)
| Layer | Choice |
|---|---|
| Framework | React 18 + TypeScript |
| Build tool | Vite |
| PWA | vite-plugin-pwa (generateSW strategy, auto service worker) |
| Routing | React Router v6 |
| Styling | Tailwind CSS v3 (dark mode via `class`, default dark) |
| Icons | Lucide React |
| Fonts | Figtree (UI) + JetBrains Mono (numbers/stats) via Google Fonts |
| Offline queue | IndexedDB (custom wrapper in `src/lib/offline.ts`) |
| HTTP client | Native fetch wrapper (`src/lib/api.ts`, credentials: 'include') |

### Local AI (Ollama on N100)
| Model | Use | RAM | Notes |
|---|---|---|---|
| `llama3.2:3b` | Text reasoning, advice, recovery summaries | ~2 GB | Default loaded model |
| `llava:7b` (Q4_K_M) | Food photo calorie estimation (vision) | ~4.5 GB | Loaded on demand, unload llama first |
| `mistral:7b` (Q4_K_M) | Deep analysis fallback | ~4.5 GB | Optional, swap with llava |

**N100 constraint:** Never run two models simultaneously. The Ollama wrapper must unload before loading a different model. All AI calls are async with a 90s timeout. Queue requests — never fire concurrent AI calls.

---

## 4. Project Directory Structure

```
fittrack-pro/
├── docker-compose.yml          ✅ DONE
├── .env.example                ✅ DONE
├── FITTRACK_AGENT_HANDOFF.md   ✅ this file
│
├── api/                        Node.js Express API
│   ├── Dockerfile              ✅ DONE (dev: runs tsx watch)
│   ├── package.json            ⚠️  NEEDS UPDATES (see §6)
│   ├── tsconfig.json           ⚠️  NEEDS UPDATES (see §6)
│   └── src/
│       ├── index.ts            ❌ TODO — Express app entry point
│       ├── db/
│       │   ├── schema.ts       ❌ TODO — Raw SQL CREATE TABLE statements
│       │   ├── index.ts        ❌ TODO — DB singleton, init, pragmas
│       │   └── seed.ts         ❌ TODO — Exercise library (~60 exercises)
│       ├── middleware/
│       │   └── auth.ts         ❌ TODO — requireAuth middleware
│       ├── routes/
│       │   ├── auth.ts         ❌ TODO — PIN setup/login/logout/status
│       │   ├── profile.ts      ❌ TODO — GET/PUT /api/profile
│       │   ├── workouts.ts     ❌ TODO — Phase 1 stub + exercise library GET
│       │   ├── nutrition.ts    ❌ TODO — Phase 1 stub
│       │   ├── meds.ts         ❌ TODO — Phase 1 stub
│       │   ├── ai.ts           ❌ TODO — Phase 1 stub
│       │   └── dashboard.ts    ❌ TODO — Aggregated today summary
│       └── lib/
│           └── ollama.ts       ❌ TODO — Ollama HTTP client wrapper
│
└── client/                     React PWA
    ├── Dockerfile              ✅ DONE (dev: vite --host 0.0.0.0 --port 80)
    ├── nginx.conf              ❌ TODO — Static serve + /api proxy (prod)
    ├── package.json            ⚠️  NEEDS UPDATES (see §6)
    ├── tsconfig.json           (Vite default — OK as-is)
    ├── vite.config.ts          ❌ TODO — PWA plugin config
    ├── tailwind.config.js      ❌ TODO — Custom design tokens
    ├── postcss.config.js       ❌ TODO — autoprefixer
    ├── index.html              ❌ TODO — Google Fonts + viewport meta
    ├── public/
    │   ├── manifest.json       ❌ TODO — PWA manifest
    │   ├── icon.svg            ❌ TODO — App icon (SVG, dumbbell shape)
    │   └── icons/              (empty dir, created by user)
    └── src/
        ├── main.tsx            ❌ TODO — Entry, dark mode class, SW register
        ├── App.tsx             ❌ TODO — Router + AuthProvider + protected routes
        ├── index.css           ❌ TODO — Tailwind directives + safe-area vars
        ├── types/
        │   └── index.ts        ❌ TODO — Shared TypeScript interfaces
        ├── lib/
        │   ├── api.ts          ❌ TODO — Fetch wrapper (credentials: include)
        │   └── offline.ts      ❌ TODO — IndexedDB queue setup
        ├── contexts/
        │   └── AuthContext.tsx ❌ TODO — isAuthenticated, login, logout, pinExists
        ├── components/
        │   ├── Layout.tsx      ❌ TODO — Wraps pages, picks Sidebar vs BottomNav
        │   ├── BottomNav.tsx   ❌ TODO — Mobile nav (< 768px), 5 tabs
        │   ├── Sidebar.tsx     ❌ TODO — Desktop nav (≥ 768px), left panel
        │   ├── TopBar.tsx      ❌ TODO — Mobile page title bar
        │   └── PinLock.tsx     ❌ TODO — Full-screen PIN pad (create/enter)
        └── pages/
            ├── Dashboard.tsx   ❌ TODO — Fetches /api/dashboard/today, stat cards
            ├── Gym.tsx         ❌ TODO — Phase 1 placeholder UI
            ├── Nutrition.tsx   ❌ TODO — Phase 1 placeholder UI
            ├── Meds.tsx        ❌ TODO — Phase 1 placeholder UI
            └── Settings.tsx    ❌ TODO — Profile form (name, weight, height, goal, PIN change)
```

**Legend:** ✅ Done · ⚠️ Exists but needs changes · ❌ Must be created

---

## 5. Current State (What the User Has Done)

```bash
# User ran:
mkdir -p ./{api/src/{db,routes,middleware,lib},client/src/{components,pages,contexts,lib,types},client/public/icons}

# Client scaffolded with:
npm create vite@latest client -- --template react-ts

# API bootstrapped with:
cd api && npm init -y
npm install express better-sqlite3 dotenv cors
npm install -D typescript @types/node @types/express tsx drizzle-orm drizzle-kit
npx tsc --init
```

**Note on drizzle-orm/drizzle-kit:** These were installed by the user but the project uses **raw `better-sqlite3`** (not Drizzle ORM) for all database queries. Drizzle packages are present but unused — this is intentional. The simple sync API of better-sqlite3 is sufficient for a single-user app and avoids ORM complexity.

---

## 6. Required Dependency Fixes

### API — missing packages (run inside `api/`)
```bash
npm install express-session bcrypt multer
npm install -D @types/express-session @types/bcrypt @types/multer @types/cors @types/better-sqlite3
```

### API — `package.json` scripts block must be replaced with:
```json
{
  "scripts": {
    "dev": "tsx watch src/index.ts",
    "build": "tsc",
    "start": "node dist/index.js"
  }
}
```

### API — `tsconfig.json` must be replaced with:
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "CommonJS",
    "moduleResolution": "node",
    "lib": ["ES2020"],
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "sourceMap": true
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}
```

### Client — missing packages (run inside `client/`)
```bash
npm install react-router-dom lucide-react
npm install -D tailwindcss postcss autoprefixer vite-plugin-pwa
npx tailwindcss init -p
```

---

## 7. Auth Flow (PIN-based, single user)

```
First visit:
  GET /api/auth/status → { hasPin: false, isAuthenticated: false }
  Client shows "Create PIN" pad
  POST /api/auth/setup { pin: "1234" } → bcrypt hash stored in profile.pin_hash
  Session set → redirect to dashboard

Returning visit:
  GET /api/auth/status → { hasPin: true, isAuthenticated: false }
  Client shows "Enter PIN" pad
  POST /api/auth/login { pin: "1234" } → compare hash → session set
  Redirect to dashboard

Already authenticated:
  GET /api/auth/status → { hasPin: true, isAuthenticated: true }
  Client skips PIN screen → goes straight to dashboard

Logout:
  POST /api/auth/logout → session.destroy() → clearCookie → client shows PIN screen
```

**Session:** express-session with MemoryStore, httpOnly cookie `connect.sid`, 7-day maxAge. Sessions are lost on container restart (user must re-enter PIN). This is acceptable for a home server.

**PIN validation:** Must be exactly 4 digits (`/^\d{4}$/`). Bcrypt rounds: 10.

---

## 8. Database Schema (All Tables — Raw SQL for `better-sqlite3`)

All tables created via `db.exec()` on startup using `CREATE TABLE IF NOT EXISTS`.

```sql
-- Single user profile (always id=1)
CREATE TABLE IF NOT EXISTS profile (
  id INTEGER PRIMARY KEY DEFAULT 1,
  name TEXT NOT NULL DEFAULT 'User',
  pin_hash TEXT,
  weight_kg REAL,
  height_cm REAL,
  birth_date TEXT,
  sex TEXT CHECK(sex IN ('male','female','other')),
  goal TEXT CHECK(goal IN ('bulk','cut','maintain')) DEFAULT 'maintain',
  activity_level TEXT DEFAULT 'moderate',
  unit_system TEXT CHECK(unit_system IN ('metric','imperial')) DEFAULT 'metric',
  created_at TEXT DEFAULT (datetime('now')),
  updated_at TEXT DEFAULT (datetime('now'))
);

-- Weight / body composition history
CREATE TABLE IF NOT EXISTS body_stats (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  weight_kg REAL,
  body_fat_pct REAL,
  notes TEXT,
  logged_at TEXT DEFAULT (datetime('now'))
);

-- Exercise library (seeded on first boot)
CREATE TABLE IF NOT EXISTS exercises (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  muscle_group TEXT NOT NULL,   -- chest|back|legs|shoulders|biceps|triceps|core|cardio
  secondary_muscles TEXT,       -- JSON array string
  equipment TEXT,               -- barbell|dumbbell|machine|cable|bodyweight
  type TEXT DEFAULT 'strength', -- strength|cardio|mobility
  is_custom INTEGER DEFAULT 0,
  created_at TEXT DEFAULT (datetime('now'))
);

-- Named workout templates (e.g. "Push A", "Pull B", "Legs")
CREATE TABLE IF NOT EXISTS workout_templates (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  day_of_week INTEGER,          -- 0=Sun..6=Sat, NULL=unassigned
  notes TEXT,
  created_at TEXT DEFAULT (datetime('now'))
);

-- Exercises within a template
CREATE TABLE IF NOT EXISTS template_exercises (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  template_id INTEGER NOT NULL REFERENCES workout_templates(id) ON DELETE CASCADE,
  exercise_id INTEGER NOT NULL REFERENCES exercises(id),
  order_index INTEGER DEFAULT 0,
  target_sets INTEGER,
  target_reps TEXT,             -- "8-12" or "5"
  rest_seconds INTEGER DEFAULT 90
);

-- Actual workout sessions logged
CREATE TABLE IF NOT EXISTS workout_sessions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  template_id INTEGER REFERENCES workout_templates(id),
  name TEXT,
  started_at TEXT NOT NULL,
  ended_at TEXT,
  notes TEXT,
  perceived_effort INTEGER,     -- 1-10 RPE
  created_at TEXT DEFAULT (datetime('now'))
);

-- Individual sets within a session
CREATE TABLE IF NOT EXISTS session_sets (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  session_id INTEGER NOT NULL REFERENCES workout_sessions(id) ON DELETE CASCADE,
  exercise_id INTEGER NOT NULL REFERENCES exercises(id),
  set_number INTEGER NOT NULL,
  reps INTEGER,
  weight_kg REAL,
  duration_seconds INTEGER,     -- for cardio/timed sets
  rpe INTEGER,
  is_warmup INTEGER DEFAULT 0,
  logged_at TEXT DEFAULT (datetime('now'))
);

-- Food item library (grows as user logs meals)
CREATE TABLE IF NOT EXISTS food_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  brand TEXT,
  calories_per_100g REAL,
  protein_per_100g REAL,
  carbs_per_100g REAL,
  fat_per_100g REAL,
  fiber_per_100g REAL,
  is_ai_estimated INTEGER DEFAULT 0,
  created_at TEXT DEFAULT (datetime('now'))
);

-- Daily food log entries
CREATE TABLE IF NOT EXISTS food_logs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  food_item_id INTEGER REFERENCES food_items(id),
  meal_type TEXT DEFAULT 'snack', -- breakfast|lunch|dinner|snack|pre_workout|post_workout
  quantity_g REAL NOT NULL,
  calories REAL NOT NULL,
  protein REAL,
  carbs REAL,
  fat REAL,
  ai_raw_response TEXT,           -- raw LLaVA response for audit
  photo_filename TEXT,            -- stored in /data/uploads/
  logged_at TEXT DEFAULT (datetime('now'))
);

-- Medications / supplements registry
CREATE TABLE IF NOT EXISTS medications (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  type TEXT DEFAULT 'supplement', -- supplement|medication|vitamin
  dose_amount REAL,
  dose_unit TEXT DEFAULT 'mg',    -- mg|g|ml|IU|mcg|capsule
  color TEXT DEFAULT '#6366f1',   -- hex for UI badge
  notes TEXT,
  is_active INTEGER DEFAULT 1,
  created_at TEXT DEFAULT (datetime('now'))
);

-- When each med should be taken
CREATE TABLE IF NOT EXISTS med_schedules (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  medication_id INTEGER NOT NULL REFERENCES medications(id) ON DELETE CASCADE,
  timing TEXT NOT NULL,           -- morning|pre_workout|post_workout|evening|night
  days_of_week TEXT DEFAULT '1111111', -- 7-char bitmask Sun-Sat
  reminder_enabled INTEGER DEFAULT 0,
  created_at TEXT DEFAULT (datetime('now'))
);

-- Actual med takes/skips log
CREATE TABLE IF NOT EXISTS med_logs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  medication_id INTEGER NOT NULL REFERENCES medications(id),
  schedule_id INTEGER REFERENCES med_schedules(id),
  status TEXT DEFAULT 'taken',    -- taken|skipped
  notes TEXT,
  logged_at TEXT DEFAULT (datetime('now'))
);

-- AI-generated insights cache (avoid re-running same day)
CREATE TABLE IF NOT EXISTS ai_insights (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  type TEXT NOT NULL,             -- daily_summary|workout_suggestion|nutrition_advice|recovery
  content TEXT NOT NULL,
  date TEXT NOT NULL,             -- YYYY-MM-DD
  created_at TEXT DEFAULT (datetime('now'))
);
```

**SQLite pragmas to set on connection:**
```javascript
db.pragma('journal_mode = WAL')    // concurrent reads
db.pragma('foreign_keys = ON')
db.pragma('synchronous = NORMAL')  // safe + fast
```

---

## 9. API Routes Reference

All routes except `/health` and `/api/auth/*` require a valid session (`requireAuth` middleware returns 401 otherwise).

```
GET  /health                          — { ok: true, ts: number } — no auth

GET  /api/auth/status                 — { hasPin: bool, isAuthenticated: bool }
POST /api/auth/setup   { pin }        — creates PIN, starts session
POST /api/auth/login   { pin }        — validates PIN, starts session
POST /api/auth/logout                 — destroys session

GET  /api/profile                     — returns profile row (id=1)
PUT  /api/profile      { body }       — updates profile fields

GET  /api/workouts/exercises          — full exercise library (seeded)
GET  /api/workouts/templates          — user's workout templates
POST /api/workouts/templates          — create template
GET  /api/workouts/sessions           — recent sessions (last 30 days)
POST /api/workouts/sessions           — start new session
PUT  /api/workouts/sessions/:id       — update/end session
POST /api/workouts/sessions/:id/sets  — log a set
DELETE /api/workouts/sessions/:id/sets/:setId

GET  /api/nutrition/today             — today's food logs + totals
GET  /api/nutrition/logs              — paginated history
POST /api/nutrition/logs              — log a meal (manual or AI)
POST /api/nutrition/analyze           — send base64 photo → LLaVA → calorie estimate
DELETE /api/nutrition/logs/:id

GET  /api/meds                        — all medications with schedules
POST /api/meds                        — create medication
PUT  /api/meds/:id
DELETE /api/meds/:id
GET  /api/meds/today                  — today's schedule with taken/skipped status
POST /api/meds/logs                   — log take/skip
GET  /api/meds/compliance             — % taken last 7/30 days

GET  /api/ai/insight                  — today's cached AI tip (or generate if missing)
POST /api/ai/chat     { message }     — free-form AI conversation with user data context
GET  /api/ai/workout-suggestion       — AI suggests workout swap for today
GET  /api/ai/recovery                 — muscle group recovery status

GET  /api/dashboard/today             — aggregated: calories, workout, meds, recovery, aiTip
```

**Phase 1 implementation depth:**
- `auth.*` — **fully implemented**
- `profile.*` — **fully implemented**
- `workouts.exercises` GET — **fully implemented** (returns seeded library)
- `workouts.templates/sessions` — **stub** (returns empty arrays, accepts POST with 201)
- `nutrition.*` — **stub**
- `meds.*` — **stub**
- `ai.*` — **stub** (returns static placeholder text)
- `dashboard/today` — **partially real** (queries real tables, returns zeroes if empty)

---

## 10. UI Design System

### Color Tokens (Tailwind custom config)
```javascript
// tailwind.config.js — extend.colors
surface: {
  950: '#080c10',   // page background
  900: '#0e1419',   // card / panel background
  850: '#111a24',   // elevated surface
  800: '#16202e',   // input / control background
  750: '#1e2d3d',   // hover state
  700: '#243447',   // border (default)
  400: '#64748b',   // muted text
  200: '#cbd5e1',   // secondary text
  50:  '#f8fafc',   // primary text (light mode)
},
brand: {
  cyan:   '#22d3ee',   // primary action, active nav
  green:  '#22d96a',   // health / success / calories ok
  amber:  '#fb923c',   // calories / energy / warning
  purple: '#a78bfa',   // recovery / sleep
  red:    '#f87171',   // deficit / danger
},
```

### Typography
- **UI text:** `'Figtree'` (Google Fonts) — all labels, buttons, body
- **Numbers/stats:** `'JetBrains Mono'` (Google Fonts) — calorie counts, weights, percentages
- Load in `index.html` via `<link rel="preconnect">` + `<link rel="stylesheet">`

### Tailwind Animations to add
```javascript
keyframes: {
  shake:  { '0%,100%': { transform: 'translateX(0)' }, '20%,60%': { transform: 'translateX(-6px)' }, '40%,80%': { transform: 'translateX(6px)' } },
  fadeIn: { '0%': { opacity: '0', transform: 'translateY(4px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
},
animation: {
  shake:  'shake 0.45s ease-in-out',
  fadeIn: 'fadeIn 0.2s ease-out',
},
```

### Responsive Layout Rules
| Breakpoint | Layout |
|---|---|
| `< 768px` (mobile) | `TopBar` (h-12) + scrollable content + `BottomNav` (h-14) |
| `≥ 768px` (desktop) | `Sidebar` (w-56, fixed left) + scrollable content, no TopBar/BottomNav |

**iPhone safe area:** Bottom nav must use `padding-bottom: env(safe-area-inset-bottom)` to clear the home indicator.

**Blackberry Q20:** No safe-area insets needed. Physical keyboard never overlaps screen. At 320px CSS width, bottom nav has 5 items × 64px = 320px — exactly fits. Icon only if label text overflows. Test all pages at 320×500px viewport.

### Navigation Items (in order)
```
Route       Icon (Lucide)       Label
/           LayoutDashboard     Home
/gym        Dumbbell            Gym
/nutrition  Utensils            Food
/meds       Pill                Meds
/settings   Settings            Settings
```

Active state: `text-brand-cyan`. Inactive: `text-surface-400`.

---

## 11. Key Component Behaviours

### `PinLock.tsx`
- Full-screen dark overlay, centered
- Shows 4 dot indicators (filled = entered digit)
- Dial pad: 1–9, blank, 0, ⌫ (3×4 grid)
- **Create flow:** enter 4 digits → advance to confirm step → match → call `POST /api/auth/setup`
- **Login flow:** enter 4 digits → immediately call `POST /api/auth/login`
- Wrong PIN: `animate-shake` on dots, clear after 600ms
- No "Forgot PIN" — user resets by deleting the Docker volume

### `AuthContext.tsx`
```typescript
interface AuthContextType {
  isAuthenticated: boolean
  isLoading: boolean       // true while checking /api/auth/status on mount
  pinExists: boolean
  login: (pin: string, isSetup?: boolean) => Promise<boolean>
  logout: () => Promise<void>
}
```
- On mount: `GET /api/auth/status` → set state
- `login()` calls `/setup` or `/login` based on `isSetup` flag
- All protected routes wrapped in a check: if `isLoading` show spinner, if `!isAuthenticated` show `<PinLock />`

### `Dashboard.tsx`
Fetches `GET /api/dashboard/today` on mount. Shows these cards:
```
┌─────────────────────────────────┐
│ "Today" heading + date          │
├──────────────┬──────────────────┤
│ 🔥 Calories  │ 💪 Workout        │
│ font-mono    │ font-mono         │
│ 0 / 2400     │ Rest day / Done   │
├──────────────┴──────────────────┤
│ 💊 Supplements    0/0 taken      │
├─────────────────────────────────┤
│ 😴 Recovery       100%           │
├─────────────────────────────────┤
│ 🤖 AI Insight (full width)      │
│ "Set up profile to get tips..." │
└─────────────────────────────────┘
```
2-col grid on mobile (≥ 320px), 4-col on desktop.

---

## 12. Ollama Wrapper (`src/lib/ollama.ts`)

```typescript
// Pattern — implement this interface
interface OllamaClient {
  generate(model: string, prompt: string, options?: object): Promise<string>
  chat(model: string, messages: {role:string, content:string}[]): Promise<string>
  analyzeImage(model: string, prompt: string, imageBase64: string): Promise<string>
  listModels(): Promise<string[]>
  isModelLoaded(model: string): Promise<boolean>
}

// Base URL: process.env.OLLAMA_URL (default: http://ollama:11434)
// Endpoints used:
//   POST /api/generate          — text generation
//   POST /api/chat              — chat completion
//   GET  /api/tags              — list available models
// Timeout: 90_000ms
// On timeout: throw descriptive error (AI slow / model not loaded)
```

---

## 13. Development Phases (For Reference)

| Phase | What | Status |
|---|---|---|
| **1** | Foundation: Docker, API scaffold, DB schema, React PWA shell, PIN auth, nav | 🔄 **IN PROGRESS** |
| **2** | User profile, body stats, TDEE calculator | ⏳ Pending |
| **3** | Full gym module: workout library, session logger, rest timer, PR tracking | ⏳ Pending |
| **4** | Full nutrition module: food log, LLaVA photo analysis, macro dashboard | ⏳ Pending |
| **5** | Full meds module: schedules, one-tap log, Web Push reminders | ⏳ Pending |
| **6** | Full AI integration: Ollama wrapper, recovery model, workout swaps, AI chat | ⏳ Pending |
| **7** | Dashboard polish, PWA install prompts, data export, BB Q20 QA, dark/light toggle | ⏳ Pending |

---

## 14. First-Run Setup (After Docker Build)

```bash
# 1. Copy and configure env
cp .env.example .env
# Edit SESSION_SECRET to a long random string

# 2. Start all services
docker-compose up -d --build

# 3. Pull AI models (run once — downloads to ollama-data volume)
docker exec fittrack-ollama ollama pull llama3.2:3b
docker exec fittrack-ollama ollama pull llava:7b

# 4. Open the app
# http://localhost:8080   (or your server's LAN IP over VPN)
# First screen: Create PIN → Dashboard
```

---

## 15. What the Agent Should Build Next

The immediate task is to generate all `❌ TODO` files listed in §4. Write them in this order (each depends on the previous):

1. `api/src/db/schema.ts` — SQL string with all CREATE TABLE statements from §8
2. `api/src/db/seed.ts` — Insert ~60 exercises into the exercises table (see §8 for muscle groups)
3. `api/src/db/index.ts` — `initDB()` opens better-sqlite3, sets pragmas, runs schema, seeds if empty
4. `api/src/middleware/auth.ts` — `requireAuth`: check `req.session.authenticated`, else 401
5. `api/src/routes/auth.ts` — Full PIN auth logic (§7)
6. `api/src/routes/profile.ts` — GET/PUT profile row
7. `api/src/routes/dashboard.ts` — Aggregate query across all tables for today
8. `api/src/routes/workouts.ts` — GET exercises (real), all others stub
9. `api/src/routes/nutrition.ts` — Stubs returning correct empty shapes
10. `api/src/routes/meds.ts` — Stubs
11. `api/src/routes/ai.ts` — Stub returning static placeholder insight
12. `api/src/lib/ollama.ts` — HTTP client per §12
13. `api/src/index.ts` — Wire everything together (§9 route list)
14. `client/tailwind.config.js` — Design tokens from §10
15. `client/postcss.config.js` — `{ plugins: { tailwindcss: {}, autoprefixer: {} } }`
16. `client/vite.config.ts` — Vite + React + PWA plugin (generateSW)
17. `client/index.html` — Google Fonts preconnect, viewport meta, manifest link
18. `client/public/manifest.json` — PWA manifest (name, icons, theme_color #080c10)
19. `client/public/icon.svg` — Simple dumbbell SVG on dark background
20. `client/src/index.css` — Tailwind directives + safe-area CSS vars + dark class on html
21. `client/src/types/index.ts` — All shared TS interfaces (Profile, Exercise, DashboardData, etc.)
22. `client/src/lib/api.ts` — Fetch wrapper with credentials: include
23. `client/src/lib/offline.ts` — IndexedDB setup (queue store for offline gym logs)
24. `client/src/contexts/AuthContext.tsx` — Per §11
25. `client/src/components/PinLock.tsx` — Per §11
26. `client/src/components/BottomNav.tsx` — Per §10 nav items, mobile only
27. `client/src/components/Sidebar.tsx` — Desktop only, w-56
28. `client/src/components/TopBar.tsx` — Mobile only, shows page title
29. `client/src/components/Layout.tsx` — Composes TopBar + {Sidebar|BottomNav} + <Outlet>
30. `client/src/App.tsx` — BrowserRouter + AuthProvider + protected Routes
31. `client/src/main.tsx` — createRoot, dark mode class on <html>, SW registration
32. `client/src/pages/Dashboard.tsx` — Per §11 card layout
33. `client/src/pages/Gym.tsx` — Placeholder: "No workouts yet" + "Start Workout" CTA
34. `client/src/pages/Nutrition.tsx` — Placeholder: "No meals today" + "Log Meal" CTA
35. `client/src/pages/Meds.tsx` — Placeholder: "No supplements configured" + "Add" CTA
36. `client/src/pages/Settings.tsx` — Profile form fields: name, weight, height, dob, sex, goal, units + PIN change section
37. `client/nginx.conf` — `try_files $uri /index.html` + `location /api/ { proxy_pass http://api:3001; proxy_read_timeout 120s; }`

**Definition of done for Phase 1:**
- `docker-compose up --build` succeeds with no errors
- App loads at `http://localhost:8080`
- PIN create flow works end-to-end
- All 5 nav pages render without errors on 320px, 430px, and 1280px viewports
- Dashboard fetches from API and renders (even with empty data)
- Service worker registered (visible in DevTools → Application)
- "Add to Home Screen" prompt appears on iPhone and Android