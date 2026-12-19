# Contributing to NexusLink

Thank you for your interest in contributing to **NexusLink**!

## Development Setup

1. Fork and clone the repository.
2. Install dependencies:
   ```bash
   cd backend && npm install
   cd ../frontend && npm install
   ```
3. Copy `.env.example` to `.env` in `backend/` and configure your own **test/local** MongoDB URI (never use production credentials).
4. Start both servers:
   ```bash
   # Terminal 1 (http://localhost:8080)
   cd backend && npm run dev

   # Terminal 2 (http://localhost:5500)
   cd frontend && npm run dev
   ```

## Before Opening a Pull Request

- Never commit `.env` files, database URIs, or secrets.
- Run backend unit tests: `cd backend && npm test`
- Verify frontend build: `cd frontend && npm run build`
- Keep changes focused and preserve the existing papercraft design, accessibility, and `prefers-reduced-motion` support.
- Note that external pull requests never receive production secrets or access to the production database.

## Reporting Bugs & Security Issues

- For normal bugs or UI ideas, open a GitHub issue with steps to reproduce.
- For security vulnerabilities or malicious link reports, see [SECURITY.md](SECURITY.md).
