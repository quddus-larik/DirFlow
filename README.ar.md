<p align="center">
  <a href="./README.md">English</a> ·
  <a href="./README.zh-CN.md">简体中文</a> ·
  <a href="./README.es.md">Español</a> ·
  <a href="./README.ja.md">日本語</a> ·
  <a href="./README.ur.md">اردو</a> ·
  <strong>العربية</strong> ·
  <a href="./README.fa.md">فارسی</a> ·
  <a href="./README.hi.md">हिन्दी</a>
</p>

<img src="./assets/dirflow.png" alt="DirFlow" width="100%" />

<div dir="rtl">

# DirFlow

مهارتان متوافقتان مع مختلف الوكلاء (وفق معيار `SKILL.md`) لمشاريع **JavaScript وTypeScript وVanilla Web**:

- **`dirflow`** — يُوائم الكود الجديد بدقة مع بنية المستودع الحالية (مطابقة صارمة + تأكيد عند وجود تعارض) ويحوّل البنية الحالية وينظّمها إلى أي بنية مستهدفة.
- **`dirflow-audit`** — يفحص قاعدة الكود بإيجابية (للقراءة فقط)، ويشرح بنيتها الحالية بوضوح للمطورين، ويقترح أنسب بنية مجلدات متوازنة لحجم التطبيق أو الموقع.

يعمل مع **OpenCode وCodex وAntigravity (`agy`) وQoder وZed وGitHub Copilot وVS Code** وأي وكيل برمجة يدعم تنسيق `SKILL.md`.

## لماذا DirFlow؟

تخيّل فتح مشروع ضخم بُني على عجل—عشرات الملفات مكدّسة في مجلد واحد، وأسماء عشوائية، ولا مكان واضح للعثور على أي شيء. تقضي نصف يومك في البحث عن دالة واحدة فقط، خائفًا من أن يؤدي تعديل سطر واحد إلى كسر شيء مخفي في مكان آخر. ثم تشغّل هذه المهارة، وفي لحظات تتحوّل الفوضى إلى مخطط نظيف وقابل للتوقع: المسارات في مكان، والمنطق في مكان آخر، والأدوات المساعدة مجمّعة بعناية. وفجأة تتوقف عن مصارعة الفوضى وتعود إلى البناء الفعلي.

## ما الذي يغطيه

- **الواجهة الأمامية والـ Full-stack:** Vanilla JS/TS، React + Vite، Next.js (App Router، Pages Router، Hybrid)، Astro.js، Vue 3 + Vite، Nuxt (3 و4)، SvelteKit
- **الواجهة الخلفية:** NestJS، Express.js، Fastify، Hono
- **الأنماط المعمارية:** Feature-based، Component-based، Atomic Design، Feature-Sliced Design (FSD)، Layer/MVC، Domain/Module-based، Monorepos وWorkspaces
- **الأوضاع:** مواءمة الكود الجديد مع الأعراف الحالية (مطابقة صارمة + تأكيد عند التعارض) **و**تحويل/تنظيم البنية الحالية إلى أي بنية مستهدفة (مثل flat ↔ feature-based ↔ component-based ↔ MVC ↔ domain/module-based ↔ FSD ↔ atomic design) مع إبقاء مسارات إطار العمل خفيفة والاستيرادات سليمة.

## التثبيت

<div dir="ltr">

```bash
# تثبيت المهارتين معًا (على مستوى المشروع)
npx skills add quddus-larik/DirFlow

# تثبيت مهارة محددة عالميًا
npx skills add quddus-larik/DirFlow@dirflow -g -y
npx skills add quddus-larik/DirFlow@dirflow-audit -g -y
```

</div>

أو انسخ `skills/dirflow/` و/أو `skills/dirflow-audit/` إلى مجلد المهارات الخاص بالوكيل (مثل `.agents/skills/`).

## بنية المستودع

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

## الترخيص

MIT

</div>
