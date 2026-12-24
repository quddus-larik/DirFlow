<p align="center">
  <a href="./README.md">English</a> ·
  <strong>简体中文</strong> ·
  <a href="./README.es.md">Español</a> ·
  <a href="./README.ja.md">日本語</a> ·
  <a href="./README.ur.md">اردو</a> ·
  <a href="./README.ar.md">العربية</a> ·
  <a href="./README.fa.md">فارسی</a> ·
  <a href="./README.hi.md">हिन्दी</a>
</p>

<img src="./assets/dirflow.png" alt="DirFlow" width="100%" />

# DirFlow

面向 **JavaScript、TypeScript 与 Vanilla Web** 代码库的两个跨智能体技能（`SKILL.md` 标准）：

- **`dirflow`** — 让新编写的代码严格对齐现有仓库目录结构（严格匹配并在冲突时先确认），并支持将现有目录结构转换并整理为任意目标结构。
- **`dirflow-audit`** — 积极、只读地扫描代码库，用清晰易懂的方式向开发者说明当前结构，并为该应用或网站推荐最合适、恰到好处的目录结构。

支持 **OpenCode、Codex、Antigravity（`agy`）、Qoder、Zed、GitHub Copilot、VS Code** 以及所有支持 `SKILL.md` 格式的编程智能体。

## 为什么选择 DirFlow

想象一下打开一个仓促搭建的大型项目——几十个文件堆在同一个文件夹里，命名毫无规律，根本不知道去哪里找东西。你花了半天时间只为找到一个函数，还生怕改一行代码就弄坏藏在别处的逻辑。运行这个技能后，短短片刻，混乱就变成了清晰、可预测的蓝图：路由集中在一处，逻辑各归其位，工具函数井然有序。突然之间，你不再与混乱缠斗，可以真正回到开发本身。

## 覆盖范围

- **前端与全栈：** Vanilla JS/TS、React + Vite、Next.js（App Router、Pages Router、Hybrid）、Astro.js、Vue 3 + Vite、Nuxt（3 & 4）、SvelteKit
- **后端：** NestJS、Express.js、Fastify、Hono
- **架构模式：** Feature-based（按功能）、Component-based（按组件）、Atomic Design（原子设计）、Feature-Sliced Design（FSD）、Layer/MVC（分层）、Domain/Module-based（按领域/模块）、Monorepos 与 Workspaces
- **模式：** 让新代码严格对齐现有约定（严格匹配 + 冲突确认），**以及**在保持框架路由精简、导入完整的前提下，将现有结构转换/整理为任意目标结构（例如 flat ↔ feature-based ↔ component-based ↔ MVC ↔ domain/module-based ↔ FSD ↔ atomic design）

## 安装

```bash
# 安装两个技能（项目级）
npx skills add quddus-larik/DirFlow

# 全局安装指定技能
npx skills add quddus-larik/DirFlow@dirflow -g -y
npx skills add quddus-larik/DirFlow@dirflow-audit -g -y
```

也可以将 `skills/dirflow/` 和/或 `skills/dirflow-audit/` 复制到智能体的技能目录中（例如 `.agents/skills/`）。

## 仓库结构

```text
skills/
├── dirflow/                           # 对齐、转换并整理代码结构
│   ├── SKILL.md
│   ├── scripts/
│   │   └── inspect-structure.mjs      # 零依赖只读结构检查脚本
│   └── references/
│       ├── nextjs.md                  # Next.js App / Pages / Hybrid
│       ├── astro.md                   # Astro.js 与内容集合
│       ├── vanilla-and-frontend.md    # Vanilla JS/TS、React+Vite、Vue、Nuxt、SvelteKit
│       ├── backend.md                 # NestJS、Express、Fastify、Hono
│       └── architecture-patterns.md   # 架构模式、转换指南与 Monorepo
└── dirflow-audit/                     # 只读代码库扫描与结构建议
    ├── SKILL.md
    ├── scripts/
    │   └── scan-codebase.mjs          # 零依赖只读审计扫描脚本
    └── references/
        └── structure-recommendations.md  # 框架 × 规模推荐目录结构
```

## 许可证

MIT
