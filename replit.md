# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

## Artifacts

### Vexor Esports (`artifacts/vexor-esports`)
- Full-immersive esports organization website for "Vexor Esports"
- React + Vite frontend at `/` with Three.js 3D backgrounds (WebGL with CSS fallback)
- Public sections: Hero, About, Teams/Rosters, Match Schedule, Training Facility, Achievements, Content Creators, Sponsors, Contact/Join Us, Footer
- Admin panel at `/admin` — protected by password (default: vexoradmin2025), full CRUD for Players, Matches, Achievements, Stats, Content Creators
- All data fetched from the API via generated hooks (`@workspace/api-client-react`)
- Framer Motion animations, Tailwind CSS, Orbitron + Inter fonts
- Admin auth stored in localStorage as token

### API Server (`artifacts/api-server`)
In-memory store (`src/store.ts`) with full CRUD endpoints:
- `POST /api/admin/login` — admin password auth, returns token
- `GET/POST /api/team` — player roster; `PUT/DELETE /api/team/:id`
- `GET/POST /api/matches` — match schedule; `PUT/DELETE /api/matches/:id`
- `GET/POST /api/achievements` — achievements; `PUT/DELETE /api/achievements/:id`
- `GET/POST /api/creators` — content creators; `PUT/DELETE /api/creators/:id`
- `POST /api/contact` — contact form submission
- `GET/PUT /api/stats` — org stats

## See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
