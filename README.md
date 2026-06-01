# Ledger — Demo

A **showcase-only** build of the Ledger personal-finance PWA.

### ▶️ Live demo: **https://vinod200225.github.io/LedgerDemo/**

> ⚠️ Everything in this build is **fake**. There are no real amounts, no real
> people, **no Google Sheets links, no API keys, and no backend**. It runs
> entirely on local demo data and is meant purely for demonstration.

---

## Install as a home-screen app (PWA)

Open the [live demo](https://vinod200225.github.io/LedgerDemo/) on your phone:

- **iPhone / iPad (Safari):** tap **Share** → **Add to Home Screen**
- **Android (Chrome):** tap the **⋮** menu → **Install app** / **Add to Home screen**
- **Desktop (Chrome/Edge):** click the **install icon** in the address bar

It installs standalone (no browser bar) with its own app icon.

---

## Logins — and the hidden account

The login screen looks like a **normal single-password login**. It does **not**
hint that a second account exists. There are two passwords:

| Password      | Opens                  | Visible on login screen? | Data file                     |
| ------------- | ---------------------- | ------------------------ | ----------------------------- |
| `Vinod@123`   | Everyday **Personal**  | (normal login)           | `src/config/demoPersonal.js`  |
| `Vinod@4115`  | **Hidden Private** 🔒  | **No — secret**          | `src/config/demoPrivate.js`   |

This is the "hidden account" feature: anyone who knows the everyday password
sees the normal account; only someone who knows the **secret** password
(`Vinod@4115`) ever discovers the private account. Both views are visually
identical — there is no badge, label, or menu item that reveals the hidden one
exists.

Each account has its own loans, transactions, budget, reminders, and salary
config. Edits are saved to your browser's `localStorage` only (namespaced per
account) — nothing leaves the device.

> To change the passwords, edit the two SHA-256 hashes in
> [`src/auth/useAuth.js`](src/auth/useAuth.js).

---

## Run it

```bash
npm install     # already installed in this folder
npm run dev     # start dev server → http://localhost:5173
```

Other commands:

```bash
npm run build    # production build into /dist
npm run preview  # preview the production build locally
```

---

## What this demo includes

- **Dashboard** — net worth, cash flow, account balances, month projection
- **Loan tracker** — per-loan payoff charts, debt-free countdown
- **Budget planner** — budget vs. actual, salary split editor
- **Calendar** — reminders (insurance, premiums, events) with local notifications
- **Projection** — month-by-month financial projection + what-if simulator
- Installable PWA (manifest + service worker), dark indigo theme

---

## What was removed vs. the original

This is a sample fork of the production app. To make it safe to share:

- ❌ Removed all Google Sheets reads/writes (`services/sheets.js`, `services/sync.js`)
- ❌ Removed the Apps Script webhook integration (`apps-script/`)
- ❌ Removed all real API keys, sheet IDs, webhooks and password hashes from `.env`
- ✅ Replaced remote sync with a local-only stub (`context/SyncContext.jsx`)
- ✅ Replaced live data with two fake datasets (`config/demoPersonal.js`, `demoPrivate.js`)
- ✅ Built-in demo passwords so it runs with zero configuration

---

## Deployment

Hosted on **GitHub Pages**. Every push to `main` triggers the workflow in
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which builds the
app and publishes `dist/` to Pages — no secrets or manual steps required. The
Vite `base` is set to `/LedgerDemo/` to match the Pages sub-path.

---

## Tech

React 18 · Vite · Tailwind CSS · Recharts · React Router v6 · vite-plugin-pwa
