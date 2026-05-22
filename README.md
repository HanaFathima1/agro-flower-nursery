# പാനേരി — Mannuthi Agro Flower Nursery

മണ്ണുത്തി ആഗ്രോ ഫ്ലവർ നഴ്സറി — inventory and sales management. Track products, record daily sales, view history by week/month/year, and analyze business performance with charts.

## Features

- **Inventory** — Add, edit, and delete products with name, category, quantity, selling price, and cost price
- **Profit & loss tracking** — See profit from sold items and unsold stock value per product
- **Daily sales** — Record what was sold each day (product, quantity, price)
- **Historical views** — Browse sales by week, month, or year; navigate to older periods
- **Dashboard & analytics** — Revenue/profit charts, trending products, 6-month comparison, pie chart by product

## Getting started

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually http://localhost:5173).

## Data storage

All data is saved in your browser's **local storage**. It stays on this device — no server or account needed. Use the same browser to keep your records.

## Build & upload online

```bash
npm run build
```

Upload the **`dist`** folder to [Netlify](https://app.netlify.com) (drag & drop) for a free URL like `https://paneri-mannuthi.netlify.app`.

**Full steps (offline use, custom domain):** see **[DEPLOY.md](./DEPLOY.md)**.

The app works **offline** after the first online visit (PWA — install from browser menu).
