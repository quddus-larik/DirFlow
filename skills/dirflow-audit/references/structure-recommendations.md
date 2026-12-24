# Preferred Structure Recommendations (JS / TS / Vanilla)

Pick the **simplest** structure that stays clear and predictable for developers
at the project's actual scale. Never recommend heavy abstractions for tiny apps.

## Quick Matrix: Framework × Scale

| Framework | Small (~1–20 files) | Medium (~21–80 files) | Large (80+ files / Team) |
| :--- | :--- | :--- | :--- |
| **Vanilla JS/TS** | `index.html`, `styles/`, `js/` (or `src/main.*`, `src/utils/`) | Modular `src/{ui,state,api,utils,styles}/` | Migrate/split by feature modules (`src/features/<name>/`) or workspace packages |
| **React + Vite** | Flat role folders: `src/{components,hooks,pages,lib,types}/` | **Feature-based** (`src/features/<name>/`) + shared `src/{components,lib}/` | Feature-based with barrel APIs or **FSD** (`app/pages/widgets/features/entities/shared`) |
| **Next.js (App Router)** | Thin `src/app/` + `src/{components,lib}/` (colocate `_components/` if route-only) | Thin `src/app/` + **Feature-based** `src/features/<name>/` + shared `src/{components,lib}/` | Feature-based or FSD inside `src/` + strict Server/Client boundaries & route groups |
| **Next.js (Pages Router)** | Thin `src/pages/` + sibling `src/{components,lib}/` | Thin `src/pages/` + `src/features/<name>/` + shared `src/{components,lib}/` | Feature-based (consider gradual App Router adoption only if team wants it) |
| **Astro.js** | `src/{pages,layouts,components,content,styles}/` | Add `src/lib/` + group `src/components/{ui,sections}/` + `src/content.config.ts` (v5) | Content collections by domain + feature folders inside `src/components/` or monorepo |
| **Vue 3 + Vite** | `src/{components,composables,views,stores,router}/` | **Feature-based** `src/features/<name>/` + shared `src/{components,composables,lib}/` | Feature-based or domain modules with clear Pinia store ownership |
| **Nuxt (3 / 4)** | Nuxt convention (`app/` in v4, root in v3) + `server/api/` | Grouped `components/`, `composables/`, `server/api/` by domain | Nuxt Layers or feature folders within `app/` + typed `server/utils/` |
| **SvelteKit** | `src/routes/` + `src/lib/{components,server}/` | `src/routes/` + `src/lib/{features,components,server}/` | Feature folders inside `src/lib/features/` + strict `$lib/server/` isolation |
| **NestJS** | Domain modules: `src/<domain>/{module,controller,service,dto}/` | Domain modules + `src/{common,config,database}/` | Modular monolith (`src/modules/<domain>/`) or monorepo sharing DTOs/contracts |
| **Express.js** | Clean MVC layers: `src/{routes,controllers,services,utils}/` | Feature/module-based `src/modules/<domain>/` **or** strict MVC layers | **Domain/module-based** (`src/modules/<domain>/`) + `src/{common,config,middleware}/` |
| **Fastify** | `src/{plugins,routes,schemas,services}/` | Encapsulated feature plugins (`src/modules/<domain>/` or autoload routes) | Domain modules + shared plugins & typed schema contracts |
| **Hono** | `src/{routes,middleware,lib,index.ts}` | Feature sub-apps (`src/features/<name>/` mounted via `.route()`) | Feature sub-apps + runtime-clean `src/lib/` (avoid Node-only imports on edge) |
| **Monorepo** | `apps/*` + `packages/{ui,config}` | `apps/*` + `packages/{ui,types,utils,tsconfig,eslint-config}` | Strict workspace `exports`, clear app/package boundaries, Turborepo/Nx caching |

## Anti-Over-Engineering Rules

- **Do not suggest FSD or atomic design** for a 10-file app—role folders or a
  tiny `features/` folder is easier to understand and onboard onto.
- **Do not split 1-file domains** into 6 empty subfolders (`hooks/`, `types/`,
  `utils/`, `api/`, `components/`, `constants/`). Only add subfolders when they
  hold real code.
- **Respect the framework's native idioms first:**
  - NestJS → module-first (`@Module` per domain), not Express-style top-level `routes/`.
  - Next.js Pages Router → keep helpers **outside** `pages/`.
  - Astro → keep `.astro` components default; isolate React/Vue/Svelte islands.
  - SvelteKit → keep server-only code strictly inside `src/lib/server/`.

## Developer Readability Checklist

When judging whether an app is easy for developers to understand:

1. **10-second navigation test:** From the root tree alone, can a new developer
   immediately tell where pages/routes, UI components, API logic, and tests live?
2. **Consistent naming:** One casing rule per file role (e.g., `PascalCase.tsx`
   for components or `kebab-case.tsx` everywhere—not mixed randomly) and one
   folder word per concept (`utils/` *or* `helpers/`, not both).
3. **Clear public boundaries:** Barrels (`index.ts`) are helpful on `features/`
   and shared packages, unnecessary on every leaf folder.
4. **Right-sized folders:** Flat folders with ~15+ unrelated files are usually
   ready to group by feature/domain or UI category.
5. **Clear config & aliases:** Path aliases (`@/*`) match both `tsconfig.json`
   and the bundler (`vite.config.*`, etc.), and test files follow one pattern
   (colocated `*.test.*` *or* `__tests__/` *or* `tests/`).
