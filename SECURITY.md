# Security Policy & Abuse Reporting

## Reporting a Security Vulnerability

Please do **not** open a public GitHub issue containing exploit details, credentials, or sensitive URLs.

Report security issues privately through the contact details listed on the maintainer's portfolio: **https://www.cherishkumarsatpathy.me/**

Include:
- Clear description of the issue
- Steps to reproduce
- Potential impact

## Reporting Malicious or Abusive Short Links

If you encounter a NexusLink short URL pointing to phishing, malware, or illegal content:
1. Report the short code privately via the maintainer contact above (avoid posting active phishing URLs publicly).
2. Maintainers can remove confirmed abusive documents directly from MongoDB Atlas (`urls` collection by `shortCode`). NexusLink intentionally exposes **no** public administrative endpoints.

## Security & Secret Hygiene

- Never commit `.env` files, MongoDB URIs, or `RATE_LIMIT_SECRET`.
- Rotate any credential immediately if it is accidentally exposed locally or in Git history.
- Production and preview deployments must use separate MongoDB Atlas databases/users so external pull requests cannot access production data.
- Shortened URLs are public and unauthenticated; do not shorten private URLs containing secret tokens in query parameters.
