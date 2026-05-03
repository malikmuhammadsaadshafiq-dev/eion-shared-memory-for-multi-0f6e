<div align="center">

![hero](.github/assets/hero.svg)

# Eion: Shared Memory for Multi-Agent Systems

### Distributed shared memory storage layer designed specifically for multi-agent systems. Enables seamless state synchronization, context sharing, and collaborative memory management across autonomous agents operating in parallel environments.

**Repo:** <https://github.com/malikmuhammadsaadshafiq-dev/eion-shared-memory-for-multi-0f6e>

![Next.js 14](https://img.shields.io/badge/Next.js%2014-black?style=for-the-badge&logo=next.js&logoColor=white) ![React 18](https://img.shields.io/badge/React%2018-20232a?style=for-the-badge&logo=react&logoColor=61dafb) ![TypeScript](https://img.shields.io/badge/TypeScript-3178c6?style=for-the-badge&logo=typescript&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-06b6d4?style=for-the-badge&logo=tailwind-css&logoColor=white) ![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white) ![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white) ![MIT-License](https://img.shields.io/badge/MIT-License-10b981?style=for-the-badge&logo=open-source-initiative&logoColor=white)

</div>

---

## What is this?

Distributed shared memory storage layer designed specifically for multi-agent systems. Enables seamless state synchronization, context sharing, and collaborative memory management across autonomous agents operating in parallel environments.

This repository was generated end-to-end by **[MVP Factory](https://github.com/malikmuhammadsaadshafiq-dev)** — eight specialized AI agents that research a real-world demand signal, design the system, write the code, test it, and ship it to Vercel.

## ✅ What works right now

- The frontend renders at **the deployed Vercel URL** as soon as Vercel finishes the first build.
- ⚠️ The code reads 2 env var(s): `CI`, `DATABASE_URL`. These **must be set on the Vercel project** (_Settings → Environment Variables_) — otherwise the live URL will return 500 wherever those values are touched. See the *Environment variables* section below for where to obtain each.

## Architecture

<div align="center">

![architecture](.github/assets/architecture.svg)

</div>

| Layer | Technology | Where it runs |
|-------|------------|---------------|
| Frontend | Next.js 14 + Tailwind | Vercel Edge / CDN |
| Backend | None — frontend only | n/a |
| Storage | none | n/a |

This product has **no backend service**. Everything is a static or client-rendered Next.js app served from Vercel's edge.

## 🚀 Quick start (5 minutes)

### Prerequisites

- **Node.js 18+** — verify with `node --version`
- **Git**

### 1. Clone

```bash
git clone https://github.com/malikmuhammadsaadshafiq-dev/eion-shared-memory-for-multi-0f6e
cd eion-shared-memory-for-multi-0f6e
```

### 2. Install

```bash
npm install
```

### 3. Configure environment

```bash
cp .env.local.example .env.local
```

Open `.env.local` and fill in the real values (see *Environment variables* below for where to get each one).

### 4. Run

```bash
npm run dev
```

Open <http://localhost:3000>.

## Environment variables

Set these locally in `.env.local` **and** on the Vercel project (Settings → Environment Variables). The repo ships with a fully-commented `.env.local.example` template — `cp .env.local.example .env.local` and fill it in.

| Variable | Where to get it |
|----------|-----------------|
| `CI` | See the code for what this should be |
| `DATABASE_URL` | Vercel Postgres / Neon / Supabase connection string |

## 📦 Deploy your own copy

### Option A — One-click via Vercel (easiest)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/malikmuhammadsaadshafiq-dev/eion-shared-memory-for-multi-0f6e)

1. Click the button (or open <https://vercel.com/new>) and import the repo.
2. On the Vercel import screen, paste the env vars listed under *Environment variables* above. Vercel will then build and serve the deployment.
3. Vercel auto-deploys on every push to `main` from then on.

### Option B — Vercel CLI

```bash
npm i -g vercel
git clone https://github.com/malikmuhammadsaadshafiq-dev/eion-shared-memory-for-multi-0f6e
cd eion-shared-memory-for-multi-0f6e
vercel link
# Push the env vars to Vercel (run once per var, paste the value when prompted):
vercel env add CI
vercel env add DATABASE_URL

vercel --prod
```

## 🏭 Going to production

- **Wire up real keys.** The deployed URL will surface 500s on any code path that touches an unset env var. Set every variable from the *Environment variables* table inside Vercel before sharing the link.
- **Custom domain.** Vercel project → Settings → Domains → Add. The `.vercel.app` URL works fine for testing but is rate-limited and not great for branding.
- **Analytics.** Vercel Web Analytics is one click away under the project's Analytics tab. Plausible / PostHog are also a 5-line snippet drop-in.

## Project structure

```
api/
  __init__.py
  auth.py
  database.py
  eion_sdk.py
  index.py
  models.py
  requirements.txt
  routes/
  ... (3 more)
e2e/
  dashboard.spec.ts
  integration.spec.ts
  landing.spec.ts
  playground.spec.ts
next.config.js
package.json
playwright.config.ts
postcss.config.js
src/
  app/
  components/
tailwind.config.js
tsconfig.json
```

## API surface

_No HTTP API — this is a frontend-only app._

## 🛠 Troubleshooting

| Issue | Fix |
|-------|-----|
| `'next' is not recognized` | You skipped step 2 — run `npm install`. |
| `Module not found` errors | Run `npm install` again, then delete `.next/` and retry. |
| Port 3000 already in use | `npx kill-port 3000`, or run with `PORT=3001 npm run dev`. |
| Live URL returns 500 on a real action | Env vars not set on Vercel. Project → Settings → Environment Variables → add the keys from the table above, then redeploy. |

## For AI agents reading this repo

- **Stack:** Next.js 14 frontend + None — frontend only
- **Run locally:** `npm install && npm run dev` (port 3000)
- **Backend lives at:** `(no backend)`
- **Backend runs as:** n/a
- **No long-running server processes** — every request hits a fresh function instance.
- **Storage:** none
- **Required env vars:** `CI`, `DATABASE_URL`

## License

MIT — generated autonomously by [MVP Factory](https://github.com/malikmuhammadsaadshafiq-dev).
