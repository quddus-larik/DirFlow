<p align="center">
  <a href="./README.md">English</a> ·
  <a href="./README.zh-CN.md">简体中文</a> ·
  <a href="./README.es.md">Español</a> ·
  <a href="./README.ja.md">日本語</a> ·
  <strong>اردو</strong> ·
  <a href="./README.ar.md">العربية</a> ·
  <a href="./README.fa.md">فارسی</a> ·
  <a href="./README.hi.md">हिन्दी</a>
</p>

<img src="./assets/dirflow.png" alt="DirFlow" width="100%" />

<div dir="rtl">

# DirFlow

**JavaScript، TypeScript، اور Vanilla Web** کوڈ بیسز کے لیے دو کراس ایجنٹ اسکلز (`SKILL.md` معیار):

- **`dirflow`** — نئے کوڈ کو موجودہ ریپو کے ڈائریکٹری اسٹرکچر کے مطابق سختی سے ہم آہنگ کرتا ہے (تضاد ہونے پر تصدیق لیتا ہے) اور موجودہ اسٹرکچر کو کسی بھی مطلوبہ ٹارگٹ اسٹرکچر میں تبدیل اور منظم کرتا ہے۔
- **`dirflow-audit`** — کوڈ بیس کو مثبت انداز میں (صرف پڑھنے کے موڈ میں) اسکین کرتا ہے، ڈیولپرز کے لیے موجودہ اسٹرکچر کو آسان انداز میں بیان کرتا ہے، اور اس ایپ یا ویب سائٹ کے لیے بہترین اور مناسب سائز کا فولڈر اسٹرکچر تجویز کرتا ہے۔

**OpenCode، Codex، Antigravity (`agy`)، Qoder، Zed، GitHub Copilot، VS Code** اور `SKILL.md` فارمیٹ کو سپورٹ کرنے والے ہر کوڈنگ ایجنٹ کے ساتھ کام کرتا ہے۔

## DirFlow کیوں؟

تصور کریں کہ آپ جلد بازی میں بنایا گیا ایک بہت بڑا پروجیکٹ کھولتے ہیں—درجنوں فائلیں ایک ہی فولڈر میں بکھری ہوئی، بے ترتیب نام، اور کچھ بھی ڈھونڈنے کی کوئی واضح جگہ نہیں۔ آپ کا آدھا دن صرف ایک فنکشن تلاش کرنے میں گزر جاتا ہے، اس خوف کے ساتھ کہ ایک لائن بدلنے سے کہیں اور چھپی ہوئی چیز ٹوٹ نہ جائے۔ پھر آپ یہ اسکل چلاتے ہیں، اور چند لمحوں میں یہ انتشار ایک صاف اور قابلِ فہم نقشے میں بدل جاتا ہے: روٹس ایک جگہ، لاجک دوسری جگہ، اور یوٹیلیٹیز سلیقے سے منظم۔ اچانک آپ گندگی سے لڑنا چھوڑ کر دوبارہ اصل کام یعنی تعمیر کی طرف لوٹ آتے ہیں۔

## کیا شامل ہے

- **فرنٹ اینڈ اور فل اسٹیک:** Vanilla JS/TS، React + Vite، Next.js (App Router، Pages Router، Hybrid)، Astro.js، Vue 3 + Vite، Nuxt (3 & 4)، SvelteKit
- **بیک اینڈ:** NestJS، Express.js، Fastify، Hono
- **آرکیٹیکچرز:** Feature-based، Component-based، Atomic Design، Feature-Sliced Design (FSD)، Layer/MVC، Domain/Module-based، Monorepos اور Workspaces
- **موڈز:** نئے کوڈ کو موجودہ اصولوں سے ہم آہنگ کرنا (سخت مطابقت + تضاد کی تصدیق) **اور** موجودہ اسٹرکچر کو کسی بھی مطلوبہ اسٹرکچر میں تبدیل/منظم کرنا (مثلاً flat ↔ feature-based ↔ component-based ↔ MVC ↔ domain/module-based ↔ FSD ↔ atomic design) جبکہ فریم ورک روٹس کو سادہ اور امپورٹس کو درست رکھا جاتا ہے۔

## انسٹالیشن

<div dir="ltr">

```bash
# دونوں اسکلز انسٹال کریں (پروجیکٹ لیول)
npx skills add quddus-larik/DirFlow

# کوئی مخصوص اسکل گلوبلی انسٹال کریں
npx skills add quddus-larik/DirFlow@dirflow -g -y
npx skills add quddus-larik/DirFlow@dirflow-audit -g -y
```

</div>

یا `skills/dirflow/` اور/یا `skills/dirflow-audit/` کو اپنے ایجنٹ کے اسکلز فولڈر (مثلاً `.agents/skills/`) میں کاپی کریں۔

## ریپوزٹری کا ڈھانچہ

<div dir="ltr">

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

</div>

## لائسنس

MIT

</div>
