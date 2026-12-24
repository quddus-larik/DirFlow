# Next.js Structure Reference

Determine the router mode first (`app/`, `pages/`, or hybrid) and whether the
repo uses a `src/` root (`src/app/` vs `app/`). Never mix router roots blindly.

## 1. App Router (`app/` or `src/app/`)

- **Route segments** live under `app/<segment>/`. Only special filenames create
  routes or framework boundaries:
  - `page.{tsx,jsx,ts,js}` — route UI
  - `layout.{tsx,jsx,ts,js}` — shared segment layout
  - `loading.{tsx,jsx,ts,js}` — streaming suspense boundary
  - `error.{tsx,jsx,ts,js}` / `global-error.{tsx,jsx,ts,js}` — error boundaries (must be Client Components)
  - `not-found.{tsx,jsx,ts,js}` — 404 UI
  - `route.{ts,js}` — API route handler (cannot coexist with `page.*` in the same folder)
  - `template.{tsx,jsx,ts,js}`, `default.{tsx,jsx,ts,js}`, `middleware.{ts,js}` (or `proxy.{ts,js}` in newer Next.js)
- **Non-routing organization:**
  - Route groups `(marketing)/`, `(auth)/` organize routes without changing URLs.
  - Private folders `_components/`, `_lib/` opt out of routing.
  - Dynamic routes: `[id]`, `[...slug]`, `[[...slug]]`.
  - Parallel / intercepting routes: `@modal`, `(.)photo`.
- **Colocation vs top-level:** Match the repo's existing choice:
  - If routes contain `_components/` or colocated helper files, keep route-only code there.
  - If shared code sits in `components/`, `features/`, `lib/`, `hooks/`, or `services/`, place reusable modules there instead of inside `app/`.
- **Server vs Client boundary:** Keep Server Components as the default. Add
  `'use client'` only on leaf interactive components or hooks that require
  browser APIs/state. Place Server Actions where neighbors do (e.g.,
  `actions.ts` beside the route, `src/actions/`, or `features/<name>/actions.ts`)
  and mark them with `'use server'`.

## 2. Pages Router (`pages/` or `src/pages/`)

- Every non-`_` file inside `pages/` becomes a public route—**never** place
  helper components, hooks, types, or tests inside `pages/` unless the repo
  specifically configures `pageExtensions` in `next.config.*` to exclude them.
- Reserved files: `_app.{tsx,jsx,ts,js}`, `_document.{tsx,jsx,ts,js}`,
  `_error.{tsx,jsx,ts,js}`, `404.{tsx,jsx,ts,js}`, `500.{tsx,jsx,ts,js}`.
- API routes live strictly under `pages/api/`.
- Put UI components, hooks, services, and helpers in the existing sibling
  directories (`components/`, `features/`, `hooks/`, `lib/`, `services/`, `utils/`).
- Follow existing data-fetching conventions (`getServerSideProps`,
  `getStaticProps`, `getStaticPaths`).

## 3. Hybrid Repos (`app/` + `pages/`)

- Check which router owns the feature or route area you are extending.
- Add new sub-routes/handlers in the same router as their neighboring routes.
- Keep shared UI/logic in the repo's shared directories (`components/`, `lib/`,
  `features/`) without importing Server-Component-only APIs (`next/headers`,
  `next/cache`) into `pages/`.
- If adding a brand-new standalone route in a hybrid repo, match the newer
  router (`app/`) unless neighbors or user instructions indicate `pages/`—briefly
  confirm if genuinely ambiguous.
