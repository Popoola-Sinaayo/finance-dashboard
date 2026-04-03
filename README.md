# Finance Dashboard

A small, interactive finance dashboard built with **React 19**, **React Router 7**, **Tailwind CSS v4**, **Zustand**, and **Recharts**. It uses **mock data** and **localStorage** persistence (transactions, role, theme) so you can explore the UI without a backend.

## Setup

Requirements: **Node.js 20+** (recommended).

```bash
npm install --legacy-peer-deps
npm run dev
```

Open the URL shown in the terminal (typically `http://localhost:5173`).

Other scripts:

- `npm run build` — production build
- `npm run start` — run the production server (after `build`)
- `npm run typecheck` — TypeScript + React Router typegen

> **Note:** This project pins tooling that expects TypeScript 5.x for peer resolution; `npm install` may require `--legacy-peer-deps` if your environment reports a peer conflict. **Recharts** pulls in **`react-is`** for production builds; it is listed in `package.json` so the bundle resolves cleanly.

## What’s included

### Dashboard overview

- **Summary cards**: total balance (income minus expenses), total income, total expenses (all-time, full dataset).
- **Balance trend**: area chart of **cumulative balance** at each month boundary in the data.
- **Spending breakdown**: donut chart plus legend for **expenses by category**.

### Transactions

- Table columns: **date**, **description**, **category**, **type** (income / expense), **amount**.
- **Search** across description, category, and amount text.
- **Filters**: type (all / income / expense) and category.
- **Sort**: by date (newest/oldest) or amount (high/low).
- **Export**: download the **currently filtered** list as CSV or JSON.

### Role-based UI (simulated)

- **Viewer**: read-only; no add/edit/delete.
- **Admin**: add transactions, edit, delete, and reset data to the built-in demo set.

Switch **Role** in the header to compare behavior. No server-side enforcement—this is front-end only for demonstration.

### Insights

- **Highest spending category** (all-time expenses).
- **Month-over-month** comparison of expense totals (current vs previous calendar month, based on today’s date and your data).
- **Average expense** per expense line (simple benchmark).

### State management

- **Zustand** store in `app/store/finance-store.ts` holds transactions, UI filters/sort/search, role, and theme.
- **Persist** middleware stores transactions, role, and theme in **localStorage** under the key `finance-dashboard`.

### UI / UX

- Responsive layout (cards stack on small screens; table scrolls horizontally when needed).
- **Empty states** for charts and the transaction table when there is no data or no matches.
- **Dark / light** theme toggle (class-based `dark` on `<html>`, aligned with Tailwind).

## Project layout (high level)

- `app/routes/home.tsx` — main route wiring.
- `app/components/finance/` — dashboard sections, dialogs, charts.
- `app/store/finance-store.ts` — state, selectors, derived metrics.
- `app/lib/` — types, formatting, CSV/JSON export helpers, seed data.

## Approach

The goal was a **clear information hierarchy**: overview first, then charts, insights, then detailed activity. **Recharts** is loaded only after client mount so chart sizing behaves reliably. **RBAC** is intentionally shallow—enough to show how the UI adapts without pretending to be real authorization.

If you extend this, natural next steps would be a real API, authentication, and moving derived metrics to tests or a small domain layer.
