# DirFlow Benchmark — Iteration 1

| Eval | With Skill (`dirflow`) | Baseline (no skill) | Key Difference |
| :--- | :---: | :---: | :--- |
| **1. `nextjs-app-feature-conflict`** | **5/5 (100%)** | 4/5 (80%) | Skill explicitly paused for confirmation (Option A vs Option B) before deviating; baseline chose unilaterally ("Implemented Here"). |
| **2. `nestjs-module-endpoint`** | **5/5 (100%)** | **5/5 (100%)** | Both mirrored `src/users/` accurately (non-discriminating on a simple repo). |
| **3. `astro-v5-collection-island`** | **5/5 (100%)** | **5/5 (100%)** | Skill matched `interface Props` and avoided adding an unrequested `ChangelogFilter.css` stylesheet. |
| **Overall** | **15/15 (100%, σ=0.00)** | **14/15 (93%, σ=0.12)** | **+0.07 pass rate** |

## Analyst Notes

- **What works well:** `inspect-structure.mjs` reliably detected framework, router mode, aliases, naming conventions, and barrels in one call, and `SKILL.md` triggered disciplined conflict-confirmation and minimal neighbor-mirroring.
- **Suggested harder evals (if iterating):**
  - Hybrid Next.js repo (`app/` + `pages/`)
  - Feature-Sliced Design (FSD) repo checking downward-only imports
  - Polyglot or multi-app monorepo (`apps/web` + `apps/api` + `packages/ui`)
  - Empty repo bootstrapping (confirming layout instead of guessing)
