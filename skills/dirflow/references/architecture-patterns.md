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
