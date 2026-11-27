---
title: StackLogix Demo
emoji: 🧠
colorFrom: yellow
colorTo: red
sdk: docker
pinned: false
---

# StackLogix Demo

An interactive, animated "brain" showcase of the StackLogix platform's modules, gated behind a login screen. React + Framer Motion frontend, Express + PostgreSQL backend, served together behind nginx in a single Docker container.

## Architecture

- **Frontend**: React 19, Vite, Framer Motion (animations), Lucide icons.
- **Backend**: Node.js + Express, JWT auth, bcrypt password hashing.
- **Database**: PostgreSQL (AWS RDS in production).
- **Deployment**: Single Docker container running both nginx (port 80, serves static files + reverse-proxies `/api/`) and the Node backend (port 5000, internal only).

```
Browser → nginx :80 → static React build
                     → /api/*  → Node/Express :5000 → PostgreSQL
```

## Prerequisites

- Node.js 20+
- npm
- A PostgreSQL database (local, Docker, or a hosted instance like AWS RDS)

## Running locally (frontend + backend separately)

This is the fastest way to develop.

### 1. Install dependencies

```bash
# from the repo root
npm install

# backend
cd server
npm install
cd ..
```

### 2. Configure the backend environment

Create `server/.env` (this file is gitignored):

```env
PORT=5000
DB_HOST=your-postgres-host
DB_NAME=your-db-name
DB_USER=your-db-user
DB_PASSWORD=your-db-password
DB_PORT=5432
JWT_SECRET=some-long-random-secret
CORS_ORIGIN=http://localhost:5173
```

On first boot, the server automatically creates the `users` table and seeds these demo accounts if they don't already exist:

| Email | Password |
|---|---|
| demo@stacklogix.com | admin1234 |
| sm@stacklogix.com | Stacklogix |
| kevin@stacklogix.com | Stacklogix |
| ashmi@stacklogix.com | Stacklogix |
| jash@stacklogix.com | Stacklogix |
| marketing@stacklogix.com | Stacklogix |

### 3. Start the backend

```bash
npm run server
# or, with auto-restart on file changes:
cd server && npm run dev
```

The API will be available at `http://localhost:5000`. Check it's up:

```bash
curl http://localhost:5000/api/auth/health
```

### 4. Start the frontend

In a separate terminal:

```bash
npm run dev
```

Vite will serve the app at `http://localhost:5173`. The login page automatically points at `http://localhost:5000/api/auth/login` when running on `localhost`.

Log in with any of the seeded accounts above.

## Running with Docker (production-like, single container)

This mirrors the actual deployment: nginx serves the built frontend and proxies API calls to Node, both inside one container.

```bash
docker build -t stacklogix-demo .

docker run -p 8080:80 \
  -e DB_HOST=your-postgres-host \
  -e DB_NAME=your-db-name \
  -e DB_USER=your-db-user \
  -e DB_PASSWORD=your-db-password \
  -e DB_PORT=5432 \
  -e JWT_SECRET=some-long-random-secret \
  -e CORS_ORIGIN=http://localhost:8080 \
  stacklogix-demo
```

Visit `http://localhost:8080`.

> Note: `docker-compose.yml` is written for Dokploy deployment (expects an external `dokploy-network` and env vars injected via the Dokploy dashboard) rather than local `docker compose up`.

## Building the frontend only

```bash
npm run build    # outputs to dist/
npm run preview  # preview the production build locally
```

## Project structure

```
src/
  main.jsx                     # React entry point
  App.jsx                      # top-level login-gated router
  components/
    LoginPage.jsx               # login form, calls POST /api/auth/login
    BubbleNetwork.jsx           # main interactive module diagram (root/category/sub-component bubbles)
    ExpandedBubble.jsx          # unused/legacy full-page category view
    SubComponentDetail.jsx      # unused/legacy full-page sub-component view
  data.js                       # category/sub-component tree + external links
server/
  server.js                    # Express app: auth routes, static file serving, SPA fallback
  db.js                        # PostgreSQL connection pool (reads from env vars)
  check_db.js                  # standalone DB connectivity debug script
Dockerfile                     # builds frontend, bundles nginx + Node into one image
nginx.conf                     # nginx config: static serving + /api/ proxy to Node
start.sh                       # container entrypoint: runs Node in background, nginx in foreground
docker-compose.yml             # Dokploy deployment config
```

## Known issue to fix before further use

`server/check_db.js` has a **hardcoded production database host/user/password** committed to the repo, instead of reading from environment variables like `server/db.js` does. Rotate that database password and update the script to use the shared `pool` from `db.js`.
