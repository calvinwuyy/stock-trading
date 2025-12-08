# Exercise 06: Vertical Slice — Portfolio

Goal: Implement `GET /api/portfolio/{userId}` end-to-end.

Tasks:
1. DB: Add `holdings` table if not present; seed a few rows.
2. Backend: Add repository, service, and controller returning holdings.
3. Frontend: Fetch and render a simple table with loading/empty states.
4. Tests: Integration test with Testcontainers verifies endpoint; component test verifies rendering.

Check your understanding:
- How do you model average price and share totals?
- What error and empty states should the UI show?
