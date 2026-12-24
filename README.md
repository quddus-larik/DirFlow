# DirFlow

A cross-agent skill (`SKILL.md` standard) that teaches coding agents to write
**JavaScript, TypeScript, and Vanilla web** code strictly aligned with the
existing repository's directory tree, folder structure, naming conventions, path
aliases, and framework architecture.

Works with **OpenCode, Codex, Antigravity (`agy`), Qoder, Zed, GitHub Copilot,
VS Code**, and any coding agent supporting the `SKILL.md` format.

## What's Covered

- **Frontend & Full-stack:** Vanilla JS/TS, React + Vite, Next.js (App Router, Pages Router, Hybrid), Astro.js, Vue 3 + Vite, Nuxt (3 & 4), SvelteKit
- **Backend:** NestJS, Express.js, Fastify, Hono
- **Architectures:** Feature-based, Component-based, Atomic Design, Feature-Sliced Design (FSD), Layer/MVC, Domain/Module-based, Monorepos & Workspaces
- **Modes:** Align new code with existing conventions (strict match + conflict confirmation) **and** convert/organize an existing structure into any target structure (e.g., flat ↔ feature-based ↔ component-based ↔ MVC ↔ domain/module-based ↔ FSD ↔ atomic design) while keeping framework routes thin and imports intact

## Install

Once published to GitHub:

```bash
# Project-local install
npx skills add <owner>/DirFlow@dirflow

# Global install
npx skills add <owner>/DirFlow@dirflow -g -y
```

Or copy `skills/dirflow/` into your agent's skills directory (e.g., `.agents/skills/dirflow/`).

## Repository Layout

```text
skills/dirflow/
├── SKILL.md                           # Core workflow & strict-match rules
├── scripts/
│   └── inspect-structure.mjs          # Zero-dependency read-only repo inspector
└── references/
    ├── nextjs.md                      # Next.js App / Pages / Hybrid
    ├── astro.md                       # Astro.js & content collections
    ├── vanilla-and-frontend.md        # Vanilla JS/TS, React+Vite, Vue, Nuxt, SvelteKit
    ├── backend.md                     # NestJS, Express, Fastify, Hono
    └── architecture-patterns.md       # Feature-based, Component, Atomic, FSD, MVC, Monorepos
```

## License

MIT
