# Technology Stack and Architecture

## Technologies and versions

The project will use the technologies and versions below. The selection reflects the latest stable versions verified on December 9, 2026, including the latest Node.js LTS release.

| Technology | Version | Official source |
| --- | --- | --- |
| Node.js | `26.15.0` LTS | [Node.js](https://nodejs.org/en/blog/release/v26.15.0/) |
| TypeScript | `7.0.2` | [npm](https://www.npmjs.com/package/typescript/v/7.0.2) |
| NestJS (`@nestjs/core`) | `12.6.3` | [npm](https://www.npmjs.com/package/@nestjs/core/v/12.6.3) |
| PostgreSQL | `19.0` | [PostgreSQL](https://www.postgresql.org/support/versioning/) |
| pnpm | `12.28.0` | [npm](https://www.npmjs.com/package/pnpm/v/12.28.0) |
| React and React DOM | `19.3.1` | [React](https://github.com/react/react/releases/tag/v19.3.1) |
| Vite | `8.4.2` | [npm](https://www.npmjs.com/package/vite/v/8.4.2) |
| Docker Compose | `5.8.1` | [Docker](https://github.com/docker/compose/releases/tag/v5.8.1) |

## Backend and deployment

- The monorepo uses pnpm Workspaces for the frontend, backend, and shared contracts. The NestJS application is a modular monolith with a REST API and separate layers for business rules, application logic, and persistence.
- PostgreSQL uses Drizzle ORM and versioned migrations. Docker Compose runs the frontend, API, and database, with a persistent volume for the database.
- The instance receives secrets through external configuration and regularly backs up PostgreSQL to local storage. Test the restore procedure in an isolated instance.

## Financial integrity

- Store BRL amounts as integer cents, record audit timestamps in UTC, and use calendar dates for payments and due dates.
- Record completed transactions using double-entry bookkeeping. Ledger entries are the source of truth for balances, which can be recalculated from those entries.
- Record both sides of a transfer in the same transaction. Corrections preserve the original entries and record compensating entries with the author, timestamp, and values before and after the correction.
- Link each purchase to the selected credit card statement. Full payment debits the account, recognizes expenses by category, and updates the statement status in the same transaction. Repeated or concurrent payment attempts must result in a single settlement.
- A payment reversal records compensating entries and reopens the statement in the same transaction. Reports and the budget reflect the correction to the original payment.
- Unit and integration tests cover balanced ledger entries, atomic transfers, corrections, and credit card statement settlement.

## Frontend

- The web app uses React, TypeScript, and Vite. TanStack Router handles protected routes, and TanStack Query manages API queries.
- The responsive interface uses shadcn/ui and Tailwind CSS, with labels, readable contrast, and support for keyboard navigation.
