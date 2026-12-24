# Architecture Patterns & Conventions Reference

Use this guide when placing code into structured JS/TS architectures or
monorepos. Match what already exists—do not mix architectures in one repo.

## 1. Feature-Based Architecture

```text
src/
├── features/
│   └── <feature-name>/
│       ├── components/
│       ├── hooks/          # or composables/
│       ├── api/            # or services/
│       ├── types/          # or types.ts
│       ├── utils/          # feature-local helpers only
│       └── index.ts        # public API barrel (if repo uses barrels)
├── components/             # truly shared UI only
├── hooks/                  # truly shared hooks only
└── lib/                    # shared infra/clients/utilities
```

- Put feature-specific code inside its feature folder even if it is a single
  component, hook, or API call.
- Promote code to shared folders (`components/`, `lib/`, `hooks/`) only when
  reused by multiple features or when neighbors already share that concern.
- If the repo uses feature barrels (`index.ts`), import from the barrel across
  feature boundaries (`@/features/auth`) rather than reaching into internal
  files (`@/features/auth/components/InternalForm`).

## 2. Component-Based Architecture

- Check whether components are:
  - **Flat files:** `src/components/Button.tsx`
  - **Folder-per-component:** `src/components/Button/{Button.tsx,Button.test.tsx,Button.module.css,index.ts}`
  - **Grouped by category:** `src/components/ui/`, `src/components/layout/`, `src/components/forms/`
- Always mirror the matching group and folder-vs-flat convention.
- Keep primitive UI components decoupled from feature/domain data fetching.

## 3. Atomic Design

- Typical layers: `atoms/` → `molecules/` → `organisms/` → `templates/` → `pages/`.
- Place components at the lowest layer that matches their responsibility:
  - `atoms/`: indivisible UI primitives (Button, Input, Badge, Icon).
  - `molecules/`: small composed groups (SearchField, FormRow).
  - `organisms/`: complex sections with domain layout (Navbar, ProductGrid).
  - `templates/`: page layouts without real data.
  - `pages/`: wired screens with data/state.
- Avoid upward imports (e.g., an atom importing an organism).

## 4. Feature-Sliced Design (FSD)

- Standard layers (top to bottom): `app/` → `pages/` → `widgets/` → `features/` → `entities/` → `shared/`.
- Inside a slice, segments are typically `ui/`, `model/`, `api/`, `lib/`, `config/`, exposed via `index.ts`.
- **Import rule:** A layer may import **only** from layers strictly below it.
  Never import from the same layer's sibling slice or from a higher layer.

## 5. Layer-Based / MVC

- Common split: `routes/` → `controllers/` → `services/` → `repositories/` (or `models/`), plus `middlewares/`, `validators/`/`schemas/`, `utils/`, `config/`.
- Keep each layer focused on its existing responsibility (e.g., no direct DB
  queries inside controllers if the repo delegates to services/repositories).
- Do not create a parallel folder (`helpers/` alongside `utils/`, `middlewares/`
  alongside `middleware/`).

## 6. Domain / Module-Based Architecture

- Common in NestJS and modular backend monoliths: `src/modules/<domain>/` or
  `src/<domain>/`.
- Co-locate controller/routes, service, DTOs/schemas, entities, and unit tests
  inside the module folder.
- Cross-cutting infrastructure goes in `src/common/`, `src/core/`, or `src/shared/`.

## 7. Monorepos & Workspaces

Signals: `pnpm-workspace.yaml`, `package.json#workspaces`, `turbo.json`,
`nx.json`, `lerna.json`, `apps/*`, `packages/*`.

- Inspect the **specific target app or package** (`apps/<app>/` or `packages/<pkg>/`)
  — different packages in the same monorepo can use different frameworks and
  folder structures (e.g., `apps/web` on Next.js, `apps/api` on NestJS,
  `packages/ui` on React + Vite).
- Reuse shared workspace packages (`@org/ui`, `@org/types`, `@org/utils`) instead
  of duplicating code across apps.
- Respect workspace package boundaries and exports (`package.json` `"exports"`
  field); never reach across apps with deep relative paths like
  `../../other-app/src/...`.
- Use the repo's workspace dependency protocol (`workspace:*` for pnpm/yarn/bun).

## 8. Naming, Imports, Exports & Tests Checklist

Verify against 2–3 neighbor files:

- **Casing:** `kebab-case.ts`, `PascalCase.tsx`, `camelCase.ts`, or suffixed
  `*.service.ts` / `*.controller.ts` / `*.hook.ts`.
- **Exports:** named exports vs default exports.
- **Barrel files:** only add/update `index.ts` where the directory already uses
  barrels.
- **Aliases & extensions:** use existing aliases (`@/*`, `~/*`, `#/*`) and
  required import extensions (`.js` in TS `NodeNext`/ESM).
- **Tests:** match colocated (`Foo.test.ts` next to `Foo.ts`) vs `__tests__/`
  vs top-level `tests/` mirroring `src/`.

## 9. Converting & Organizing Existing Structures

Use this guide when changing an existing folder structure into a different
structure (in **any** direction) and organizing files cleanly:

| Conversion example | How to reorganize cleanly |
| :--- | :--- |
| Flat / layer / component-based → **Feature-based** | Group 1-feature files into `src/features/<feature>/{components,hooks,api,types,utils,index.ts}`; keep 2+-feature UI/infra in shared `src/components/`, `src/hooks/`, `src/lib/`. |
| Feature-based → **Component-based / Layer (MVC)** | Flatten feature subfolders into shared `src/components/`, `src/hooks/`, `src/services/` (or `routes/`, `controllers/`, `services/`, `models/`); drop redundant feature barrels if no longer needed. |
| Flat / MVC → **Domain / Module-based** | Move each domain's controller/routes, service, DTOs/schemas, entities, and tests into `src/modules/<domain>/` (or `src/<domain>/`); put cross-cutting code in `src/common/` or `src/shared/`. |
| Any React/frontend → **FSD or Atomic Design** | Sort files strictly into target layers (`app/pages/widgets/features/entities/shared` or `atoms/molecules/organisms/templates/pages`) and fix any upward or sibling-slice imports. |
| Scattered / messy files → **Clean existing layout** | Group stray files into matching folders, standardize naming casing/suffixes, remove duplicate helpers, and align test placement. |

### Safe Migration Rules

1. **Keep framework routing thin:** Never break file-based routing directories
   (`app/`, `pages/`, `src/pages/`, `src/routes/`, `server/api/`). Move domain
   logic, UI, hooks, API helpers, and types into the target folders and keep
   route files as thin wrappers.
2. **Classify every file honestly:**
   - Used by **1 area/feature** → keep local to that feature/module.
   - Used by **2+ areas** (or generic UI/infra) → place in shared folders.
   - Only pause if a boundary is genuinely ambiguous or the target structure was
     not specified.
3. **Recommended move order:**
   1. Shared utilities/clients/types
   2. Data/API/service/DTO/model files
   3. Hooks/composables/helpers
   4. UI components (plus colocated styles/tests)
   5. Barrel `index.ts`/`index.js` files (only if target structure uses them)
   6. Route files, `AppModule`/routers, and cross-module consumers
   7. Delete emptied old directories
4. **Enforce clean boundaries after the move:**
   - Update all relative imports, aliases, barrels, and test discovery globs
     (`vitest.config.*`, `jest.config.*`, `tsconfig.json`).
   - Fix circular imports by extracting shared code into shared folders rather
     than cross-importing internals.
   - Preserve consistent file casing and quote/semicolon style across the
     reorganized files.
   - Search for old directory paths (e.g., `../services/`, `@/components/Invoice`)
     to verify zero stale references remain.
