# Exercise 01: Frontend Setup (Next.js + TS)

Goal: Create a minimal Next.js app from scratch.

Tasks:
1) Initialize app
```zsh
cd frontend
npm create next-app@latest . -- --ts --eslint --src-dir=false --app=false
npm install
```
2) Run dev server
```zsh
npm run dev
```
3) Add a simple page `pages/index.tsx` with a header and a placeholder table.
4) Add ESLint + Prettier configs; run lint and format.

Check your understanding:
- What does `tsconfig.json` control in a Next.js project?
- Why prefer Pages Router for now?
