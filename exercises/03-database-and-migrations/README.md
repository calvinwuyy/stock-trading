# Exercise 03: Database & Migrations

Goal: Connect backend to Postgres and create schema with Flyway.

Tasks:
- Add Flyway to your `pom.xml`.
- Create `V1__init.sql` with `users` and `holdings` tables.
- Configure `application.properties` to use env vars for DB URL, user, password.
- Verify migration runs by starting the app.

Check your understanding:
- Why use migrations instead of `ddl-auto` in production?
- What’s the difference between baseline and repeatable migrations?
