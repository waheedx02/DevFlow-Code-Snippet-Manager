# DevFlow (AGENTS.md)

## Stack
- Next.js 16 App Router, React 19, TypeScript (strict), Tailwind v4
- Auth: Clerk (`@clerk/nextjs`) — middleware in `proxy.ts` protects routes under `/dashboard` via `clerkMiddleware().protect()`; auth routes under `app/(auth)/*`, OAuth callback `app/s/callback/`
- DB: Postgres + Prisma 7 (`@prisma/adapter-pg`, `pg`). Prisma client generated to `lib/generated/prisma/` (committed). Schema: `prisma/schema.prisma`
- Highlighting: `shiki` via `lib/highlight.ts` + `lib/languages.ts`

## Commands
- Install: `npm install` (runs `postinstall` → `prisma generate`)
- Dev: `npm run dev` (Next dev server)
- Build: `npm run build`
- Start: `npm run start`
- Lint: `npm run lint` (ESLint 9 flat config `eslint.config.mjs`)

## Prisma
- Config: `prisma.config.ts` loads `dotenv/config` and uses `DIRECT_URL` for datasource.
- Schema: `prisma/schema.prisma` — model `Snippet` (cuid id, `authorId` = Clerk userId, title/description/language/code, timestamps, index `[authorId, createdAt]`). No public/share fields in current schema.
- Client: `lib/prisma.ts` uses `PrismaPg` adapter with `process.env.DATABASE_URL` (pooled) and global singleton in dev.
- Generated client output is committed under `lib/generated/prisma/` — do **not** delete/regenerate blindly in ways that break imports; `postinstall` regenerates.
- Migrations: `prisma/migrations/` present. Use Prisma CLI as needed, but note `prisma validate/migrate status` require env vars (see below).

## Environment
Required (from `.env.local`): `DATABASE_URL`, `DIRECT_URL`, `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY`, `NEXT_PUBLIC_CLERK_SIGN_IN_URL`, `NEXT_PUBLIC_CLERK_SIGN_UP_URL`, `NEXT_PUBLIC_CLERK_SIGN_IN_FORCE_REDIRECT_URL`, `NEXT_PUBLIC_CLERK_SIGN_UP_FORCE_REDIRECT_URL`. `prisma.config.ts` reads `DIRECT_URL`; runtime Prisma uses `DATABASE_URL`.

## Architecture notes (non-obvious)
- All snippet data is **user-scoped by `authorId` (Clerk userId)**. Server actions in `app/actions/snippet-action.ts` use `auth()` and enforce scoping with `findFirst`/`deleteMany`/`updateMany` (never trust raw ids). 
- **Snippet limit**: `lib/limits.ts` → `MAX_SNIPPETS_PER_USER = 3`. Enforced in `createSnippet()` and in `app/dashboard/add/page.tsx` (server checks count; also `getSnippetCount()` used by UI).
- **Search/filter**: `getAllSnippets` does case-insensitive OR search on `title`/`description` and filters by `language`; results capped at 100. `SnippetsToolbar` does client-side URL updates with debounce.
- **Highlighting**: cards show first 300 chars highlighted via `highlightSnippet` (shiki github-dark). Detail pages highlight full code. Unknown languages fall back gracefully via `getLanguageMeta()`.
- **Routing quirks**: Dashboard pages use `export const dynamic = "force-dynamic"` in places (`app/dashboard/page.tsx`, `app/dashboard/my-snippets/page.tsx`, `app/dashboard/add/page.tsx`). `app/dashboard/add/page.tsx` calls `unstable_noStore()`. 
- **Clerk middleware**: `proxy.ts` protects only `/dashboard` paths; matcher includes API/trpc and `__clerk/(.*)`. `frontendApiProxy.enabled` only in production.
- **UI details**: `app/layout.tsx` wraps with `ClerkProvider` + `Providers` (bprogress). Dashboard uses client layout with sidebar/breadcrumbs. Copy uses `navigator.clipboard` in client components.

## Gotchas
- **Lint currently has errors/warnings** (as of repo state): `SnippetUsageBadge.tsx` has `react-hooks/set-state-in-effect` error (setState in useEffect), `UserMenu.tsx` uses `any` in places and `<img>` warnings, `app/dashboard/add/page.tsx` has unescaped quote. TypeScript compiles cleanly in general but lint may fail.
- **Prisma env coupling**: `prisma validate`/`prisma migrate status` fail without `DIRECT_URL` set (due to `prisma.config.ts`). Runtime uses `DATABASE_URL`.
- **Generated Prisma client is committed** under `lib/generated/prisma/` — be careful not to break its import paths.
- **Dangerous HTML**: snippet code is rendered via `dangerouslySetInnerHTML` in `SnippetCard` and `app/dashboard/snippet/[id]/page.tsx` (from Shiki output). Only render trusted/highlighted output.
- **Clerk redirects**: sign-in/sign-up use `finalize()` with custom navigate logic; OAuth callback handled at `app/s/callback/page.tsx`.
