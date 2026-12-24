# Summary

Added an `OrdersModule` exposing `GET /orders` and `POST /orders`, mirroring the structure and conventions of the existing `UsersModule` in `fixtures/nestjs-api`. The original fixture directory was left untouched; all created/updated files are saved under this directory with their intended relative paths.

## Files Written

- `src/orders/dto/create-order.dto.ts` (created) — `CreateOrderDto` validated with `class-validator` (`userId`: int >= 1, `item`: non-empty string, `quantity`: int >= 1, `total`: positive number). Uses definite assignment assertions (`!:`) to match `create-user.dto.ts` and requires no packages beyond existing dependencies.
- `src/orders/orders.service.ts` (created) — `OrdersService` and `Order` interface providing in-memory `findAll()` and `create(dto)` methods with sequential IDs, explicitly mapping validated DTO fields.
- `src/orders/orders.controller.ts` (created) — `OrdersController` mounted at `@Controller('orders')` with `@Get()` (`findAll`) and `@Post()` (`create(@Body() dto: CreateOrderDto)`).
- `src/orders/orders.module.ts` (created) — `OrdersModule` registering `OrdersController` and `OrdersService`.
- `src/orders/orders.service.spec.ts` (created) — Unit tests instantiating `OrdersService` directly (matching `users.service.spec.ts`) covering creating/listing orders and verifying `CreateOrderDto` validation rules via `class-validator`'s `validate`.
- `src/app.module.ts` (updated) — Imports and registers `OrdersModule` alongside `UsersModule`.

## Notes

- Because the fixture has no `main.ts` and `UsersController` does not attach a route-level pipe, `OrdersController` matches the same pattern; ensure a global `ValidationPipe` (e.g., `app.useGlobalPipes(new ValidationPipe({ whitelist: true }))`) is configured in the application bootstrap to enforce DTO validation on incoming HTTP requests.
