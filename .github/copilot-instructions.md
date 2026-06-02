# FitTrack Pro — Copilot Instructions

A self-hosted, single-user PWA for personal health tracking (gym workouts, nutrition, meds/supplements).

## Project Structure

**Monorepo with two main workspaces:**
- `/api` — Express.js + TypeScript backend (port 3001)
- `/client` — React 19 + Vite + TypeScript frontend (PWA, TailwindCSS)

**Key environment:** Runs in Docker-compose with Ollama (local AI for calorie estimation from food photos).

## Build & Development Commands

### API (`/api`)
```bash
npm run dev      # tsx watch — dev server with auto-reload
npm run build    # tsc — transpile to dist/
npm start        # Run built JavaScript from dist/
```

### Client (`/client`)
```bash
npm run dev      # Vite dev server with HMR
npm run build    # tsc -b && vite build — typecheck + build to dist/
npm run lint     # ESLint check (no auto-fix)
npm run preview  # Preview production build locally
```

### Full Stack (Docker)
```bash
docker-compose up      # Starts API, web (Vite dev), and Ollama
docker-compose down
```

## Architecture

**API Layer:**
- Express server with session middleware (`express-session`)
- Database: better-sqlite3 (local file at `/data/fittrack.db`)
- File uploads: multer to `/data/uploads`
- Auth: bcrypt password hashing (no passport.js yet — stateless sessions planned)
- Endpoints: `/health` (Docker healthcheck), `/api/status` (test endpoint)

**Client Layer:**
- React Router for navigation (routes not yet implemented in scaffold)
- TailwindCSS for styling
- PWA support via `vite-plugin-pwa`
- Lucide icons for UI elements
- No state management library yet (React Context/Redux planned)

**Data Flow:**
- Client makes requests to `/api/*` endpoints on the API
- API manages database and session state
- Ollama runs as separate service for AI inference

## Key Conventions

### TypeScript Configuration
- **Strict mode enabled** across both API and client (`"strict": true`)
- **ESNext target** with module bundling appropriate to each environment
- Node APIs: `module: "nodenext"` (API)
- React: `jsx: "react-jsx"` (client), browser globals
- **No implicit index access** (`noUncheckedIndexedAccess`)
- **Exact optional properties** (`exactOptionalPropertyTypes`)

### Linting (Client Only)
- ESLint flat config (`eslint.config.js`)
- Plugins: TypeScript ESLint, React Hooks, React Refresh (for Vite HMR)
- Run `npm run lint` before committing; no auto-fix configured

### Code Organization
- **API**: Single `src/index.ts` for now (will grow; likely to split into routes/, middleware/, db/ later)
- **Client**: `src/App.tsx` entry point, assets in `src/assets/`, styling with TailwindCSS

### Dependencies
- **API**: Express 5.x, bcrypt, better-sqlite3, Drizzle ORM (installed but not yet used), multer, cors, dotenv
- **Client**: React 19, Vite 8, TypeScript 6, TailwindCSS 4, React Router 7, Lucide, PWA plugin
- **Dev**: tsx (for API dev), tsc (type checking)

## Environment & Docker

**API Dockerfile:**
- Node 20 Alpine
- Installs `python3 build tools` (required by better-sqlite3 native build)
- Runs `npm run dev` in container
- Exposes port 3001

**Client Dockerfile:**
- Node 20 Alpine
- Runs `npm run dev -- --host 0.0.0.0` for access from outside container
- Exposes port 80 (temp dev setup — will be multi-stage nginx in production)

**Environment Variables (from docker-compose.yml):**
```
API:
  - NODE_ENV: production (in compose; dev locally)
  - PORT: 3001
  - SESSION_SECRET: change in production
  - DB_PATH: /data/fittrack.db
  - UPLOADS_PATH: /data/uploads
  - OLLAMA_URL: http://ollama:11434

Web:
  - PORT: exposed via 8080:80 mapping (configurable)
```

## Workflow Tips

1. **Local development:** Run `npm run dev` in both `/api` and `/client` directories (two terminals), or use `docker-compose up`
2. **After changing package.json:** Run `npm install` in that workspace
3. **Type checking before commit:** Run `npm run build` (includes `tsc -b` in client)
4. **Linting before commit:** `cd client && npm run lint`
5. **Database:** better-sqlite3 is local file-based; migrations and schema not yet formalized (Drizzle pending setup)

## Important Notes

- **No tests configured yet** (unit/e2e frameworks not installed)
- **Session auth is basic** — password-only, no multi-user support planned
- **Ollama integration** is via HTTP request to `http://ollama:11434` (internal to docker-net)
- **PWA setup is scaffolded** — service worker config exists but not yet feature-complete
- **Tailwind v4 + @tailwindcss/vite** — no Tailwind config file needed; uses Vite plugin
