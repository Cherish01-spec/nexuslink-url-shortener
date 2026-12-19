# NexusLink — Open-Source 24-Hour URL Shortener

A public, open-source, no-login URL shortener with a handcrafted paper-cutout UI, deployed as a **single Vercel project** backed by **MongoDB Atlas** with automatic **24-hour TTL expiration** and **zero analytics**.

- **Author:** Cherish Kumar Satpathy ([cherishkumarsatpathy.me](https://www.cherishkumarsatpathy.me/))
- **License:** [MIT](LICENSE)

## Features

- Shorten long `http://` / `https://` URLs into 7-character Base62 links (`62^7 ≈ 3.52T` combinations)
- **Automatic 24-hour expiration** (`expiresAt = createdAt + 86,400,000 ms`) via native MongoDB TTL indexes **and** strict `expiresAt > now` enforcement on every redirect
- Friendly scrapbook-styled expired/404 page: **"Snip! This link is gone."**
- **Distributed MongoDB rate limiting** across serverless instances (`10/min` & `100/day` default, HMAC-SHA256 pseudonymous client hash, auto-expiring TTL buckets)
- Strict URL parser validation (rejects non-HTTP(S), embedded credentials, control chars, > 2048 chars, and recursive NexusLink links)
- Zero login, zero cookies, zero click analytics, zero background cron jobs
- One-click clipboard copy (with legacy fallback) and live expiration countdown returned from the backend
- Handcrafted paper-cutout UI with seamless paper textures, animated layers/scissors, handwritten signature, interactive paper-peel portfolio link, and `prefers-reduced-motion` support

## Architecture

Single Vercel project + single domain serving both the React frontend and the Express serverless function:

```mermaid
flowchart LR
  User["Visitor / Browser"] --> Edge["Vercel Edge Routing (vercel.json)"]
  Edge -->|"GET /, /expired, /assets/*"| SPA["React + Vite Frontend (frontend/dist)"]
  Edge -->|"POST /api/shorten, GET /api/health"| API["Express Serverless Function (api/index.js)"]
  Edge -->|"GET /:shortCode"| API
  API --> Validate["URL & Short-Code Validator"]
  API --> RateLimit["MongoDB Rate Limiter (HMAC-SHA256, TTL)"]
  API --> Atlas[("MongoDB Atlas (urls & ratelimits, TTL 0)")]
  API -->|"302 + no-store"| Dest["Original External URL"]
  API -->|"404 (expired/missing)"| Gone["Scrapbook Expired Page"]
```

## Technology Stack

- **Frontend:** React 19, Vite 6, `react-icons` (`react-icons/fc`), CSS Custom Properties, SVG
- **Backend:** Node.js `>=20.19.0`, Express 4, Mongoose 9 (`mongodb ~7.9`), `cors`, `dotenv`
- **Database:** MongoDB Atlas (native TTL indexes on `urls.expiresAt` and `ratelimits.expiresAt`)
- **Hosting:** Vercel (single project: static frontend + `api/index.js` serverless function)
- **Container (optional):** Docker (`node:22-alpine`, non-root `USER node`)

## Project Structure

```text
nexuslink/
├── api/index.js                    # Vercel Serverless Function entrypoint
├── vercel.json                     # Single-project routing & build config
├── backend/
│   ├── config/env.js               # cwd-independent dotenv loader & URI classifier
│   ├── db/connect.js               # Serverless-cached Mongoose pool + index ensure
│   ├── models/
│   │   ├── Url.js                  # originalUrl, shortCode (unique), createdAt, expiresAt (TTL)
│   │   └── RateLimit.js            # key (unique), count, expiresAt (TTL)
│   ├── services/
│   │   ├── urlService.js           # 24h TTL creation, Base62 codes, strict expiry lookup
│   │   └── rateLimitService.js     # Atomic distributed MongoDB limiter (HMAC hashed ID)
│   ├── utils/
│   │   ├── validateUrl.js          # Strict URL parser & safety checks
│   │   └── expiredPage.js          # Scrapbook HTML 404 page for expired/:shortCode
│   ├── scripts/
│   │   ├── checkDatabase.js        # Read-only redacted DB & TTL diagnostic
│   │   ├── ensureIndexes.js        # Explicit Atlas unique + TTL index verifier
│   │   └── migrateExpiresAt.js     # Safe dry-run migration for legacy records
│   ├── test/urlShortener.test.js   # Built-in node:test suite (20 tests)
│   ├── app.js                      # Shared Express app (Vercel & local)
│   ├── server.js                   # Local dev HTTP server
│   ├── Dockerfile
│   ├── .dockerignore
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── public/robots.txt
│   ├── src/
│   │   ├── assets/textures/        # Local seamless paper textures
│   │   ├── components/             # Papercraft UI, Signature, PaperPeel, ExpiredLinkPage
│   │   ├── styles/                 # Design tokens & papercraft CSS
│   │   ├── utils/validateUrl.js    # Client-side validation helper
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── vite.config.js              # Local /api + 7-char Base62 proxy to :8080
│   ├── .env.example
│   └── package.json
├── .github/
│   ├── workflows/ci.yml
│   └── dependabot.yml
├── CONTRIBUTING.md
├── SECURITY.md
├── LICENSE
└── .gitignore
```

## API Documentation

### `POST /api/shorten`
Request:
```json
{ "originalUrl": "https://example.com/some/long/path" }
```
Response (`200 OK`):
```json
{
  "shortCode": "Kx7aP2m",
  "shortUrl": "https://your-project.vercel.app/Kx7aP2m",
  "expiresAt": "2026-12-20T10:00:00.000Z"
}
```
- **Duplicate policy:** Every request creates a fresh independent short code with its own 24-hour `expiresAt`. It never mutates or extends any existing link.
- Error responses: `400` invalid URL/JSON, `413` payload > `16kb`, `429` rate limit exceeded (`Retry-After` header), `503` database unavailable.

### `GET /:shortCode`
- Active (`expiresAt > now`): `302` redirect with `Cache-Control: no-store`, `CDN-Cache-Control: no-store`, and `Vercel-CDN-Cache-Control: no-store`.
- Expired / nonexistent / reserved: `404` friendly scrapbook HTML page (`Snip! This link is gone.`).

### `GET /api/health`
Returns `{ "status": "ok", "database": "connected" }` (`200`) or `503` when MongoDB is unavailable.

## Local Installation & Setup

### Prerequisites
- Node.js `>=20.19.0`
- Local MongoDB or your own MongoDB Atlas cluster

```bash
# 1. Backend (http://localhost:8080)
cd backend
npm install
cp .env.example .env      # PowerShell: Copy-Item .env.example .env
# Edit backend/.env with your MONGODB_URI and RATE_LIMIT_SECRET
npm run db:check          # Read-only DB & index check
npm run dev

# 2. Frontend (http://localhost:5500 — proxies /api and short codes to :8080)
cd frontend
npm install
npm run dev
```

### Environment Variables

**Backend (`backend/.env` locally, Vercel Production settings when deployed):**

| Variable | Required | Default | Notes |
| :--- | :---: | :--- | :--- |
| `MONGODB_URI` | Yes | — | Never prefix with `VITE_` or commit to Git |
| `MONGODB_DB_NAME` | No | `nexuslink` | Target MongoDB database |
| `MONGODB_MAX_POOL_SIZE` | No | `5` | Serverless pool limit |
| `BASE_URL` | Prod | — | Public backend/site origin (no trailing slash) |
| `RATE_LIMIT_SECRET` | Prod | Ephemeral (dev) | Long random secret for HMAC-SHA256 IP hashing |
| `RATE_LIMIT_MINUTE_MAX` | No | `10` | Links created per minute per client |
| `RATE_LIMIT_DAY_MAX` | No | `100` | Links created per day per client |
| `CORS_ORIGIN` | No | `*` (dev) | Comma-separated origins; blank for same-origin Vercel |

**Frontend (`frontend/.env.example`):**
- `VITE_API_URL` *(leave blank for same-origin Vercel and Vite dev proxy)*

## MongoDB Atlas Setup

1. Create a free M0 cluster in MongoDB Atlas.
2. Under **Database Access**, create a dedicated least-privilege user with `readWrite` on database `nexuslink` only.
3. Under **Network Access**, restrict egress as tightly as your host supports (standard Vercel Functions use dynamic IPs, so without Static IPs/PrivateLink allow `0.0.0.0/0` paired with a strong password and least-privilege role).
4. Use a **separate database/user** for Preview vs. Production deployments.
5. Run `npm run ensure-indexes` from `backend/` once to create and verify all unique and TTL indexes.

## Vercel Deployment

1. Import this GitHub repository into Vercel with **Root Directory** set to `.` (repository root).
2. `vercel.json` automatically configures:
   - Install Command: `npm --prefix backend ci && npm --prefix frontend ci`
   - Build Command: `npm --prefix frontend run build`
   - Output Directory: `frontend/dist`
   - Serverless Function: `api/index.js` (runtime backend files only; `.env`, tests, scripts, and Docker files excluded)
3. Configure the required **Production** environment variables listed above in Vercel.
4. Deploy and verify `/`, `/api/health`, `POST /api/shorten`, `GET /:shortCode` (`302` + `no-store`), unknown code (`404`), and `/expired`.

## Testing & Diagnostics

```bash
cd backend
npm test                  # 20 unit & boundary tests (node:test)
npm run db:check          # Read-only redacted DB & TTL index diagnostic
npm run ensure-indexes    # Create & verify unique + TTL indexes

cd frontend
npm run build             # Production Vite build
```

## Automatic 24-Hour Expiration

Every short link stores `createdAt` and `expiresAt = createdAt + 86,400,000 ms` from a single server-side UTC timestamp:
- **Immediate enforcement:** Every `GET /:shortCode` requires `expiresAt > now` in MongoDB and in application code, returning `404` immediately at expiration even before physical cleanup.
- **Native cleanup:** MongoDB's TTL index (`{ expiresAt: 1 }, { expireAfterSeconds: 0 }`) automatically sweeps expired documents in the background (~every 60s).
- **No extension:** Visiting, refreshing, copying, or duplicating a link never extends an existing short link's expiration.

## Privacy & Data Retention Limitations

- `urls` stores only `originalUrl`, `shortCode`, `createdAt`, and `expiresAt`.
- `ratelimits` stores only an HMAC-SHA256 client key hash, `count`, and `expiresAt` (auto-expiring via TTL).
- **No raw visitor IPs, user agents, cookies, referrers, or click analytics are stored.**
- Hosting/database provider infrastructure logs and backups follow the provider's own retention policies and may persist beyond 24 hours.
- Short links are public and unauthenticated; do not shorten URLs containing private secrets in query parameters.

## Contributing & Security Reporting

- **Contributing:** See [CONTRIBUTING.md](CONTRIBUTING.md).
- **Security & Abuse Reporting:** See [SECURITY.md](SECURITY.md) (no public admin endpoints exist; confirmed abusive links are removed directly in Atlas by the maintainer).

## License

Released under the [MIT License](LICENSE) — Copyright (c) 2026 **Cherish Kumar Satpathy**.

*Third-party notes:* Google Fonts (`Fraunces`, `Plus Jakarta Sans`, `Caveat`) are loaded via Google Fonts under SIL Open Font License; icons are from `react-icons` (`Icons8 Flat Color Icons`).

## Author

Crafted by **Cherish Kumar Satpathy** — [https://www.cherishkumarsatpathy.me/](https://www.cherishkumarsatpathy.me/)
