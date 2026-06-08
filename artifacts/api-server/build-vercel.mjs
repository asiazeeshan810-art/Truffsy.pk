import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { build as esbuild } from "esbuild";
import { rm } from "node:fs/promises";

// Plugins/loaders may use `require` to resolve dependencies.
globalThis.require = createRequire(import.meta.url);

const artifactDir = path.dirname(fileURLToPath(import.meta.url));

// Produces a single, self-contained serverless function bundle for Vercel.
// Everything (express, pino, @workspace/* libs) is inlined so Vercel never has
// to resolve the pnpm workspace. In production pino uses no transport, so no
// worker threads are spawned and the esbuild-plugin-pino used by the Replit
// build (build.mjs) is intentionally omitted here to keep the /api directory
// to a single function file.
//
// The output file is a Vercel catch-all function: `api/[...path].mjs`. This
// makes Vercel route every `/api/*` request to this one function while passing
// the ORIGINAL url (e.g. `/api/healthz`) through to Express, so the existing
// `app.use("/api", router)` mount matches without any rewrite trickery.
async function buildVercel() {
  const outDir = path.resolve(artifactDir, "api");
  await rm(outDir, { recursive: true, force: true });

  await esbuild({
    entryPoints: { "[...path]": path.resolve(artifactDir, "src/vercel.ts") },
    platform: "node",
    bundle: true,
    format: "esm",
    outdir: outDir,
    outExtension: { ".js": ".mjs" },
    logLevel: "info",
    external: [
      "*.node",
      "sharp",
      "better-sqlite3",
      "sqlite3",
      "canvas",
      "bcrypt",
      "argon2",
      "fsevents",
      "re2",
      "pg-native",
    ],
    sourcemap: "linked",
    // Make sure cjs-only packages (e.g. express) keep working in the esm output.
    banner: {
      js: `import { createRequire as __bannerCrReq } from 'node:module';
import __bannerPath from 'node:path';
import __bannerUrl from 'node:url';

globalThis.require = __bannerCrReq(import.meta.url);
globalThis.__filename = __bannerUrl.fileURLToPath(import.meta.url);
globalThis.__dirname = __bannerPath.dirname(globalThis.__filename);
    `,
    },
  });
}

buildVercel().catch((err) => {
  console.error(err);
  process.exit(1);
});
