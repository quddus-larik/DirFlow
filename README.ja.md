<p align="center">
  <a href="./README.md">English</a> ·
  <a href="./README.zh-CN.md">简体中文</a> ·
  <a href="./README.es.md">Español</a> ·
  <strong>日本語</strong> ·
  <a href="./README.ur.md">اردو</a> ·
  <a href="./README.ar.md">العربية</a> ·
  <a href="./README.fa.md">فارسی</a> ·
  <a href="./README.hi.md">हिन्दी</a>
</p>

<img src="./assets/dirflow.png" alt="DirFlow" width="100%" />

# DirFlow

**JavaScript、TypeScript、Vanilla Web** コードベース向けの 2 つのクロスエージェントスキル（`SKILL.md` 標準）：

- **`dirflow`** — 新しいコードを既存リポジトリの構造に厳密に合わせ（競合時は事前に確認）、既存のディレクトリ構成を任意のターゲット構造へ変換・整理します。
- **`dirflow-audit`** — コードベースを読み取り専用で前向きにスキャンし、現在の構造を開発者にわかりやすく説明するとともに、アプリや Web サイトに最適な規模に応じた構造を提案します。

**OpenCode、Codex、Antigravity（`agy`）、Qoder、Zed、GitHub Copilot、VS Code** など、`SKILL.md` 形式をサポートするすべてのコーディングエージェントで利用できます。

## なぜ DirFlow なのか

急いで作られた巨大なプロジェクトを開いたところを想像してみてください。何十ものファイルが 1 つのフォルダに放り込まれ、命名もバラバラで、どこに何があるのか分かりません。たった 1 つの関数を探すのに半日を費やし、1 行変更するだけで別の場所に隠れた処理が壊れないかと怯える日々。そこでこのスキルを実行すると、あっという間に混沌が整理され、予測しやすい設計図へと変わります。ルートは一か所に、ロジックは別の場所に、ユーティリティもきちんとまとまります。もう混乱と格闘する必要はありません——本来の開発に集中できます。

## 対応範囲

- **フロントエンド & フルスタック：** Vanilla JS/TS、React + Vite、Next.js（App Router、Pages Router、Hybrid）、Astro.js、Vue 3 + Vite、Nuxt（3 & 4）、SvelteKit
- **バックエンド：** NestJS、Express.js、Fastify、Hono
- **アーキテクチャ：** Feature-based、Component-based、Atomic Design、Feature-Sliced Design（FSD）、Layer/MVC、Domain/Module-based、Monorepos & Workspaces
- **モード：** 既存規約への厳密な整合（競合確認あり）**および**、フレームワークのルーティングを薄く保ちインポートを壊さずに任意の対象構造へ変換・整理（例：flat ↔ feature-based ↔ component-based ↔ MVC ↔ domain/module-based ↔ FSD ↔ atomic design）

## インストール

```bash
# 両方のスキルをインストール（プロジェクト単位）
npx skills add quddus-larik/DirFlow

# 特定のスキルをグローバルにインストール
npx skills add quddus-larik/DirFlow@dirflow -g -y
npx skills add quddus-larik/DirFlow@dirflow-audit -g -y
```

または、`skills/dirflow/` および/または `skills/dirflow-audit/` をエージェントのスキルディレクトリ（例：`.agents/skills/`）にコピーしてください。

## リポジトリ構成

```text
skills/
├── dirflow/                           # コード構造の整合・変換・整理
│   ├── SKILL.md
│   ├── scripts/
│   │   └── inspect-structure.mjs      # 依存関係ゼロの読み取り専用インスペクタ
│   └── references/
│       ├── nextjs.md                  # Next.js App / Pages / Hybrid
│       ├── astro.md                   # Astro.js & コンテンツコレクション
│       ├── vanilla-and-frontend.md    # Vanilla JS/TS, React+Vite, Vue, Nuxt, SvelteKit
│       ├── backend.md                 # NestJS, Express, Fastify, Hono
│       └── architecture-patterns.md   # パターン・変換ガイド・モノレポ
└── dirflow-audit/                     # 読み取り専用スキャナ & 構造アドバイザー
    ├── SKILL.md
    ├── scripts/
    │   └── scan-codebase.mjs          # 依存関係ゼロの読み取り専用監査スキャナ
    └── references/
        └── structure-recommendations.md  # フレームワーク × 規模の推奨構成
```

## ライセンス

MIT
