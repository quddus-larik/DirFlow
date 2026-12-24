# Astro.js Structure Reference

Astro projects rely on file-based routing, zero-JS-by-default `.astro`
components, and explicit client hydration directives.

## Typical Directories (verify against actual repo)

- `src/pages/` — file-based pages (`.astro`, `.md`, `.mdx`) and API endpoints
  (`.ts` / `.js` exporting `GET`, `POST`, etc.). Keep non-route helpers outside
  `src/pages/`.
- `src/layouts/` — page shell templates (`.astro`).
- `src/components/` — reusable `.astro` components and UI-framework island
  components (`.tsx`, `.vue`, `.svelte`).
- `src/content/` — content collections (Markdown/MDX/JSON/YAML).
  - Check config location: **Astro v5+** uses `src/content.config.ts`;
    **Astro v4** uses `src/content/config.ts`. Never create the wrong one.
- `src/styles/` — global stylesheets or CSS layers.
- `src/lib/` or `src/utils/` — pure TypeScript/JavaScript helpers and data fetchers.
- `src/actions/` — Astro Actions (if configured).
- `src/middleware.{ts,js}` — request middleware (if used).
- `public/` — static files served verbatim (do not import from `public/`).

## Rules When Adding Code

- Default to `.astro` components for static/layout markup. Use framework
  components (React/Vue/Svelte) only when interactivity is required or neighbors
  already use that framework.
- Check `astro.config.*` for enabled integrations (React, Vue, Svelte, Tailwind,
  MDX, sitemap, SSR adapter) before using framework syntax or server APIs.
- Apply hydration directives (`client:load`, `client:idle`, `client:visible`,
  `client:media`, `client:only`) only on interactive islands.
- Match existing frontmatter typing (`interface Props` vs `type Props`) and
  alias configuration (`tsconfig.json`).
