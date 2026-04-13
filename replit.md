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
- Sections: Hero, About, Teams/Rosters, Match Schedule, Training Facility, Achievements, Sponsors, Contact/Join Us, Footer
- All data fetched from the API via generated hooks (`@workspace/api-client-react`)
- Framer Motion animations, Tailwind CSS, Orbitron + Inter fonts

### API Server (`artifacts/api-server`)
Endpoints:
- `GET /api/team` — player roster (16 players across BGMI, Valorant, Free Fire, Pokémon Unite)
- `GET /api/matches` — match schedule with Live/Won/Lost/Upcoming statuses
- `GET /api/achievements` — trophy and achievement list
- `POST /api/contact` — contact form submission (logs to console)
- `GET /api/stats` — org stats (players, wins, years, rank)

## See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
