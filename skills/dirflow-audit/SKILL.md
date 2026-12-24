---
name: dirflow-audit
description: >-
  Optimistically scan a JavaScript, TypeScript, or Vanilla web/app codebase
  (read-only) to explain its current folder structure in plain developer-friendly
  terms and recommend the preferred architecture for that specific app or
  website. Use whenever a developer asks to analyze, scan, audit, explain,
  understand, or review a codebase's directory structure, asks "what structure
  does this project use?", "is this folder structure good?", "how should I
  organize this app?", or wants onboarding documentation and practical
  structure recommendations for React + Vite, Next.js (App/Pages), Astro, Vue,
  Nuxt, SvelteKit, NestJS, Express, Fastify, Hono, Vanilla JS/TS, or monorepos.
---

# DirFlow Audit — Codebase Structure Scanner & Advisor

Scan a JS/TS/Vanilla codebase **read-only**, understand how it is organized
with an optimistic, pragmatic eye, explain it so any developer can navigate it
quickly, and recommend the **right-sized** structure for that app or website.

## Core Principles

- **Read-only by default:** Never create, move, rename, or delete project files
  during an audit. Only scan, analyze, and recommend.
- **Optimistic & pragmatic:** Highlight what the codebase already does well
  before flagging improvements. Recommend the *simplest* structure that keeps
  the app clear for developers—do **not** push enterprise architectures (like
  FSD or heavy layering) onto small apps.
- **Developer clarity first:** Frame every observation around how quickly a new
  developer can find routes, UI, business logic, API calls, types, and tests.

## Workflow

### 1. Run a fast, full scan

Scan the codebase structure first before forming opinions:

- **Preferred (when Node.js is available):** Run the bundled read-only scanner:
  ```bash
  node <skill-dir>/scripts/scan-codebase.mjs .
  ```
  (Replace `.` with the target repo or package path. It outputs stack signals,
  file counts, largest folders, entry points, aliases, naming distribution,
  barrels, tests, inconsistency signals, and a filtered directory tree.)
- **Manual fallback (if scripts cannot run):** Inspect:
  1. `package.json`, `tsconfig.json` / `jsconfig.json`, workspace files
     (`pnpm-workspace.yaml`, `turbo.json`, `nx.json`), and framework configs.
  2. Directory tree (3–5 levels deep, ignoring `node_modules`, `.git`, `dist`,
     `build`, `.next`, `.nuxt`, `.svelte-kit`, `.astro`, `coverage`, `out`).
  3. 2–3 representative files (entry point, one route/controller, one
     component/service) to confirm real conventions rather than guessing from
     folder names alone.

If the repo is a **monorepo**, scan the root first and then each active app or
package under `apps/*` / `packages/*` so you describe both workspace and
per-package structure.

If the project is **non-JS/TS** (e.g., Python, Go, Rust, Java), note briefly
that this skill's recommendations are tuned for JS/TS/Vanilla web apps and give
only a concise, neutral directory summary if helpful.

### 2. Estimate scale & load the recommendation guide

Read [references/structure-recommendations.md](./references/structure-recommendations.md)
and classify the project:

- **Detected framework(s) & runtime** (e.g., Next.js App Router, React + Vite,
  Astro, NestJS, Express ESM, Monorepo).
- **Detected current architecture** (flat, component-based, feature-based,
  layer/MVC, domain/module-based, FSD, atomic design, hybrid/mixed, or ad-hoc).
- **Project size tier** (based on JS/TS source file count, excluding configs):
  - **Small** (~1–20 source files)
  - **Medium** (~21–80 source files)
  - **Large** (80+ source files or multi-package monorepo)

### 3. Evaluate developer readability

Check the signals that matter most for developer comprehension:

1. **Predictability:** Can a developer guess where a new route, component, API
   call, or test belongs within 10 seconds?
2. **Consistency:** Is casing (`kebab-case`, `PascalCase`, `camelCase`), suffix
   style (`*.service.ts`), and folder naming (`utils/` vs `helpers/`,
   `middleware/` vs `middlewares/`) consistent?
3. **Boundaries:** Are framework routing folders kept clean (`pages/`, `app/`,
   `src/routes/`), are shared vs domain files clearly separated, and are cross-
   feature/package imports clean?
4. **Right-sizing:** Are there "god folders" (many unrelated flat files in one
   directory) or unnecessary abstraction layers (deep nesting for tiny modules)?
5. **Onboarding clarity:** Are entry points, aliases (`@/*`), barrel exports,
   and test locations obvious from the tree?

### 4. Present the report using this structure

Keep the report scannable, concrete, and tailored to the scanned files (always
reference real paths found in the repo):

```markdown
## Codebase Structure Audit: `<project-name>`

### 1. At a Glance
- **Stack:** <language, module system, framework(s), workspace setup>
- **Scale:** <file count + Small / Medium / Large>
- **Current structure:** <pattern name + one-sentence plain-English summary>
- **Entry points & aliases:** <key entry files, `@/*` alias if any, test layout>

### 2. Current Structure Map
<concise annotated tree showing what each major folder owns>

### 3. What Works Well
- <2–4 genuine strengths already helping developers understand this codebase>

### 4. Watch-outs / Developer Friction (if any)
- <specific inconsistencies, mixed patterns, oversized folders, or unclear boundaries with real paths>

### 5. Preferred Structure for This App
- **Recommended pattern:** <pattern name> (and **why** it fits this framework + size)
<compact visual tree showing the recommended layout using this project's real features/domains>

### 6. Suggested Next Steps (Optional)
- **Quick wins (low effort):** <small cleanups>
- **When it grows (optional):** <when/if to evolve further>
- *(Offer: if you want to convert or organize the repo into this structure, switch to `dirflow` Restructure & Organize Mode.)*
```

### 5. Sanity check before replying

- Verify every file path, dependency, count, and alias in your report came
  directly from the scan—never invent directories that are not there.
- Keep recommendations proportionate to the project size and framework.
- Confirm no files were modified.
