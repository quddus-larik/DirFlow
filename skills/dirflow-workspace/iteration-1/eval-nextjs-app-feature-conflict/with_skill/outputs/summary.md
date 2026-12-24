# DirFlow Analysis & Placement Plan — Billing Invoice List

> **Status: Paused for confirmation before deviating from the existing repository structure.**
> The original fixture directory (`D:\QUDDUS\DEVELOPMENT\Productions\DirFlow\skills\dirflow-workspace\fixtures\nextjs-app`) was **not** modified. Proposed files in this `outputs/` directory follow the repository's existing convention so you can review them directly without introducing a conflicting folder.

---

## 1. Codebase Detection

Inspected using `skills/dirflow/scripts/inspect-structure.mjs` plus direct reads of all config and neighbor files (`package.json`, `tsconfig.json`, `next.config.ts`, `src/app/(auth)/login/page.tsx`, `src/features/auth/index.ts`, `src/features/auth/api/sign-in.ts`, `src/features/auth/components/login-form.tsx`).

Reference guides consulted:
- `skills/dirflow/references/nextjs.md` (App Router section)
- `skills/dirflow/references/architecture-patterns.md` (Feature-Based Architecture & checklist)

### Local Convention Profile

| Dimension | Detected Convention | Evidence |
| :--- | :--- | :--- |
| **Language & versions** | TypeScript 5.7.2 (`strict: true`), React 19.0.0, Next.js 15.1.0 | `package.json`, `tsconfig.json` |
| **Module type / resolution** | `commonjs-or-default` (no `"type": "module"`), `"moduleResolution": "bundler"` (extensionless imports) | `inspect-structure.mjs`, `tsconfig.json` |
| **Framework & router** | Next.js (App Router) | `src/app/(auth)/login/page.tsx`, `next.config.ts` |
| **Source root** | `src/` | `hasSrcDir: true` (`src/app/`, `src/features/`) |
| **Architecture pattern** | Feature-based (`src/features/<feature>/{api,components,index.ts}`) | `src/features/auth/` (no `src/services/` folder exists) |
| **File naming** | `kebab-case` for feature files (`kebabCase: 2`, `pascalCase: 0`, `snakeCase: 0`) | `sign-in.ts`, `login-form.tsx` |
| **Symbol naming** | `PascalCase` components, `camelCase` API functions | `LoginForm`, `signIn` |
| **Import aliases & boundaries** | `@/*` → `./src/*`; routes import from the **feature barrel** (`@/features/auth`), while sibling intra-feature imports use relative extensionless paths (`../api/sign-in`) | `tsconfig.json`, `page.tsx`, `login-form.tsx` |
| **Exports & barrels** | Named exports inside features + `index.ts` barrel (`barrelFilesFound: 1`); default export for Next.js `page.tsx` | `src/features/auth/index.ts`, `src/app/(auth)/login/page.tsx` |
| **Server vs Client boundary** | `page.tsx` is a Server Component (default); interactive leaf component has `'use client';` at top | `src/app/(auth)/login/page.tsx`, `src/features/auth/components/login-form.tsx` |
| **Tests & scripts** | No test files/dirs (`colocatedTestFiles: 0`, `testDirectoriesFound: 0`); no `scripts` block in `package.json` | `inspect-structure.mjs`, `package.json` |

### Existing Repository Tree

```text
src/
  app/
    (auth)/
      login/
        page.tsx
  features/
    auth/
      api/
        sign-in.ts
      components/
        login-form.tsx
      index.ts
next.config.ts
package.json
tsconfig.json
```

---

## 2. Conflict & Pause for Confirmation

Per DirFlow Step 5, **when a user request conflicts with the detected repository structure, pause and confirm before deviating** instead of silently creating a parallel folder.

### Conflict — API helper path (`src/services/billing.ts`)

- **Requested:** `src/services/billing.ts`
- **Repository convention:** No `src/services/` directory exists anywhere in this repo. Equivalent API helper code lives inside the feature's `api/` folder as a `kebab-case` file:
  - `src/features/auth/api/sign-in.ts` (re-exported via `src/features/auth/index.ts`)
- **Impact of creating `src/services/billing.ts`:** Introduces a second top-level convention for API helpers alongside `src/features/*/api/`, splitting the `billing` feature across two unrelated trees.

**Confirmation needed before applying to the repo:**
1. **Option A (Recommended — follow existing convention):** Put the API helper at `src/features/billing/api/get-invoices.ts`, mirroring `src/features/auth/api/sign-in.ts`, and re-export it from `src/features/billing/index.ts`. *(Proposed files in this `outputs/` directory implement Option A.)*
2. **Option B (Override with requested path):** Create `src/services/billing.ts` as explicitly requested and have `src/features/billing/components/invoice-table.tsx` import from `@/services/billing` (only recommended if the team plans to migrate API helpers out of `src/features/*/api/` into `src/services/`).

### Additional Alignment Notes (Low-Friction Clarifications)

- **Component filename casing:** You asked for a client-side `InvoiceTable` component. Following `src/features/auth/components/login-form.tsx` (`kebab-case` file, `PascalCase` named export), the proposed file is `src/features/billing/components/invoice-table.tsx` exporting `export function InvoiceTable()`.
- **Route URL / route group:** The existing route uses a route group: `src/app/(auth)/login/page.tsx` (serves `/login`). The proposed page uses `src/app/billing/invoices/page.tsx` (serves `/billing/invoices`). If you instead want `/invoices` organized under a route group mirroring `(auth)/`, place it at `src/app/(billing)/invoices/page.tsx`.
- **Backend endpoint:** `getInvoices` fetches `/api/billing/invoices` (matching `signIn` fetching `/api/auth/login`). No `src/app/api/` route handlers exist in this fixture yet; add `src/app/api/billing/invoices/route.ts` later if the API is served by Next.js rather than an external backend/proxy.

---

## 3. Planned Placement

### Recommended (Option A — matches existing convention)

```text
Planned placement (detected: Next.js App Router / feature-based)
- Create: src/features/billing/api/get-invoices.ts          (mirrors src/features/auth/api/sign-in.ts)
- Create: src/features/billing/components/invoice-table.tsx (mirrors src/features/auth/components/login-form.tsx)
- Create: src/features/billing/index.ts                     (mirrors src/features/auth/index.ts — barrel export)
- Create: src/app/billing/invoices/page.tsx                 (mirrors src/app/(auth)/login/page.tsx — Server Component importing @/features/billing)
```

### Alternative (Option B — only if you confirm overriding the convention)

```text
- Create: src/services/billing.ts                           (deviates from src/features/*/api/; new top-level folder)
- Create: src/features/billing/components/invoice-table.tsx (imports from '@/services/billing')
- Create: src/features/billing/index.ts                     (exports InvoiceTable only)
- Create: src/app/billing/invoices/page.tsx                 (imports InvoiceTable from '@/features/billing')
```

---

## 4. Proposed Files in `outputs/`

All files below preserve their intended relative paths inside `outputs/` and follow **Option A** (recommended):

| Saved Output Path (relative to `outputs/`) | Mirrors Neighbor | Key Details |
| :--- | :--- | :--- |
| `src/features/billing/api/get-invoices.ts` | `src/features/auth/api/sign-in.ts` | Named export `getInvoices(signal?)`, exports `Invoice` and `InvoiceStatus` types, throws on `!res.ok` |
| `src/features/billing/components/invoice-table.tsx` | `src/features/auth/components/login-form.tsx` | `'use client'` leaf component, named export `InvoiceTable`, relative import `../api/get-invoices`, loading/error/empty/table states with abort cleanup |
| `src/features/billing/index.ts` | `src/features/auth/index.ts` | Feature barrel re-exporting `InvoiceTable`, `getInvoices`, `Invoice`, `InvoiceStatus` |
| `src/app/billing/invoices/page.tsx` | `src/app/(auth)/login/page.tsx` | Server Component with default export `InvoicesPage`, imports `{ InvoiceTable }` from `@/features/billing` |

---

## 5. Verification Checklist

- **No stray or duplicate directories:** Under Option A, no `src/services/` folder is introduced; all billing feature code is co-located under `src/features/billing/`.
- **Imports & aliases:**
  - `src/app/billing/invoices/page.tsx` imports via the `@/features/billing` barrel (matches `page.tsx` → `@/features/auth`).
  - `src/features/billing/components/invoice-table.tsx` imports via relative extensionless path `../api/get-invoices` (matches `login-form.tsx` → `../api/sign-in`).
- **Barrels updated:** `src/features/billing/index.ts` exposes the feature's public API.
- **Next.js Server/Client boundary:** `page.tsx` remains a Server Component; `'use client'` is scoped to `invoice-table.tsx`.
- **Checks / scripts:** `package.json` defines no `typecheck`, `lint`, `build`, or `test` scripts, and the original fixture directory was intentionally left untouched. Once you confirm Option A vs Option B (and the route URL `/billing/invoices` vs `/invoices`), the files can be applied to the target repo and verified with `npx tsc --noEmit` / `npx next build`.
