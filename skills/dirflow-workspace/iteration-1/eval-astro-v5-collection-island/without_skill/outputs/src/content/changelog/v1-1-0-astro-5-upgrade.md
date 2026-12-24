---
title: Upgraded to Astro 5 Content Layer API
date: 2026-12-05
version: "1.1.0"
tags:
  - feature
  - breaking
summary: Migrated content collections to src/content.config.ts using the Astro 5 glob loader.
---

- Moved collection definitions to `src/content.config.ts`.
- Switched the `blog` collection to `glob()` from `astro/loaders`.
- **Breaking:** Legacy `src/content/config.ts` imports are no longer used.
