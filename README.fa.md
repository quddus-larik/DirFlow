<p align="center">
  <a href="./README.md">English</a> ·
  <a href="./README.zh-CN.md">简体中文</a> ·
  <a href="./README.es.md">Español</a> ·
  <a href="./README.ja.md">日本語</a> ·
  <a href="./README.ur.md">اردو</a> ·
  <a href="./README.ar.md">العربية</a> ·
  <strong>فارسی</strong> ·
  <a href="./README.hi.md">हिन्दी</a>
</p>

<img src="./assets/dirflow.png" alt="DirFlow" width="100%" />

<div dir="rtl">

# DirFlow

دو مهارت چند-عاملی (بر اساس استاندارد `SKILL.md`) برای پروژه‌های **JavaScript، TypeScript و Vanilla Web**:

- **`dirflow`** — کد جدید را به‌دقت با ساختار فعلی مخزن هماهنگ می‌کند (تطبیق سخت‌گیرانه + تأیید هنگام تعارض) و ساختار موجود را به هر ساختار هدف دیگری تبدیل و مرتب می‌کند.
- **`dirflow-audit`** — پایگاه کد را با رویکردی مثبت (فقط‌خواندنی) اسکن می‌کند، ساختار فعلی را به‌طور شفاف برای توسعه‌دهندگان توضیح می‌دهد و بهترین و متناسب‌ترین ساختار پوشه‌ها را برای آن اپلیکیشن یا وب‌سایت پیشنهاد می‌دهد.

سازگار با **OpenCode، Codex، Antigravity (`agy`)، Qoder، Zed، GitHub Copilot، VS Code** و هر عامل کدنویسی که از قالب `SKILL.md` پشتیبانی می‌کند.

## چرا DirFlow؟

تصور کنید یک پروژهٔ بزرگ را که با عجله ساخته شده باز می‌کنید—ده‌ها فایل در یک پوشه ریخته شده، نام‌های تصادفی، و هیچ جای مشخصی برای پیدا کردن هیچ چیز وجود ندارد. نیمی از روزتان فقط صرف جستجوی یک تابع ساده می‌شود، با این ترس که تغییر یک خط ممکن است چیزی پنهان در جای دیگری را خراب کند. سپس این مهارت را اجرا می‌کنید و در لحظه‌ای، این آشفتگی به یک نقشهٔ تمیز و قابل‌پیش‌بینی تبدیل می‌شود: مسیرها در یک جا، منطق در جایی دیگر، و ابزارهای کمکی مرتب دسته‌بندی شده‌اند. ناگهان دست از کلنجار رفتن با به‌هم‌ریختگی می‌کشید و به ساختن واقعی برمی‌گردید.

## موارد پوشش‌داده‌شده

- **فرانت‌اند و فول‌استک:** Vanilla JS/TS، React + Vite، Next.js (App Router، Pages Router، Hybrid)، Astro.js، Vue 3 + Vite، Nuxt (3 و 4)، SvelteKit
- **بک‌اند:** NestJS، Express.js، Fastify، Hono
- **معماری‌ها:** Feature-based، Component-based، Atomic Design، Feature-Sliced Design (FSD)، Layer/MVC، Domain/Module-based، Monorepos و Workspaces
- **حالت‌ها:** هماهنگ‌سازی کد جدید با قراردادهای موجود (تطبیق سخت‌گیرانه + تأیید هنگام تعارض) **و** تبدیل/مرتب‌سازی ساختار موجود به هر ساختار هدف (مانند flat ↔ feature-based ↔ component-based ↔ MVC ↔ domain/module-based ↔ FSD ↔ atomic design) با حفظ سبک‌بودن مسیرهای فریم‌ورک و سلامت ایمپورت‌ها.

## نصب

<div dir="ltr">

```bash
# نصب هر دو مهارت (در سطح پروژه)
npx skills add quddus-larik/DirFlow

# نصب یک مهارت مشخص به‌صورت سراسری
npx skills add quddus-larik/DirFlow@dirflow -g -y
npx skills add quddus-larik/DirFlow@dirflow-audit -g -y
```

</div>

یا پوشه‌های `skills/dirflow/` و/یا `skills/dirflow-audit/` را در دایرکتوری مهارت‌های عامل خود (مانند `.agents/skills/`) کپی کنید.

## ساختار مخزن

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

## مجوز

MIT

</div>
