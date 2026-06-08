---
name: Deploying the api-server Express app to Vercel
description: How this Replit pnpm-monorepo Express artifact is adapted to deploy as a Vercel serverless function.
---

The `artifacts/api-server` Express app deploys on Vercel via a self-contained esbuild
bundle, NOT Vercel's native monorepo/function detection.

**Rule:** keep the Replit path (`build.mjs` → `dist/index.mjs`, `src/index.ts` with `app.listen`)
and the Vercel path (`build-vercel.mjs` → `api/[...path].mjs`, `src/vercel.ts` exporting the
app as default handler) fully separate. Never merge them.

**Why each choice was made:**
- **Self-contained esbuild bundle:** the workspace libs (`@workspace/api-zod`, `@workspace/db`)
  export raw TS (`./src/index.ts`, no build step) and use a custom `workspace` TS condition.
  Vercel's native function bundler can't reliably resolve that, so esbuild inlines everything
  into one file and Vercel never has to touch the pnpm workspace.
- **Catch-all filename `api/[...path].mjs` (not `api/index.mjs` + rewrite):** a global rewrite to
  `/api/index` risks Express seeing the destination path instead of the original `/api/healthz`.
  The catch-all function guarantees Vercel passes the ORIGINAL url through, so `app.use("/api", router)`
  matches. No `rewrites` needed — filesystem routing sends `/api/*` to the function and `/` to the static page.
- **esbuild-plugin-pino is omitted on the Vercel build (it IS used on Replit):** `logger.ts` only enables
  the pino-pretty transport when `NODE_ENV !== "production"`. Vercel runs production, so no worker threads
  spawn; dropping the plugin keeps `/api` to a single function file (no sibling worker `.mjs` files that
  Vercel would mistake for extra functions).

**Vercel dashboard settings (must be set by the user, not in code):** Root Directory =
`artifacts/api-server`; framework preset = Other. `vercel.json` there sets `buildCommand` +
`outputDirectory: public`. The generated `api/` dir is gitignored — Vercel regenerates it during build.

**How to apply:** if new runtime deps are added, re-check the esbuild `external` list in `build-vercel.mjs`.
If a route ever needs the DB, Vercel will then need `DATABASE_URL` (currently the app only imports api-zod, so it doesn't).
