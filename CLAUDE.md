# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

`clean-book-store-manager` is a POC for a cooperative bookstore management system, written as an exercise in applying Clean Architecture. The explicit goals (see `README.md`, in French) are to keep the software independent of any framework, database, or ORM, and to expose the same use cases through multiple delivery mechanisms (CLI and HTTP API). Prefer minimal, lightweight dependencies and build iteratively (YAGNI).

The domain language mixes French and English: a "Libraire" is a `Bookseller`, a "Livre" is a `Book`. Business rules and comments are often written in French — match the surrounding language when editing.

### Guiding principles (non-negotiable)

This project is, first and foremost, an exercise in **Clean Architecture** and **Domain-Driven Design**. These are hard requirements, not suggestions — every change must respect them:

- Keep the dependency rule strict: dependencies point inward only, and the domain depends on nothing. Outer concerns (frameworks, ORM, DB, HTTP) must never leak into `domain` or `application`.
- Model the problem with DDD building blocks: entities, value objects, domain services, repositories (as interfaces in the domain), and explicit invariants enforced by the entities themselves.
- Honor SRP at the actor level (`Bookseller`, `Accountant`, `Client`): a module should answer to one and only one actor.
- When a design choice trades off against Clean Architecture / DDD purity, surface the trade-off rather than silently breaking the layering.

## Commands

- `npm run dev:api` — run the HTTP API with watch (tsx), serves on `http://localhost:3000`, OpenAPI docs at `/doc`
- `npm run dev:cli` — run the CLI (e.g. `npm run dev:cli -- <command> [args]`)
- `npm test` — run all tests (`node --import tsx --test tests/**/*.test.ts`)
- Run a single test file: `node --import tsx --test tests/application/usecases/CreateAUser.test.ts`
- `npm run typecheck` — `tsc --noEmit` (also runs first in `build`)
- `npm run lint` — ESLint (also lints `.md` and `.json`)
- `npm run format` — Prettier write
- `npm run build` — typecheck then `vite build` (SSR, two entry bundles: `dist/cli.mjs`, `dist/api.mjs`)
- `npm run db:migrate:generate` — generate a Drizzle migration from schema changes
- `npm run db:migrate:apply` — apply migrations

Requires a `.env` (see `.env.exemple`): `DB_FILE_NAME` (libsql/SQLite URL) and `TOKEN_SECRET` (JWT signing secret).

## Architecture

Four layers, dependencies pointing inward only (`presentation → infrastructure → application → domain`):

- **`src/domain`** — the core. Entities (`Book`, `User`, actors `BookSeller`/`Accountant`), value objects, domain services (`PriceCalculator`), and the **repository interfaces** (`I*Repository`) that outer layers implement. Entities own their invariants: e.g. `Book.markAsAvailableForSale()` enforces the availability rule and returns a new immutable `Book` rather than mutating.
- **`src/application`** — use cases (`RegisterABook`, `SignInUser`, etc.), one class per use case. Each use case implements a **boundary interface** (`use-cases/boundaries/I*Boundary`) and exposes a single `execute(request): Promise<output>`. Also defines ports for infrastructure concerns it needs (`ICryptographyService`, `ISessionService`). Use cases orchestrate the domain; they hold no business rules of their own.
- **`src/infrastructure`** — concrete implementations: Drizzle/libsql repositories (`repositories/`), DB schema and migrations (`database/`), **mappers** (`mappers/*.mapper.ts`) that translate between persistence rows and domain objects, JWT (`JWTTokenService`), bcrypt (`BCryptPasswordHasher`), and session management.
- **`src/presentation`** — two delivery mechanisms sharing the same use cases:
  - `cli/` — Commander-based. Each command wraps one use case (`commands/*.command.ts`).
  - `api/` — Hono + `@hono/zod-openapi`. Routes grouped by resource (`routes/books.ts`, `routes/users.ts`).

### Dependency wiring (no DI container)

Dependencies are constructed and injected **by hand** at the composition root of each entry point. The CLI wires everything in `src/presentation/cli/index.ts` (look for the ASCII-art "Dependencies" / "Commands Registration" sections). The API wires per route — repositories and use cases are currently instantiated at the top of each route file (`routes/books.ts`). When adding a use case, thread the interface (not the concrete class) through the constructor and wire the concrete at the composition root.

### Errors

Custom error classes are split by layer: domain rule violations live in `src/domain/errors/` (e.g. `BookAlreadyAvailableForSaleError`), application-level failures in `src/application/errors/` (e.g. `UserDoesNotExistError`). Presentation layers translate these into HTTP responses / CLI output — e.g. `TokenVerifier` maps `SessionExpiredError` to a Hono `HTTPException(401)`.

### API auth

Protected routes use Hono `bearerAuth` with `TokenVerifier.verify`, which decodes the JWT and sets `userId` on the Hono context (typed via `AppEnv` in `api/definititions.ts`). Handlers read it with `c.get("userId")`; use cases reject when `userId` is missing.

## Conventions

- ESM throughout (`"type": "module"`). Use the `@/*` path alias for imports from `src` (configured in `tsconfig.json`, `vite.config.ts`, and tests via tsx).
- Strict TypeScript. Unused vars prefixed with `_` are ignored by ESLint.
- Tests use the built-in `node:test` runner with `node:assert`. Fakes for infrastructure ports live under `tests/.../infrastructure/` (e.g. `FakeUserRepository`, `FakePasswordHasher`); test data factories under `tests/helpers/test-factories/`. `@ngneat/falso` generates fake data. Tests target use cases and the domain against fakes — they do not hit the real database.
- Drizzle schema lives in `src/infrastructure/database/schema/*.schema.ts`; regenerate migrations after editing it rather than hand-writing SQL.

## Note

There are leftover `console.log` debug statements in some use cases/repositories (e.g. `RegisterABook`, `BookRepository`); `Book.isValidISBN` currently validates but does not throw on invalid input. Don't treat these as intentional patterns to copy.
