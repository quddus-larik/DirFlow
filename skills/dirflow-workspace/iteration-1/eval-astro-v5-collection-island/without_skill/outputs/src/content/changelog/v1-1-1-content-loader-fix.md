---
title: Faster Content Layer Glob Builds
date: 2026-12-12
version: "1.1.1"
tags:
  - fix
  - performance
summary: Fixed redundant markdown parsing during incremental rebuilds.
---

- Narrowed glob loader patterns to markdown files only, avoiding accidental processing of non-content assets.
- Resolved UTC date formatting edge cases when displaying frontmatter dates.
