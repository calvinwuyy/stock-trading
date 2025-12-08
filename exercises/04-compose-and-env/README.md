# Exercise 04: Docker Compose & Env Vars

Goal: Run Postgres + backend + frontend locally using Compose and environment variables.

Tasks:
1. Write a `docker-compose.yml` with services: `db`, `backend`, `frontend`.
2. Use `.env` to configure ports and DB credentials; avoid hardcoding secrets.
3. Add healthchecks and service dependencies (backend waits for DB).
4. Verify `docker compose up --build` runs all services.

Check your understanding:
- How does Compose interpolate variables from `.env`?
- What’s the benefit of healthchecks over `depends_on` alone?
