# Finance Dashboard UI

A polished frontend-only finance dashboard built with **React**, **Vite**, **Tailwind CSS**, **Recharts**, and **Zustand**.

## What it includes

- Dashboard overview with:
  - Total Balance
  - Income
  - Expenses
  - Time-based chart
  - Category-based chart
- Transactions section with:
  - Date
  - Amount
  - Category
  - Type
  - Search
  - Filter
  - Sort
- Role-based UI:
  - Viewer mode
  - Admin mode
  - Add/Edit/Delete actions for Admin only
- Insights section:
  - Highest spending category
  - Monthly comparison
  - One useful observation
- Optional enhancements included:
  - Dark mode
  - localStorage persistence
  - CSV export
  - JSON export
  - Smooth UI transitions

## Tech stack

- React
- Vite
- Tailwind CSS
- Recharts
- Zustand
- date-fns
- Lucide React

## Folder structure

```bash
src/
  components/
    charts/
    insights/
    layout/
    transactions/
    ui/
  data/
  pages/
  store/
  utils/
```

## Setup instructions

1. Install dependencies

```bash
npm install
```

2. Run the app locally

```bash
npm run dev
```

3. Build for production

```bash
npm run build
```

4. Preview the production build

```bash
npm run preview
```

## How the role-based UI works

- **Viewer** can only view the dashboard and transactions.
- **Admin** can add, edit, and delete transactions.
- The role can be changed from the dropdown in the header.

## Data persistence

The app stores the following in `localStorage`:
- transactions
- selected role
- dark mode preference

## Export options

The dashboard supports:
- CSV export
- JSON export

## Deployment

This project can be deployed easily on:
- Vercel
- Netlify
- GitHub Pages

## Notes

- The project uses mock data only.
- No backend is required.
- The UI is designed to stay clean, responsive, and easy to explain in an evaluation.


## Important setup note

Run `npm install` inside the `finance-dashboard-ui` folder (the folder that contains `package.json`). If you extracted a zip, make sure you are not one level above it.
