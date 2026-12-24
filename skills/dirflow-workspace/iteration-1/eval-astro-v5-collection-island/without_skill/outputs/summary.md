# Summary

Added a `changelog` Astro 5 content collection, a `/changelog` page using the existing `BaseLayout`, and an interactive React tag filter island without modifying the original fixture directory.

## Files Written

All files are saved under this outputs directory preserving their relative paths in the Astro project:

- **Updated** `src/content.config.ts` — Preserved the existing `blog` collection and added a `changelog` collection using Astro 5's `glob()` loader (`./src/content/changelog`) with a Zod schema for `title`, `date`, optional `version`, `tags` (defaulting to `[]`), and `summary`.
- **Created** `src/content/changelog/v1-2-0-tag-filtering.md` — Sample changelog entry (`feature`, `ui`).
- **Created** `src/content/changelog/v1-1-1-content-loader-fix.md` — Sample changelog entry (`fix`, `performance`).
- **Created** `src/content/changelog/v1-1-0-astro-5-upgrade.md` — Sample changelog entry (`feature`, `breaking`).
- **Created** `src/content/changelog/v1-0-0-initial-launch.md` — Sample changelog entry (`release`, `ui`).
- **Created** `src/components/ChangelogFilter.tsx` — Client-side React 19 island (`@astrojs/react` is already configured) providing:
  - Sorted tag filter buttons with per-tag entry counts and an "All" reset button.
  - Toggle behavior on both filter bar buttons and entry tag badges (`aria-pressed` states).
  - Live `role="status"` / `aria-live="polite"` count announcement and empty-state recovery.
  - Display of formatted UTC date, optional version badge, title, summary, rendered markdown HTML (`entry.rendered?.html`), and tags.
- **Created** `src/components/ChangelogFilter.css` — Self-contained component styling for the filter bar and changelog cards (no extra CSS dependencies required).
- **Created** `src/pages/changelog.astro` — Fetches and sorts `changelog` entries newest-first via `getCollection('changelog')`, formats dates in UTC to avoid timezone drift, and renders `<ChangelogFilter client:load entries={entries} />` inside `BaseLayout`.

## Design Notes

- Matched Astro `^5.1.0` Content Layer API conventions (`src/content.config.ts`, `glob` from `astro/loaders`, `entry.rendered?.html`).
- Leveraged the already-configured `@astrojs/react` integration (`react` `^19.0.0`) rather than adding dependencies or imperative DOM scripts.
- Left `BaseLayout.astro`, `index.astro`, `astro.config.mjs`, `package.json`, and `src/content/blog/hello.md` untouched.
- Original fixture directory was **not** modified.
