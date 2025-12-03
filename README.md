# Stock Trading Portfolio Demo

A fullstack stock trading dashboard designed to **showcase end-to-end software development skills**, from frontend to backend, testing, and deployment. This project is intended as a **portfolio piece** for demonstrating fullstack capabilities to potential employers.

---

## **Project Overview**

Users can:

- View live stock prices and track their portfolio
- “Buy” and “Sell” stocks
- See real-time notifications for price changes and portfolio updates
- Admins can simulate market events (price jumps, news)
- Multi-language support (English / Chinese)

**Tech stack includes:**

- Frontend: React, Next.js, TypeScript, Storybook, Redux/Zustand, i18n
- Backend: Spring Boot, PostgreSQL, GraphQL with subscriptions, JWT authentication
- DevOps: Docker, GitHub Actions / Jenkins, CI/CD pipeline, Deployment to Vercel + AWS/GCP
- Testing: Jest + React Testing Library (frontend), JUnit + Mockito (backend)
- Optional enhancements: Historical charts, Leaderboard, PWA

---

## **Development Roadmap**

### **Phase 1 – Core MVP**

**Backend**

- Spring Boot + PostgreSQL setup
- Database tables: Users, Stocks, Transactions
- User registration & JWT authentication
- GraphQL API: query stocks, portfolio, transactions; mutations for buy/sell
- TDD: portfolio calculation, order validation, stock price update

**Frontend**

- Next.js + TypeScript
- Storybook for components: StockCard, PortfolioTable, BuySellForm, NotificationToast
- Basic dashboard: list stocks, show portfolio totals
- Buy/Sell forms with validation
- i18n setup (English + Chinese)
- TDD: form validation, portfolio component tests

---

### **Phase 2 – Real-Time Updates**

**Backend**

- GraphQL Subscriptions / WebSockets for:
  - Stock price updates
  - Order status updates
- TDD for subscription handlers

**Frontend**

- Subscribe to GraphQL events for real-time updates
- Display live notifications

---

### **Phase 3 – Admin Panel & Market Events**

**Backend**

- Admin authentication (role-based JWT)
- Admin mutations: add/remove stocks, trigger market events (price jumps, news)
- TDD for admin mutation logic

**Frontend**

- Admin dashboard
  - Manage stocks
  - Trigger market events
  - Display recent news/events
- Reuse Storybook components

---

### **Phase 4 – Polishing & DevOps**

- Frontend: responsive design, linting, Storybook documentation
- Backend: API documentation (Swagger / GraphQL Playground), logging
- CI/CD: Dockerize frontend + backend + DB, GitHub Actions / Jenkins pipeline
- Deployment: Vercel (frontend), AWS/GCP (backend)
- Optional monitoring/logging

---

### **Phase 5 – Optional Enhancements**

- Historical charts & portfolio performance
- Leaderboard for top portfolios
- Web push notifications for price alerts
- PWA support for mobile
- Extra language support

---

## **Skills Demonstrated**

- Frontend: React, Next.js, TypeScript, Storybook, Redux/Zustand, i18n, TDD, responsive design
- Backend: Spring Boot, GraphQL with subscriptions, JWT auth, PostgreSQL, TDD, API documentation
- Real-time: WebSockets, GraphQL Subscriptions
- DevOps: Docker, CI/CD pipelines, Deployment, Logging/Monitoring
- Testing: Jest + React Testing Library, JUnit + Mockito
- Best practices: Linting, Formatting, Security, Error Handling, Component Reusability

---

## **Getting Started**

### Prerequisites

- Node.js, npm/yarn
- Java 17+
- PostgreSQL
- Docker (optional for local dev)
- IDE: VSCode / IntelliJ recommended

### Setup

1. Clone the repo

```bash
git clone https://github.com/calvinwuyy/stock-trading.git
cd stock-trading
```
# stock-trading
