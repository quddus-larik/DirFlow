---
title: Interactive Changelog Tag Filtering
date: 2026-12-20
version: "1.2.0"
tags:
  - feature
  - ui
summary: Added a dedicated changelog page with interactive client-side tag filtering.
---

- Launched the `/changelog` route built with the existing `BaseLayout`.
- Added a React island (`ChangelogFilter`) to filter release notes by tag with live entry counts and accessible pressed states.
- Clicking any tag badge on an entry filters the list to matching releases.
