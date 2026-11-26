# PizzaDash 🍕

Management dashboard for our pizzeria: online ordering, kitchen board, menu, customers, inventory, reports and an admin panel.

> **This is a workshop project.** The app works, but over the years many people added to it in a hurry.
> The task for participants is in [WORKSHOP.md](WORKSHOP.md).

## Tech stack

React 18, TypeScript 5, MUI, Vite, and [json-server](https://github.com/typicode/json-server) as a fake REST API.

## Getting started

Requirements: Node.js 18+ (tested on Node 22) and npm 10.

```bash
npm install
npm run db:reset   # generates db.json with fresh data (today's orders are relative to the current date)
npm run dev        # fake API on http://localhost:3001 + app on http://localhost:3000
```

The fake API answers every request after a random 100–900 ms delay, to behave more like a real server.

## Demo accounts

| Role        | Email                  | Password   |
| ----------- | ---------------------- | ---------- |
| Client      | `anna@example.com`     | `pizza123` |
| Developer   | `dev@pizzadash.local`  | `dev123`   |
| Super admin | `boss@pizzadash.local` | `admin`    |

## Scripts

| Script                    | What it does                                                               |
| ------------------------- | -------------------------------------------------------------------------- |
| `npm run dev`             | Starts the fake API and the app                                            |
| `npm run server`          | Starts only the fake API (port 3001)                                       |
| `npm run build`           | Production build into `dist/`                                              |
| `npm run typecheck`       | TypeScript check                                                           |
| `npm run db:reset`        | Regenerates `db.json` (run it before each session to reset all changes)    |
| `npm run simulate-deploy` | Simulated CI deploy with metrics (see below)                               |

## Simulated deploy

`scripts/simulate-deploy.mjs` imitates a CI/CD pipeline and measures it:

1. clean (`dist/`, `node_modules/`)
2. clean install (`npm ci`): time, number of installed packages, `node_modules` size, deprecated packages
3. typecheck: time and number of errors
4. production build: time
5. bundle analysis: JS/CSS size (raw, gzip, brotli), number of chunks, JS loaded on first page view, source maps
6. source code statistics, and `npm audit` vulnerabilities

The results are printed and saved to `deploy-report.json`. The script uses only Node.js built-ins, so you can run it
before `npm install`. Stop the dev server first: on Windows a running server locks files in `node_modules`.

```bash
node scripts/simulate-deploy.mjs                    # full run
node scripts/simulate-deploy.mjs --skip-install     # reuse node_modules (faster)
node scripts/simulate-deploy.mjs --no-audit         # offline
node scripts/simulate-deploy.mjs --cold             # also clears the npm cache first (slow!)
```

To compare two versions of the project, run the script in both folders and then:

```bash
node scripts/simulate-deploy.mjs compare deploy-report.json ../other-version/deploy-report.json
```

Install time depends heavily on your network and the npm cache, so run both projects on the same machine, one after another.
