# Ledger — Sales Dashboard

A small sales-analytics dashboard built with **Next.js 15**, **TypeScript**, **Tailwind CSS**, and **Recharts**, structured around **atomic design** principles (atoms → molecules → organisms → templates → pages).

It shows monthly sales for **2022, 2023 and 2024**, switchable between **bar, line and pie** charts, with a **custom sales-threshold filter** and a toggle between **mock data** and a **live API route**.

---

## What's in this project

### Data
- `src/data/mockSales.ts` — a deterministic, seeded mock dataset (12 months × 4 categories × 4 regions × 3 years). It's modeled on the shape of public retail-sales datasets on Kaggle (an *Order Date / Category / Region / Sales* structure similar to the well-known "Superstore Sales" style datasets), since Kaggle requires an account/API key to download a CSV and this sandbox can't authenticate to Kaggle on your behalf. The file has comments explaining exactly how to swap in a real Kaggle CSV export.
- `src/app/api/sales/route.ts` — a real Next.js **API route** (`GET /api/sales?year=2024`) that serves the sales records. This demonstrates the "API integration" pattern end-to-end: the dashboard's "Live API" toggle calls this route over `fetch`, exactly like it would call any third-party API. Point the route (or the client fetcher in `src/lib/api.ts`) at a real backend/provider to go from mock to live data.

### Atomic-design component structure
```
src/components/
├── atoms/        Button, Input, Card, Badge, Label
├── molecules/     YearTabs, ChartTypeToggle, ThresholdFilter,
│                  DataSourceToggle, StatCard
├── organisms/     SalesChart (bar/line/pie via Recharts),
│                  SalesSummaryPanel, SalesDashboard (stateful, composes
│                  all of the above)
└── templates/     DashboardTemplate (page chrome / ledger header)
```

### Pages
- `src/app/page.tsx` — landing page with a link into the dashboard.
- `src/app/dashboard/page.tsx` — the dashboard page. It's intentionally thin: it renders `DashboardTemplate` and slots the `SalesDashboard` organism inside, so all the real logic lives in reusable components, not the page itself.
- `src/app/api/sales/route.ts` — the mock/API data endpoint.

### Enhancements implemented
1. **Custom filter input** — a "Minimum monthly sales" number input + slider (`ThresholdFilter`). Months below the threshold are dimmed on the bar/line charts and counted in a "Below threshold" stat card.
2. **API integration** — a working `/api/sales` route plus a `Mock data / Live API` toggle in the dashboard that fetches from it client-side (`src/lib/api.ts`), with loading and error states.
3. **Multiple chart types** — `Bar / Line / Pie` buttons switch the Recharts chart type live (`ChartTypeToggle` + `SalesChart`).

### Design
A "ledger" visual identity (paper background, navy/amber/teal palette, monospace data labels, hairline rules) — see the tokens at the top of `src/app/globals.css`.

---

## Getting started

### Requirements
- Node.js 18.18+ (Node 20+ recommended)
- npm (or pnpm/yarn if you prefer — just adjust the commands below)

### Install & run
```bash
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) — click **Open the dashboard** or go straight to `/dashboard`.

### Other scripts
```bash
npm run build   # production build
npm run start   # run the production build
npm run lint    # eslint
```

### Using a real Kaggle dataset
1. Download a CSV, e.g. [Superstore Sales](https://www.kaggle.com/datasets/rohitsahoo/sales-forecasting) or any dataset with a date, category and sales amount.
2. Save it to `data/sales.csv` in the project root.
3. Parse it in `src/data/mockSales.ts` (e.g. with the `csv-parse` package) and map each row to the `SalesRecord` shape in `src/types/sales.ts`, **or** read/parse it inside `src/app/api/sales/route.ts` and keep serving it through the existing `/api/sales` endpoint — the dashboard doesn't need to change either way.

### Pointing at a real external API
Edit `src/lib/api.ts` (`fetchSalesByYear`) to call your provider's URL instead of the local `/api/sales` route, and map its response into `SalesRecord[]`.

---

## Tech stack
- [Next.js 15](https://nextjs.org) (App Router, Turbopack)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS 4](https://tailwindcss.com)
- [Recharts](https://recharts.org) for bar/line/pie charts

## Project structure (full)
```
src/
├── app/
│   ├── api/sales/route.ts
│   ├── dashboard/page.tsx
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── atoms/
│   ├── molecules/
│   ├── organisms/
│   └── templates/
├── data/mockSales.ts
├── lib/
│   ├── api.ts
│   ├── cn.ts
│   └── salesUtils.ts
└── types/sales.ts
```
