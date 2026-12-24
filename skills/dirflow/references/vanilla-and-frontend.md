# Vanilla JS/TS & Frontend Frameworks Reference

Always verify the actual directory layout before picking a path—these sections
describe the conventions to look for and mirror.

## Vanilla JS / TS

- Inspect `index.html`, `package.json` (`"type": "module"`), and whether a
  bundler (Vite, esbuild, Parcel, none) is present.
- Match the existing entry point and folder split:
  - Plain browser project: `index.html`, `js/` or `scripts/`, `css/` or `styles/`, `assets/`.
  - Bundled Vanilla (e.g., Vite): `src/main.{js,ts}`, `src/components/` or `src/modules/` or `src/ui/`, `src/utils/` or `src/lib/`, `src/styles/`.
- Keep DOM manipulation, state, and API helpers separated along the repo's
  existing boundaries—do not introduce React/framework idioms or build steps
  unless already installed.
- For native ES modules without a bundler, always include explicit `.js`
  extensions in relative imports.

## React + Vite

- Inspect `vite.config.*` and `tsconfig.json` for aliases (`@/*`) and plugins.
- Match the repo's dominant organization:
  - **Component/layer-based:** `src/components/`, `src/pages/` or `src/routes/`,
    `src/hooks/`, `src/services/` or `src/api/`, `src/contexts/` or `src/store/`,
    `src/lib/` or `src/utils/`, `src/types/`, `src/assets/`.
  - **Feature-based:** `src/features/<feature>/{components,hooks,api,types,utils,index.ts}`
    plus shared `src/components/`, `src/lib/`, `src/routes/` (or `src/app/`).
- Follow existing routing library conventions (e.g., React Router route config
  vs TanStack Router file-based `src/routes/`).
- Mirror existing component file format (single `MyComponent.tsx` vs folder
  `MyComponent/MyComponent.tsx` + `index.ts` + styles/tests).
- Do not add Next.js directives like `'use client'` in a Vite SPA.

## Vue 3 + Vite

- Common folders: `src/components/`, `src/composables/`, `src/views/` or
  `src/pages/`, `src/stores/` (Pinia), `src/router/`, `src/services/`, `src/types/`.
- Match SFC style used by neighbors (`<script setup lang="ts">` vs Options API,
  scoped CSS vs Tailwind).
- Name composables with `use*` inside `composables/` (or feature folder if
  feature-based).

## Nuxt (3 vs 4)

- Check `nuxt.config.*` and whether `app/` exists:
  - **Nuxt 4 default:** source lives inside `app/` (`app/pages/`, `app/components/`,
    `app/composables/`, `app/layouts/`, `app/middleware/`, `app/plugins/`, `app/assets/`).
  - **Nuxt 3 default:** those directories live at the repo root.
  - **Server code:** `server/api/`, `server/routes/`, `server/middleware/`, `server/utils/`.
- Respect Nuxt auto-imports—do not add redundant explicit imports if neighbors
  rely on auto-imported composables/components.

## SvelteKit

- Routes live in `src/routes/` using `+`-prefixed files only:
  `+page.svelte`, `+page.{ts,js}`, `+page.server.{ts,js}`,
  `+layout.svelte`, `+layout.{ts,js}`, `+layout.server.{ts,js}`,
  `+server.{ts,js}`, `+error.svelte`.
- Reusable code lives in `src/lib/` (imported via `$lib/...`).
- Keep server-only secrets, DB clients, and private helpers strictly inside
  `src/lib/server/` (imported via `$lib/server/...`) so client bundles cannot
  leak them.
- Match Svelte version conventions used by neighbors (Svelte 5 runes
  `$state`/`$derived`/`$props` vs Svelte 4 `export let` / `$:`).
