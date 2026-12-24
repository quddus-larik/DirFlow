---
name: dirflow
description: >-
  Strictly align, convert, or organize JavaScript, TypeScript, and Vanilla web
  codebases around directory structures, folder layouts, naming conventions, path
  aliases, and framework architecture. Use whenever creating files, adding
  routes/components/hooks/services/endpoints/modules, moving or refactoring
  code, OR when asked to change/convert an existing folder structure to another
  structure and organize files (e.g., flat to feature-based, feature-based to
  component-based, MVC/layer to domain/module-based, or into FSD/atomic design)
  inside any JS/TS/Vanilla repo—including React + Vite, Next.js (App Router &
  Pages Router), Astro, NestJS, Express, Fastify, Hono, Vue, Nuxt, SvelteKit,
  and monorepos.
---

# DirFlow — Codebase-First Structure Alignment (JS / TS / Vanilla)

Write code that looks like it was authored by the team that built the repository.
Before creating or modifying files, inspect the real directory tree, framework
conventions, and neighboring files so every new file lands in the right folder,
uses the right name, and follows the project's import and boundary rules.

## Scope

This skill applies **only** to JavaScript, TypeScript, and Vanilla web codebases
(`.js`, `.mjs`, `.cjs`, `.ts`, `.mts`, `.cts`, `.jsx`, `.tsx`, `.astro`, `.vue`,
`.svelte`, `.html`, `.css`).

- If the target project or directory uses another ecosystem (Python, Go, Rust,
  Java, C#, etc.) with no JS/TS files involved in the task, step aside and do
  not apply these JS/TS rules.
- In polyglot monorepos, apply this skill only within JS/TS/Vanilla packages.

## Workflow

### 1. Inspect the codebase before writing code

Do not assume a default structure like `src/components/` or `src/utils/`—real
repositories often use `src/features/`, `app/`, `modules/`, `packages/`, or
custom aliases. Inspect first:

- **Preferred (when Node.js is available):** Run the read-only inspector script:
  ```bash
  node <skill-dir>/scripts/inspect-structure.mjs .
  ```
  (Replace `.` with the target workspace or package path. It prints language,
  module type, framework signals, workspace layout, path aliases, naming
  patterns, barrel usage, test layout, and a filtered directory tree.)
- **Manual fallback (if scripts cannot be run):** Check:
  1. Root configs: `package.json`, `tsconfig.json` / `jsconfig.json`, workspace
     files (`pnpm-workspace.yaml`, `turbo.json`, `nx.json`), and framework
     configs (`next.config.*`, `vite.config.*`, `astro.config.*`,
     `nest-cli.json`, `nuxt.config.*`, `svelte.config.*`).
  2. Directory tree (3–4 levels deep, ignoring `node_modules`, `.git`, `dist`,
     `build`, `.next`, `.nuxt`, `.svelte-kit`, `.astro`, `coverage`, `out`).
  3. At least 1–2 existing neighbor files in the same area you will touch.

### 2. Load only the matching reference guide(s)

Read only the reference file(s) relevant to the detected stack—skip the rest
to keep context lean:

| Detected stack / pattern | Read |
| :--- | :--- |
| Next.js (App Router, Pages Router, or Hybrid) | [references/nextjs.md](./references/nextjs.md) |
| Astro.js | [references/astro.md](./references/astro.md) |
| Vanilla JS/TS, React + Vite, Vue, Nuxt, SvelteKit | [references/vanilla-and-frontend.md](./references/vanilla-and-frontend.md) |
| NestJS, Express.js, Fastify, Hono | [references/backend.md](./references/backend.md) |
| Feature-based, component-based, FSD, atomic design, MVC/layers, domain modules, monorepos, barrels/aliases | [references/architecture-patterns.md](./references/architecture-patterns.md) |

For full-stack repos or monorepos, read the specific reference for the package
you are editing plus `architecture-patterns.md` if it uses a structured
architecture.

### 3. Capture the local convention profile

Before planning edits, verify these concrete details from the actual files:

- **Source root:** `src/`, `app/`, `packages/<name>/src/`, or repo root.
- **Architecture pattern:** feature-based, component-based, domain/module-based,
  layer/MVC, FSD, atomic design, or flat/vanilla.
- **File & folder naming:** `kebab-case`, `PascalCase`, `camelCase`, suffixes
  (`.service.ts`, `.controller.ts`, `.test.tsx`, `.module.css`, `.astro`), and
  folder-per-component vs flat files.
- **Module system & language:** TypeScript vs JavaScript, ESM (`"type": "module"`)
  vs CommonJS (`require`/`module.exports`).
- **Import style & aliases:** path aliases (`@/*`, `~/*`, `#/*`), relative
  imports, file extension requirements (e.g., `.js` in TS ESM / NodeNext).
- **Exports & barrels:** named vs default exports; whether folders expose an
  `index.ts` / `index.js` barrel file that consumers import from.
- **Co-location:** where types, hooks, styles, schemas, and tests live relative
  to implementation files.
- **Framework boundaries:** e.g., Next.js `'use client'` vs Server Components,
  Astro `.astro` vs hydrated islands, SvelteKit `$lib/server`, NestJS `@Module`
  registration.

### 4. Plan exact file placement before editing

Map every file you will create or modify to a verified location inside the
existing tree, and state that placement briefly in your plan/response:

```text
Planned placement (detected: <framework> / <pattern>)
- Create: <exact/path/matching/neighbors>   (mirrors <existing/neighbor>)
- Update: <exact/path/to/barrel-or-module>  (registers/exports new unit)
```

Mirror existing neighbors for structure, exports, error handling, validation,
and test placement instead of inventing parallel folders (for example, do not
create `src/helpers/` if `src/utils/` already exists, or `src/views/` if
`src/pages/` already exists).

### 5. Handle conflicts, mixed structures, and empty repos strictly

Follow the detected repository structure strictly by default:

- **Single clear convention:** Place all new code inside it and mirror its
  naming, aliases, and exports.
- **User request conflicts with detected structure** (e.g., asking for a new
  `src/services/auth.ts` in a repo that puts services in
  `src/features/auth/api/`): **pause and briefly confirm** before deviating—show
  where the repo currently puts equivalent files and ask whether to follow the
  existing convention or create the requested path anyway.
- **Explicit restructure / convert / organize request** (e.g., "change this
  structure to feature-based", "convert feature-based to component-based",
  "switch from MVC to domain modules", "organize these messy files"): switch to
  **Restructure & Organize Mode** below and convert the existing structure to
  the requested target structure—do **not** refuse or keep the old structure.
- **Mixed / transitional structure** (e.g., legacy `pages/` plus new `app/`, or
  both `components/` and `features/`): follow the pattern used by the nearest
  active neighbors or newer files; if genuinely ambiguous, briefly confirm
  which convention to target before generating multiple files.
- **Empty or brand-new repo (no established layout yet):** do not silently dump
  an arbitrary complex architecture. Propose 1–2 concise layout options tailored
  to the chosen JS/TS framework (e.g., feature-based vs component/layer-based)
  and confirm before scaffolding.

### Restructure & Organize Mode (change existing structure → target structure)

Use this mode whenever the user asks to change an existing folder structure into
another structure (in **any** direction: feature-based ↔ component-based ↔
layer/MVC ↔ domain/module-based ↔ FSD ↔ atomic design) or to organize scattered
files cleanly:

1. **Read** [references/architecture-patterns.md](./references/architecture-patterns.md)
   (especially §9 Converting & Organizing Structures) plus the matching
   framework reference so framework-mandated directories stay intact.
2. **Preserve framework entry points:** Keep file-based routing and required
   framework files where the framework expects them (e.g., Next.js `app/`/`pages/`,
   Astro `src/pages/` & `src/content.config.ts`, SvelteKit `src/routes/`, Nuxt
   `pages/`/`server/`, NestJS `src/main.ts` & `src/app.module.ts`). Move and
   organize the domain UI, hooks, API calls, services, DTOs, types, tests, and
   helpers into the requested target structure, keeping route files as thin
   wrappers.
3. **Classify and organize every file:** Inspect imports/consumers first, build
   a concise `old/path -> new/path` move map, group related files together
   consistently (matching naming casing, suffixes, and colocated vs grouped
   tests), and separate truly shared code (used by 2+ areas) from local code.
   - If the user already specified the target structure clearly, proceed with
     converting and organizing the files directly (show the move map briefly so
     the change is easy to review).
   - Only pause to confirm if the target structure is unspecified or a specific
     domain boundary is genuinely ambiguous.
4. **Move safely and update every reference:** Use `git mv` when inside a git
   repo (if possible) to preserve history. Update all relative imports, path
   aliases, barrel `index.ts`/`index.js` files, framework registrations
   (NestJS `@Module`, Express/Fastify/Hono router mounts, workspace `exports`),
   and test imports. Delete emptied old directories and avoid leaving duplicate
   or stray files behind.
5. **Verify zero broken links:** Search for stale imports pointing at old
   paths, check target architecture boundaries (no circular imports or forbidden
   layer imports), and run typecheck/lint/build/test commands if available.

### 6. Verify before finishing

After making changes:

1. Check that no stray or duplicate directories were introduced.
2. Confirm every new import uses the repo's alias/extension rules and respects
   layer/feature/server-client boundaries.
3. Confirm required registrations or barrels were updated (e.g., `index.ts`
   re-export, NestJS `@Module`, Express/Fastify/Hono router mount).
4. Run the project's existing typecheck/lint/build/test command if available
   and report any issue clearly.
