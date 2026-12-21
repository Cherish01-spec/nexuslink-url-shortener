<h1 align="center">NexusLink</h1>
<p align="center">
  <strong>Short links. Short lives.</strong><br>
  Turn a long URL into a link you can share for 24 hours.<br>
  No account, just a pair of scissors and a paper ticket.
</p>

<p align="center">
  <a href="https://github.com/Cherish01-spec/nexuslink-url-shortener/actions/workflows/ci.yml"><img alt="CI on main" src="https://img.shields.io/github/actions/workflow/status/Cherish01-spec/nexuslink-url-shortener/ci.yml?branch=main&amp;style=flat-square&amp;label=CI"></a>
  <a href="LICENSE"><img alt="MIT license" src="https://img.shields.io/badge/license-MIT-F7C344?style=flat-square"></a>
  <a href="#getting-started"><img alt="Node.js 20.19.0 or newer" src="https://img.shields.io/badge/Node.js-%3E%3D20.19.0-102C4C?style=flat-square"></a>
</p>

<p align="center">
  <a href="https://nexuslink-url-shortener.vercel.app/"><strong>Live&nbsp;demo</strong></a> &nbsp;·&nbsp;
  <a href="#features">Features</a> &nbsp;·&nbsp;
  <a href="#getting-started">Quick&nbsp;start</a> &nbsp;·&nbsp;
  <a href="#api-reference">API&nbsp;reference</a> &nbsp;·&nbsp;
  <a href="https://github.com/Cherish01-spec/nexuslink-url-shortener/issues/new?title=Bug%3A%20">Report&nbsp;bug</a> &nbsp;·&nbsp;
  <a href="https://github.com/Cherish01-spec/nexuslink-url-shortener/issues/new?title=Feature%3A%20">Request&nbsp;feature</a>
</p>

<p align="center">
  <a href="https://nexuslink-url-shortener.vercel.app/">
    <img src="./docs/assets/nexuslink-desktop.webp" width="100%" alt="NexusLink desktop homepage with red scissors, a taped URL form and a folded paper portfolio link on cobalt paper">
  </a>
</p>

## Overview

A workshop agenda or a public event handout often needs a short address for just one day. NexusLink gives each submission its own five-character code. Visitors can follow the link immediately, and the redirect stops working 24 hours later.

You can [try the public site](https://nexuslink-url-shortener.vercel.app/) without creating an account. The service keeps a record for each link, so it needs no user profile. For your own instance, run the React interface and Express API locally with MongoDB or [deploy them together on Vercel](#deployment).

> **Share public destinations only.** Anyone who knows a working short link can open it. Keep private invitations, passwords and sign-in tokens out of your URLs.

**Explore**　 [Overview](#overview) · [Features](#features) · [Tech stack](#tech-stack) · [How it works](#how-it-works) · [Architecture](#architecture) · [Link lifecycle](#link-lifecycle)<br>
**Build**　 [Getting started](#getting-started) · [Environment variables](#environment-variables) · [API reference](#api-reference) · [Project structure](#project-structure)<br>
**Run**　 [Performance](#performance) · [Security and privacy](#security-and-privacy) · [Deployment](#deployment) · [Contributing](#contributing) · [License](#license) · [Author](#author)

## Features

| On the page | Behind the paper |
| --- | --- |
| Paste a long address and press **Shorten** or Enter. | The server checks the URL and creates a random, case-sensitive code. |
| Tap the ticket to copy the complete link. | Each submission creates a new link, even for a destination you shared before. |
| Check the countdown on the ticket. | Each visit checks the deadline. MongoDB cleans up expired records automatically. |
| Get a small paper note when a link needs fixing or a limit is reached. | Shared minute and day limits apply across server instances. |
| Use the responsive form with a keyboard or touchscreen. | The artwork respects reduced motion and pauses when the tab is hidden. |
| Inspect, adapt and self-host the open-source code. | The API and static frontend can share one domain. |

## Tech stack

### Browser

<table>
  <tr>
    <td align="center" width="110"><img src="https://skillicons.dev/icons?i=react" alt="React" width="42" height="42"><br><strong>React</strong></td>
    <td align="center" width="110"><img src="https://skillicons.dev/icons?i=js" alt="JavaScript" width="42" height="42"><br><strong>JavaScript</strong></td>
    <td align="center" width="110"><img src="https://skillicons.dev/icons?i=vite" alt="Vite" width="42" height="42"><br><strong>Vite</strong></td>
  </tr>
  <tr>
    <td align="center" width="110"><img src="https://skillicons.dev/icons?i=html" alt="HTML5" width="42" height="42"><br><strong>HTML5</strong></td>
    <td align="center" width="110"><img src="https://skillicons.dev/icons?i=css" alt="CSS3" width="42" height="42"><br><strong>CSS3</strong></td>
    <td align="center" width="110"><img src="https://skillicons.dev/icons?i=svg" alt="SVG" width="42" height="42"><br><strong>SVG</strong></td>
  </tr>
</table>

React 19.3.1 runs the form and ticket. Vite 6.4.6 builds the JavaScript, HTML and CSS, and inline SVG draws the scissors, torn edges and signature.

### API

<table>
  <tr>
    <td align="center" width="110"><img src="https://skillicons.dev/icons?i=nodejs" alt="Node.js" width="42" height="42"><br><strong>Node.js</strong></td>
    <td align="center" width="110"><img src="https://skillicons.dev/icons?i=express" alt="Express.js" width="42" height="42"><br><strong>Express.js</strong></td>
    <td align="center" width="110"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/mongoose/mongoose-original.svg" alt="Mongoose" width="42" height="42"><br><strong>Mongoose</strong></td>
  </tr>
</table>

Node.js supplies secure randomness. Express 4.22.3 handles requests and redirects. Mongoose 9.13.6 models links and rate limits for MongoDB.

### Storage

<table>
  <tr>
    <td align="center" width="110"><img src="https://skillicons.dev/icons?i=mongodb" alt="MongoDB" width="42" height="42"><br><strong>MongoDB</strong></td>
    <td align="center" width="110"><img src="https://skillicons.dev/icons?i=mongodb" alt="MongoDB Atlas" width="42" height="42"><br><strong>MongoDB Atlas</strong></td>
  </tr>
</table>

MongoDB provides unique indexes, atomic updates and TTL cleanup. Atlas hosts the database for the public deployment.

### Development and deployment

<table>
  <tr>
    <td align="center" width="110"><img src="https://skillicons.dev/icons?i=git" alt="Git" width="42" height="42"><br><strong>Git</strong></td>
    <td align="center" width="110"><img src="https://skillicons.dev/icons?i=github" alt="GitHub" width="42" height="42"><br><strong>GitHub</strong></td>
    <td align="center" width="110"><img src="https://skillicons.dev/icons?i=githubactions" alt="GitHub Actions" width="42" height="42"><br><strong>GitHub Actions</strong></td>
  </tr>
  <tr>
    <td align="center" width="110"><img src="https://skillicons.dev/icons?i=npm" alt="npm" width="42" height="42"><br><strong>npm</strong></td>
    <td align="center" width="110"><img src="https://skillicons.dev/icons?i=docker" alt="Docker" width="42" height="42"><br><strong>Docker</strong></td>
    <td align="center" width="110"><img src="https://skillicons.dev/icons?i=vercel" alt="Vercel" width="42" height="42"><br><strong>Vercel</strong></td>
  </tr>
</table>

Git and GitHub track changes. GitHub Actions runs npm tests and builds. Vercel hosts the site, and the [Dockerfile](backend/Dockerfile) supports running the API separately.

Versions reflect the [frontend](frontend/package-lock.json) and [backend](backend/package-lock.json) lockfiles.

## How it works

1. Paste a long address and select **Shorten**.
2. The API validates the destination and checks the client’s rate limits.
3. Node.js draws a five-character code from 62 letters and digits.
4. MongoDB saves the destination and deadline. A duplicate code triggers a bounded retry.
5. The browser displays a ticket with the short link and time remaining.
6. Each visit to an active code redirects to the original address.
7. At 24 hours, the API stops redirecting.
8. MongoDB removes the expired document in a background sweep.

```mermaid
flowchart LR
  Paste["Paste URL"] --> Check["Validate and limit"]
  Check --> Store["Issue and save code"]
  Store --> Share["Copy ticket"]
  Share --> Open{"Still active?"}
  Open -->|Yes| Go["302 redirect"]
  Open -->|No| Gone["404 page"]
```

## Architecture

[One Vercel project](vercel.json) serves the static Vite build and routes API requests and short codes to [Express](api/index.js) on the same domain. The [Vite proxy](frontend/vite.config.js) is only used during local development.

```mermaid
flowchart TD
  V["Visitor"]
  subgraph Hosting["Vercel"]
    UI["React frontend built by Vite"]
    API["Express API"]
    Validate["Validate URL"]
    Limit["Enforce rate limits"]
    Code["Generate short code"]
    UI -->|Submit| API
    API --> Validate --> Limit --> Code
  end
  V --> UI
  V -->|Open a short link| API
  subgraph Atlas["MongoDB Atlas"]
    Counters[("Rate limits")]
    Links[("Links")]
    TTL["TTL cleanup"]
    Counters -.-> TTL
    Links -.-> TTL
  end
  Limit --> Counters
  Code --> Links
  API -->|Read active code| Links
```

## Link lifecycle

An example for a one-day workshop, using the public hostname and an illustrative code.

| Event | What happens |
| --- | --- |
| Original destination | `https://example.com/events/workshop?day=1` |
| Created on 21 Dec at 10:00 UTC | `https://nexuslink-url-shortener.vercel.app/aB3x9` |
| Before 22 Dec at 10:00 UTC | The browser receives **302 Found** with the original destination. |
| From 22 Dec at 10:00 UTC | The API returns **404**. [Preview the expired page](https://nexuslink-url-shortener.vercel.app/expired). |

Opening or copying a link never extends it. The server checks `expiresAt > now` during the lookup and checks the deadline again before returning the destination. A missing code gets the same 404 page.

MongoDB [TTL indexes](https://www.mongodb.com/docs/manual/core/index-ttl/) use `expireAfterSeconds: 0`. Cleanup is asynchronous, so a document may still exist after its redirect has stopped working.

## Getting started

Install Git, npm and a supported Node.js LTS release meeting the [minimum of 20.19.0](backend/package.json). Start a compatible local MongoDB server or create an Atlas development database with your own credentials.

**1. Clone the repository**

```sh
git clone https://github.com/Cherish01-spec/nexuslink-url-shortener.git
cd nexuslink-url-shortener
```

**2. Install the frontend dependencies**

```sh
npm --prefix frontend ci
```

**3. Install the backend dependencies**

```sh
npm --prefix backend ci
```

**4. Configure your development environment**

On a fresh clone, copy the example file. In PowerShell, use `Copy-Item backend/.env.example backend/.env`.

```sh
cp backend/.env.example backend/.env
```

In `backend/.env`, set your own `MONGODB_URI` and use `BASE_URL=http://localhost:5500` to open generated links through Vite. Replace the example `RATE_LIMIT_SECRET` with a unique value. Leave `VITE_API_URL` blank.

```sh
node -p "require('node:crypto').randomBytes(32).toString('hex')"
```

**5. Prepare and verify the database indexes**

```sh
npm --prefix backend run ensure-indexes
npm --prefix backend run db:check
```

Check for a unique index and a TTL index on each of the two collections.

**6. Start the API**

```sh
npm --prefix backend run dev
```

**7. Start Vite** in a second terminal from the repository root.

```sh
npm --prefix frontend run dev
```

**8. Open [localhost:5500](http://localhost:5500)** and shorten a public address. Vite forwards API and short-link requests to port 8080. Check [API health](http://localhost:8080/api/health) if the form cannot connect.

<details>
<summary>Run the tests and build the frontend</summary>

```sh
npm --prefix backend test
npm --prefix frontend run build
```

The Node.js tests run without database credentials. Vite writes the static site to `frontend/dist`. A working shortener also needs the API.

</details>

## Environment variables

Use [backend/.env.example](backend/.env.example) for local development. Hosting environment variables take precedence. Keep database settings and the rate-limit secret on the server. Never commit a populated `.env`.

| Name | Where and when | Safe example | Purpose |
| --- | --- | --- | --- |
| `MONGODB_URI` | Server, required | `mongodb://127.0.0.1:27017/nexuslink` | Local connection or your own Atlas URI |
| `MONGODB_DB_NAME` | Server, optional | `nexuslink` | Selects the database independently of the URI path |
| `MONGODB_MAX_POOL_SIZE` | Server, optional | `5` | Maximum pool size per MongoDB server per instance |
| `BASE_URL` | Server, set in production | `https://go.example` | Public origin used in generated links |
| `RATE_LIMIT_SECRET` | Server, required for consistent limits | `<your-random-secret>` | Stable HMAC key shared by all instances in one environment |
| `RATE_LIMIT_MINUTE_MAX` | Server, optional | `10` | Maximum submissions per client per UTC minute |
| `RATE_LIMIT_DAY_MAX` | Server, optional | `100` | Maximum per client per UTC day |
| `CORS_ORIGIN` | Server, optional | `https://go.example` | Comma-separated allowed origins. Blank permits all origins. |
| `PORT` | Standalone server, optional | `8080` | Local listening port |
| `NODE_ENV` | Server, environment-specific | `development` | Production disables the request-host fallback |
| `VITE_API_URL` | Browser build, optional | Leave blank | Set only for a separate API origin, as in [frontend/.env.example](frontend/.env.example) |

Without `BASE_URL`, the server tries `VERCEL_PROJECT_PRODUCTION_URL` then `VERCEL_URL`. Set the origin explicitly for each deployment environment so preview links stay on preview. Without a shared secret, the limiter falls back to an instance-local random key.

## API reference

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/shorten` | Create a fresh 24-hour link |
| GET | `/:shortCode` | Follow a public link or get the expired page |
| GET | `/api/health` | Check the database connection |

The examples use the local API and assume `BASE_URL=http://localhost:5500`. Replace the origin with your deployment for HTTPS. The curl commands use Bash. A PowerShell example follows the first request.

### POST /api/shorten

Send the required string field `originalUrl` in a JSON body. The server trims whitespace, adds HTTPS to a bare domain and accepts at most 2,048 characters. It rejects embedded credentials, control characters and short links on its own configured host.

```sh
curl -i http://localhost:8080/api/shorten -H "Content-Type: application/json" --data '{"originalUrl":"https://example.com/events/workshop?day=1"}'
```

A successful request returns **200 OK** with a UTC deadline.

```json
{
  "shortCode": "aB3x9",
  "shortUrl": "http://localhost:5500/aB3x9",
  "expiresAt": "2026-12-22T10:00:00.000Z"
}
```

| Status | Meaning |
| --- | --- |
| 400 | Malformed JSON or invalid URL. Example response `{"error":"Only HTTP and HTTPS URLs are allowed."}` |
| 413 | JSON body exceeds 16 KiB |
| 429 | Minute or daily limit reached. Wait the number of seconds in `Retry-After`. |
| 500 | Invalid server configuration or the write could not complete |
| 503 | Database connection unavailable |

<details>
<summary>Send the same request with PowerShell</summary>

```powershell
$body = @{ originalUrl = 'https://example.com/events/workshop?day=1' } | ConvertTo-Json
Invoke-RestMethod -Method Post -Uri http://localhost:8080/api/shorten -ContentType 'application/json' -Body $body
```

</details>

### GET /:shortCode

Use the exact, case-sensitive code from your response. No request body is needed. New codes are five letters or digits. Existing codes of 4–16 letters, digits, underscores or hyphens remain routable, excluding reserved names.

```sh
curl -i http://localhost:8080/aB3x9
```

```http
HTTP/1.1 302 Found
Location: https://example.com/events/workshop?day=1
Cache-Control: no-store
```

Missing, expired or unsafe records return **404** with an HTML page. A database connection failure returns **503** and an unexpected lookup failure returns **500**.

### GET /api/health

Check whether the API can connect to MongoDB. No request body is needed.

```sh
curl -i http://localhost:8080/api/health
```

| Status | JSON response |
| --- | --- |
| 200 | `{"status":"ok","database":"connected"}` |
| 503 | `{"status":"degraded","database":"disconnected"}` |

## Performance

- **Browser** — Ordinary typing stays outside React state. The paper corners move on tablets and desktops and stay still on phones or with reduced motion enabled. The signature draws once, and the ticket uses the creation response directly.
- **Creation** — Warm requests reuse a connection pool. A single atomic update handles both limits for new client buckets, followed by an insert. Pre-upgrade buckets keep their separate counters until the UTC day ends.
- **Redirects** — A single indexed, lean lookup returns the destination and expiration. No click record is written. Index preparation runs at deployment or local startup.

## Security and privacy

- [Node.js `crypto.randomInt`](https://nodejs.org/api/crypto.html#cryptorandomintmin-max-callback) selects each Base62 character without modulo bias. A unique index enforces uniqueness. The service skips reserved names and retries code collisions within five attempts.
- Five characters give **916,132,832** possible strings before exclusions, 3,844 times fewer than seven characters. Shorter codes are easier to guess. Codes can be reused after cleanup, so never use a short link as an access credential.
- The API rechecks the destination before redirecting and sends no-store headers to browsers and CDNs. The interface shows recovery steps without exposing internal errors.
- Link documents contain the URL, code and timestamps. The limiter stores an HMAC-derived client key, daily count and most recent minute bucket with its count. The bucket resets on the next active minute. The daily record is eligible for cleanup one hour after UTC midnight. These collections contain no raw IP addresses or click histories.
- Icons8 and Google Fonts receive browser requests for graphics and type. Icon requests omit the referrer. Hosting and database providers may retain logs and backups on independent schedules. Use [SECURITY.md](SECURITY.md) for private vulnerability and abuse reports.

## Deployment

1. Create a MongoDB Atlas cluster and a database user scoped to the application database. Configure network access for the deployment and grant the permissions needed to create and verify indexes. Use separate databases and credentials for preview and production.
2. Import [the repository](https://github.com/Cherish01-spec/nexuslink-url-shortener) into Vercel. Keep **Root Directory** at the repository root. Use the commands in [vercel.json](vercel.json) and a supported Node.js LTS version.
3. Set `MONGODB_URI`, `MONGODB_DB_NAME`, `RATE_LIMIT_SECRET` and the HTTPS `BASE_URL` for the appropriate environment. Keep `VITE_API_URL` blank for a single domain. The build needs database access for index preparation.
4. Check [function placement](https://vercel.com/docs/functions/configuring-functions/region). This repository selects Mumbai (`bom1`). Change `regions` if your database is elsewhere.
5. Deploy to preview first. Confirm all four indexes in the build logs. Test health, create a public test link, inspect its 302 and `no-store` headers, then check a missing code and `/expired`. Repeat the checks after production deployment.

<details>
<summary>What Vercel runs</summary>

| Setting | Value |
| --- | --- |
| Install | `npm --prefix backend ci --omit=dev && npm --prefix frontend ci --include=dev` |
| Build | `npm --prefix backend run ensure-indexes && npm --prefix frontend run build` |
| Static output | `frontend/dist` |
| Node.js function | `api/index.js` |

For a shorter hostname, add an available alias in **Settings → Domains**, verify it, set `BASE_URL` to its HTTPS origin and redeploy. Keep the previous hostname serving existing links for at least 24 hours after the last link issued on it.

</details>

## Project structure

```text
nexuslink-url-shortener/
├── frontend/              React application, artwork and Vite proxy
├── backend/
│   ├── app.js             Shared Express application
│   ├── server.js          Standalone server
│   ├── config/            Environment loading
│   ├── db/                Connection pool
│   ├── models/            Link and rate-limit schemas
│   ├── services/          Codes, expiry and counters
│   ├── utils/             Validation and HTML 404 page
│   ├── scripts/           Database checks, indexes and expiry migration
│   └── test/              Node.js tests
├── api/index.js           Vercel function entry point
├── docs/assets/           Desktop preview
├── .github/               CI workflow and Dependabot
├── vercel.json            Routing, region and build settings
├── CONTRIBUTING.md
├── SECURITY.md
├── LICENSE
└── README.md
```

## Contributing

[Report a bug or suggest a feature](https://github.com/Cherish01-spec/nexuslink-url-shortener/issues). To contribute code, fork the repository, create a branch and run the tests and production build. Check the layout on a small screen and with reduced motion before opening a pull request. See [CONTRIBUTING.md](CONTRIBUTING.md).

Please send security issues and abuse reports through the private channel in [SECURITY.md](SECURITY.md).

## License

NexusLink is released under the [MIT License](LICENSE) © 2026 Cherish Kumar Satpathy.

- **[Icons by Icons8](https://icons8.com/)** — The interface embeds [Papercut PNGs](https://icons8.com/icons/papercut) from the Icons8 CDN. The icons in the application and screenshot retain their [Icons8 licence](https://icons8.com/license). Keep the visible credit on every page using them. Do not redistribute standalone icons. If you supply a finished product containing Icons8 artwork to a third party, include the [full agreement](https://chat.icons8.com/hc/icons8-support/articles/5534926-universal-multimedia-license-agreement-for-icons8?theme=light) and obtain their express agreement to its terms.
- The chain in the NexusLink wordmark uses the [Phosphor MIT licence](frontend/src/components/PaperNav.jsx). The interface uses Fraunces, Plus Jakarta Sans and Caveat from Google Fonts.
- The technology grid uses [Skill Icons](https://github.com/tandpfun/skill-icons) and [Devicon](https://devicon.dev/) for identification. The trademarks belong to their respective owners.

## Author

<p align="center">
  Designed and crafted by <strong>Cherish Kumar Satpathy</strong><br><br>
  <a href="https://github.com/Cherish01-spec"><img alt="Cherish01-spec on GitHub" src="https://img.shields.io/badge/Cherish01--spec-102C4C?style=flat-square&amp;logo=github&amp;logoColor=white"></a>
  <a href="https://www.cherishkumarsatpathy.me/"><img alt="Cherish Kumar Satpathy’s portfolio" src="https://img.shields.io/badge/Portfolio-F7C344?style=flat-square&amp;logo=googlechrome&amp;logoColor=102C4C"></a>
</p>

<p align="center"><em>Shorten. Share. Simplify.</em> &nbsp;·&nbsp; <a href="#overview">Back to overview</a></p>
