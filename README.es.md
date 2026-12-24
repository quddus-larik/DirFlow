<p align="center">
  <a href="./README.md">English</a> ·
  <a href="./README.zh-CN.md">简体中文</a> ·
  <strong>Español</strong> ·
  <a href="./README.ja.md">日本語</a> ·
  <a href="./README.ur.md">اردو</a> ·
  <a href="./README.ar.md">العربية</a> ·
  <a href="./README.fa.md">فارسی</a> ·
  <a href="./README.hi.md">हिन्दी</a>
</p>

<img src="./assets/dirflow.png" alt="DirFlow" width="100%" />

# DirFlow

Dos habilidades multi-agente (estándar `SKILL.md`) para proyectos **JavaScript, TypeScript y Vanilla web**:

- **`dirflow`** — Alinea el código nuevo con la estructura existente del repositorio (coincidencia estricta + confirmación ante conflictos) y convierte u organiza estructuras existentes hacia cualquier arquitectura objetivo.
- **`dirflow-audit`** — Escanea de forma optimista y en solo lectura un proyecto, explica claramente su estructura actual para cualquier desarrollador y recomienda la organización ideal y proporcionada para esa app o sitio web.

Compatible con **OpenCode, Codex, Antigravity (`agy`), Qoder, Zed, GitHub Copilot, VS Code** y cualquier agente de programación compatible con el formato `SKILL.md`.

## Por qué DirFlow

Imagina abrir un proyecto enorme construido con prisa: docenas de archivos amontonados en una sola carpeta, nombres aleatorios y ningún lugar claro donde encontrar nada. Pasas medio día buscando una sola función, con miedo de que cambiar una línea rompa algo oculto en otro sitio. Luego ejecutas esta habilidad y, en instantes, el caos se convierte en un plano limpio y predecible: las rutas viven en un lugar, la lógica en otro y las utilidades bien agrupadas. De repente, dejas de pelear con el desorden y vuelves a construir de verdad.

## Qué incluye

- **Frontend y Full-stack:** Vanilla JS/TS, React + Vite, Next.js (App Router, Pages Router, Hybrid), Astro.js, Vue 3 + Vite, Nuxt (3 y 4), SvelteKit
- **Backend:** NestJS, Express.js, Fastify, Hono
- **Arquitecturas:** Feature-based, Component-based, Atomic Design, Feature-Sliced Design (FSD), Layer/MVC, Domain/Module-based, Monorepos y Workspaces
- **Modos:** Alinear código nuevo con las convenciones existentes (coincidencia estricta + confirmación ante conflictos) **y** convertir/organizar una estructura existente hacia cualquier estructura objetivo (por ejemplo, flat ↔ feature-based ↔ component-based ↔ MVC ↔ domain/module-based ↔ FSD ↔ atomic design) manteniendo las rutas del framework ligeras y las importaciones intactas

## Instalación

```bash
# Instalar ambas habilidades (nivel de proyecto)
npx skills add quddus-larik/DirFlow

# Instalar una habilidad específica globalmente
npx skills add quddus-larik/DirFlow@dirflow -g -y
npx skills add quddus-larik/DirFlow@dirflow-audit -g -y
```

O copia `skills/dirflow/` y/o `skills/dirflow-audit/` en el directorio de habilidades de tu agente (por ejemplo, `.agents/skills/`).

## Estructura del repositorio

```text
skills/
├── dirflow/                           # Alinea, convierte y organiza estructuras
│   ├── SKILL.md
│   ├── scripts/
│   │   └── inspect-structure.mjs      # Inspector de solo lectura sin dependencias
│   └── references/
│       ├── nextjs.md                  # Next.js App / Pages / Hybrid
│       ├── astro.md                   # Astro.js y colecciones de contenido
│       ├── vanilla-and-frontend.md    # Vanilla JS/TS, React+Vite, Vue, Nuxt, SvelteKit
│       ├── backend.md                 # NestJS, Express, Fastify, Hono
│       └── architecture-patterns.md   # Patrones, guía de conversión y monorepos
└── dirflow-audit/                     # Escáner de solo lectura y asesor de estructura
    ├── SKILL.md
    ├── scripts/
    │   └── scan-codebase.mjs          # Escáner de auditoría sin dependencias
    └── references/
        └── structure-recommendations.md  # Diseños recomendados por framework y tamaño
```

## Licencia

MIT
