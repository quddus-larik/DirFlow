# Backend JS/TS Frameworks Reference

Check `package.json` (`"type": "module"` vs CommonJS), `tsconfig.json`
(`moduleResolution`), and entry files before creating or importing modules.

## NestJS

- NestJS is strongly module-first. Check `nest-cli.json` and `src/` to match
  existing feature module layout:
  ```text
  src/<domain>/
  ├── <domain>.module.ts
  ├── <domain>.controller.ts
  ├── <domain>.service.ts
  ├── dto/                  # e.g., create-<domain>.dto.ts, update-<domain>.dto.ts
  ├── entities/             # or schemas/
  └── <domain>.spec.ts      # or *.controller.spec.ts / *.service.spec.ts
  ```
- Cross-cutting concerns live where existing ones live (`src/common/`,
  `src/shared/`, `src/core/`, `src/config/`, `guards/`, `interceptors/`,
  `pipes/`, `filters/`, `decorators/`).
- Always register new controllers, services/providers, and imports in the
  matching `@Module({...})`—and import new feature modules into `AppModule`
  (or the parent aggregator module).
- Match the existing naming suffix pattern (`*.controller.ts`, `*.service.ts`,
  `*.module.ts`, `*.dto.ts`, `*.entity.ts`, `*.guard.ts`).

## Express.js

- Detect whether the repo uses:
  - **Layer/MVC layout:** `src/routes/`, `src/controllers/`, `src/services/`,
    `src/models/` (or `repositories/`), `src/middlewares/` (or `middleware/`),
    `src/validators/` (or `schemas/`), `src/utils/`, `src/config/`.
  - **Feature/module layout:** `src/modules/<feature>/` or `src/features/<feature>/`
    with colocated `<feature>.routes.*`, `<feature>.controller.*`,
    `<feature>.service.*`, `<feature>.schema.*` (or `routes.ts`, `controller.ts`, etc.).
- Mount new routers in the existing aggregator (`src/routes/index.*` or `src/app.*`).
- Match existing async error handling (error-handling middleware, `try/catch`
  calling `next(err)`, or wrapper utility) and validation library (Zod, Joi,
  express-validator, etc.).
- Respect ESM (`import`/`export` + `.js` extension if required by NodeNext) vs
  CommonJS (`require`/`module.exports`).

## Fastify

- Check whether `@fastify/autoload` is enabled in `src/app.*` or `src/plugins/`—
  if autoload is active, file placement and folder names directly define route
  prefixes and plugin registration order.
- Typical directories: `src/plugins/`, `src/routes/`, `src/hooks/`,
  `src/schemas/`, `src/services/`, `src/config/`.
- Match existing plugin encapsulation (`fastify-plugin` / `fp(...)` for shared
  plugins vs encapsulated routes).
- Follow existing schema/type provider style (JSON Schema, TypeBox, Zod).

## Hono

- Check target runtime in `package.json` and entry file (Node.js, Bun, Deno,
  Cloudflare Workers via `wrangler.toml`) so you do not import Node-only APIs
  into edge/Workers code.
- Typical layouts:
  - Layer-based: `src/routes/`, `src/middleware/`, `src/services/`, `src/lib/`.
  - Feature-based: `src/features/<name>/` or `src/modules/<name>/` exporting a
    chained `new Hono()` sub-app mounted via `.route('/path', subApp)`.
- Match existing validator style (`@hono/zod-validator`, `@hono/valibot-validator`,
  etc.) and context typing (`Bindings` / `Variables`).
