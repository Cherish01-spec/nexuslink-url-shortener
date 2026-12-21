const express = require('express');
const cors = require('cors');
const { connectToDatabase, isDatabaseConnected } = require('./db/connect');
const { shortenUrl, getActiveOriginalUrl } = require('./services/urlService');
const { checkDistributedRateLimit, getClientIp } = require('./services/rateLimitService');
const { validateUrl } = require('./utils/validateUrl');
const { renderExpiredPage } = require('./utils/expiredPage');

const app = express();

const HOST_HEADER_REGEX = /^[a-zA-Z0-9.-]+(:\d{1,5})?$/;

function getAllowedOrigins() {
    const raw = process.env.CORS_ORIGIN;
    if (!raw || !raw.trim()) {
        // Default: permissive for local dev; same-origin on single-project Vercel
        return ['*'];
    }
    return raw
        .split(',')
        .map((origin) => origin.trim())
        .filter(Boolean);
}

function getConfiguredBaseUrl() {
    const configured = (process.env.BASE_URL || '').trim();
    if (configured) {
        const base = new URL(configured);
        const localHttp = base.protocol === 'http:' && process.env.NODE_ENV !== 'production';
        if ((!localHttp && base.protocol !== 'https:') || base.username || base.password) {
            throw new Error('Invalid BASE_URL.');
        }
        return base.origin;
    }

    // Vercel automatically sets VERCEL_PROJECT_PRODUCTION_URL without protocol
    if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
        return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL.replace(/\/+$/, '')}`;
    }
    if (process.env.VERCEL_URL) {
        return `https://${process.env.VERCEL_URL.replace(/\/+$/, '')}`;
    }
    return '';
}

function resolveBaseUrl(req) {
    const configured = getConfiguredBaseUrl();
    if (configured) {
        return configured;
    }

    // Only fall back to request host outside production (local development)
    if (process.env.NODE_ENV !== 'production') {
        const host = req.get('host');
        if (host && HOST_HEADER_REGEX.test(host)) {
            const protocol = req.protocol === 'https' ? 'https' : 'http';
            return `${protocol}://${host}`;
        }
        const port = Number(process.env.PORT) || 8080;
        return `http://localhost:${port}`;
    }

    throw new Error('BASE_URL environment variable is required in production.');
}

function getHomeUrl() {
    return getConfiguredBaseUrl() || '/';
}

app.disable('x-powered-by');
app.set('trust proxy', 1);

// Strict baseline security headers (no third-party scripts or framing)
app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'no-referrer');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    next();
});

app.use(
    cors({
        origin: (origin, callback) => {
            const allowed = getAllowedOrigins();
            if (!origin || allowed.includes('*') || allowed.includes(origin)) {
                return callback(null, true);
            }
            return callback(null, false);
        },
        methods: ['GET', 'POST', 'OPTIONS'],
        maxAge: 86400,
    })
);

app.use(express.json({ limit: '16kb' }));

// Clean JSON parse & body size error handlers
app.use((err, req, res, next) => {
    if (err && err.type === 'entity.parse.failed') {
        return res.status(400).json({ error: 'Invalid JSON payload.' });
    }
    if (err && err.type === 'entity.too.large') {
        return res.status(413).json({ error: 'Request payload is too large.' });
    }
    return next(err);
});

app.get('/api/health', async (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('Content-Security-Policy', "default-src 'none'; frame-ancestors 'none'");
    try {
        await connectToDatabase();
        const ready = isDatabaseConnected();
        return res.status(ready ? 200 : 503).json({
            status: ready ? 'ok' : 'degraded',
            database: ready ? 'connected' : 'disconnected',
        });
    } catch {
        return res.status(503).json({
            status: 'degraded',
            database: 'disconnected',
        });
    }
});

app.post('/api/shorten', async (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('Content-Security-Policy', "default-src 'none'; frame-ancestors 'none'");

    let baseUrl;
    try {
        baseUrl = resolveBaseUrl(req);
    } catch {
        console.error('❌ Missing or invalid BASE_URL configuration');
        return res.status(500).json({ error: 'Service configuration error.' });
    }

    let baseHost = '';
    try {
        baseHost = new URL(baseUrl).hostname;
    } catch {
        baseHost = '';
    }

    // Validate before touching DB so invalid spam incurs zero database writes
    const validation = validateUrl(req.body?.originalUrl, {
        blockedHosts: [baseHost],
    });
    if (!validation.valid) {
        return res.status(400).json({ error: validation.error });
    }

    try {
        await connectToDatabase();
    } catch {
        console.error('❌ Database unavailable during /api/shorten');
        return res.status(503).json({ error: 'Database is temporarily unavailable. Please try again.' });
    }

    try {
        const clientIp = getClientIp(req);
        const rateResult = await checkDistributedRateLimit(clientIp);
        if (!rateResult.allowed) {
            res.setHeader('Retry-After', String(rateResult.retryAfterSeconds));
            return res.status(429).json({
                error:
                    rateResult.reason === 'day'
                        ? 'Daily link creation limit reached. Please try again tomorrow.'
                        : 'Too many requests. Please wait a moment and try again.',
            });
        }

        const { shortCode, expiresAt } = await shortenUrl(validation.url);
        const shortUrl = `${baseUrl}/${shortCode}`;

        return res.status(200).json({
            shortCode,
            shortUrl,
            expiresAt: expiresAt.toISOString(),
        });
    } catch {
        console.error('❌ Error while shortening URL');
        return res.status(500).json({ error: 'Failed to shorten URL.' });
    }
});

app.get('/:shortCode', async (req, res) => {
    // Prevent CDN/browser caching so expired links immediately stop redirecting
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('CDN-Cache-Control', 'no-store');
    res.setHeader('Vercel-CDN-Cache-Control', 'no-store');

    try {
        await connectToDatabase();
    } catch {
        console.error('❌ Database unavailable during redirect');
        return res.status(503).send('Service temporarily unavailable. Please try again shortly.');
    }

    try {
        const originalUrl = await getActiveOriginalUrl(req.params.shortCode);
        if (!originalUrl) {
            return res
                .status(404)
                .setHeader('Content-Type', 'text/html; charset=utf-8')
                .setHeader(
                    'Content-Security-Policy',
                    "default-src 'none'; style-src 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; frame-ancestors 'none'"
                )
                .send(renderExpiredPage(getHomeUrl()));
        }

        // Defense in depth: re-validate stored destination before redirecting
        const validation = validateUrl(originalUrl);
        if (!validation.valid) {
            return res
                .status(404)
                .setHeader('Content-Type', 'text/html; charset=utf-8')
                .send(renderExpiredPage(getHomeUrl()));
        }

        return res.redirect(302, validation.url);
    } catch {
        console.error('❌ Error during redirect lookup');
        return res.status(500).send('Unable to resolve link.');
    }
});

module.exports = app;
