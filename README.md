<p align="center">
  <strong>English</strong> ·
  <a href="./README.zh-CN.md">简体中文</a> ·
  <a href="./README.es.md">Español</a> ·
  <a href="./README.ja.md">日本語</a> ·
  <a href="./README.ur.md">اردو</a> ·
  <a href="./README.ar.md">العربية</a> ·
  <a href="./README.fa.md">فارسی</a> ·
  <a href="./README.hi.md">हिन्दी</a>
</p>

<img src="./assets/dirflow.png" alt="DirFlow" width="100%" />

# DirFlow

Two cross-agent skills (`SKILL.md` standard) for **JavaScript, TypeScript, and
Vanilla web** codebases:

- **`dirflow`** — Aligns new code with the existing repo structure (strict match
  + conflict confirmation) and converts/organizes existing structures into any
  requested target structure.
- **`dirflow-audit`** — Optimistically scans a codebase (read-only), explains
  its current structure clearly for developers, and recommends the best-fit,
  right-sized folder structure for that app or website.

Works with **OpenCode, Codex, Antigravity (`agy`), Qoder, Zed, GitHub Copilot,
VS Code**, and any coding agent supporting the `SKILL.md` format.

## Why DirFlow

Imagine opening a massive project built in a rush—dozens of files dumped into one folder, random names, and no clear place to find anything. You spend half your day just hunting for a single function, afraid that changing one line might break something hidden elsewhere. Then you run this skill, and in moments, the chaos turns into a clean, predictable blueprint: routes live in one place, logic in another, utilities neatly grouped. Suddenly, you stop wrestling with the mess and get back to actually building.

## What's Covered

- **Frontend & Full-stack:** Vanilla JS/TS, React + Vite, Next.js (App Router, Pages Router, Hybrid), Astro.js, Vue 3 + Vite, Nuxt (3 & 4), SvelteKit
- **Backend:** NestJS, Express.js, Fastify, Hono
- **Architectures:** Feature-based, Component-based, Atomic Design, Feature-Sliced Design (FSD), Layer/MVC, Domain/Module-based, Monorepos & Workspaces
- **Modes:** Align new code with existing conventions (strict match + conflict confirmation) **and** convert/organize an existing structure into any target structure (e.g., flat ↔ feature-based ↔ component-based ↔ MVC ↔ domain/module-based ↔ FSD ↔ atomic design) while keeping framework routes thin and imports intact

## Install

```bash
# Install both skills (project-local)
npx skills add quddus-larik/DirFlow

# Install a specific skill globally
npx skills add quddus-larik/DirFlow@dirflow -g -y
npx skills add quddus-larik/DirFlow@dirflow-audit -g -y
```

Or copy `skills/dirflow/` and/or `skills/dirflow-audit/` into your agent's
skills directory (e.g., `.agents/skills/`).

## Repository Layout

```text
skills/
├── dirflow/                           # Align, convert & organize code structures
│   ├── SKILL.md
│   ├── scripts/
│   │   └── inspect-structure.mjs      # Zero-dependency read-only inspector
│   └── references/
│       ├── nextjs.md                  # Next.js App / Pages / Hybrid
│       ├── astro.md                   # Astro.js & content collections
│       ├── vanilla-and-frontend.md    # Vanilla JS/TS, React+Vite, Vue, Nuxt, SvelteKit
│       ├── backend.md                 # NestJS, Express, Fastify, Hono
│       └── architecture-patterns.md   # Patterns, conversion guide & monorepos
└── dirflow-audit/                     # Read-only codebase scanner & advisor
    ├── SKILL.md
    ├── scripts/
    │   └── scan-codebase.mjs          # Zero-dependency read-only audit scanner
    └── references/
        └── structure-recommendations.md  # Framework x Scale preferred layouts
```

## License

MIT
