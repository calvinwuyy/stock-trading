# Stock Trading Demo — Learning Skeleton

This repository was reset to a minimal structure so you can learn by building each piece yourself. You’ll implement the app through guided exercises in small, verifiable steps.

## What’s here now

- `frontend/` and `backend/` are empty (with README placeholders).
- `exercises/` contains step-by-step guides for building the app from scratch.

## How to use this repo

1. Start with `exercises/00-cli-and-git` to tighten your CLI/Git workflow.
2. Do `exercises/01-frontend-setup` to create a minimal Next.js app.
3. Do `exercises/02-backend-setup` to scaffold a Spring Boot REST API.
4. Do `exercises/03-database-and-migrations` to add Postgres + Flyway.
5. Do `exercises/04-compose-and-env` to run the stack locally with Compose.
6. Do `exercises/05-testing` to add unit/integration/e2e tests.
7. Do `exercises/06-vertical-slice-portfolio` to ship a full end-to-end feature.

Each exercise has:

- Clear goal and tasks
- Copy-pasteable commands
- Questions to check your understanding

## Tips for success

- Make small commits and write useful messages.
- Keep a terminal open for lint/test/watch commands.
- Don’t copy code mindlessly—type it and predict the outcome first.

---

## **Reboot Scope & Success Criteria**

This reboot focuses on building senior-level habits by shipping thin, testable vertical slices end-to-end. We will intentionally reduce scope and add sophistication incrementally.

- Goals:
  - Implement a minimal portfolio app: list holdings, place buy/sell orders, view transaction history.
  - Ship each slice with unit, integration, and (eventually) e2e tests.
  - Use Docker Compose for local dev; keep CI green with lint + tests.
- Non-Goals (for now):
  - Live market integrations, real brokerage execution, multi-tenant auth, complex pricing engines.
  - Production K8s, cloud IaC; we’ll keep Compose-based local infra for learning.

### Demo Scenario

1. User visits the dashboard and sees their current holdings (symbol, shares, avg price).
2. User places a BUY for a symbol and quantity; holdings update accordingly.
3. User views transaction history to confirm the recorded trade.

### Success Criteria

- Backend: `GET /api/portfolio/{userId}`, `POST /api/orders`, `GET /api/transactions/{userId}` work against Postgres with Testcontainers integration tests.
- Frontend: Dashboard renders holdings and a simple Buy/Sell form with validation and loading/empty states.
- CI: Lint + unit tests pass; integration tests run in CI using Testcontainers; e2e added after Slice 2.

### Next Steps (Vertical Slices)

1. Slice 1 – List Portfolio: schema, repository/service, REST endpoint, frontend table, tests.
2. Slice 2 – Place Order: endpoint, validation, atomic update of holdings, UI form, tests.
3. Slice 3 – History + Observability: transactions endpoint, basic metrics and healthchecks, e2e.
