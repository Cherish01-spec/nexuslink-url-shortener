const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const Url = require('../models/Url');
const RateLimit = require('../models/RateLimit');
const { validateUrl, MAX_URL_LENGTH } = require('../utils/validateUrl');
const {
    LINK_TTL_MS,
    computeTimestamps,
    shortenUrl,
    getActiveOriginalUrl,
    generateShortCode,
    isValidShortCode,
    RESERVED_CODES,
} = require('../services/urlService');
const {
    hashClientId,
    getClientIp,
    checkDistributedRateLimit,
} = require('../services/rateLimitService');
const { renderExpiredPage } = require('../utils/expiredPage');

describe('validateUrl', () => {
    it('accepts valid http and https URLs', () => {
        const res1 = validateUrl('https://example.com/path');
        assert.equal(res1.valid, true);
        assert.equal(res1.url, 'https://example.com/path');

        const res2 = validateUrl('http://example.com');
        assert.equal(res2.valid, true);
        assert.equal(res2.url, 'http://example.com/');
    });

    it('defaults schemeless domains to https', () => {
        const res = validateUrl('  example.com/hello  ');
        assert.equal(res.valid, true);
        assert.equal(res.url, 'https://example.com/hello');
    });

    it('preserves query parameters and fragments', () => {
        const res = validateUrl('https://example.com/search?q=nexus&page=2#results');
        assert.equal(res.valid, true);
        assert.equal(res.url, 'https://example.com/search?q=nexus&page=2#results');
    });

    it('handles internationalized domain names safely', () => {
        const res = validateUrl('https://bücher.example/test');
        assert.equal(res.valid, true);
        assert.ok(res.url.startsWith('https://xn--bcher-kva.example/'));
    });

    it('rejects empty, whitespace-only, and non-string values', () => {
        assert.equal(validateUrl('').valid, false);
        assert.equal(validateUrl('   ').valid, false);
        assert.equal(validateUrl(null).valid, false);
        assert.equal(validateUrl({ $ne: '' }).valid, false);
    });

    it('rejects dangerous and unsupported protocols', () => {
        for (const bad of [
            'javascript:alert(1)',
            'data:text/html,<script>alert(1)</script>',
            'file:///etc/passwd',
            'ftp://example.com/file.zip',
            'vbscript:msgbox(1)',
        ]) {
            assert.equal(validateUrl(bad).valid, false, `Expected rejection for ${bad}`);
        }
    });

    it('rejects URLs containing embedded credentials', () => {
        assert.equal(validateUrl('https://user:pass@example.com').valid, false);
        assert.equal(validateUrl('https://token@example.com').valid, false);
    });

    it('rejects control characters and overlong URLs', () => {
        assert.equal(validateUrl('https://example.com/\r\nSet-Cookie: a=b').valid, false);
        const tooLong = `https://example.com/${'a'.repeat(MAX_URL_LENGTH)}`;
        assert.equal(validateUrl(tooLong).valid, false);
    });

    it('rejects recursive shortening of own short links', () => {
        const res = validateUrl('https://nexuslink.example.com/Ab12Cd3', {
            blockedHosts: ['nexuslink.example.com'],
        });
        assert.equal(res.valid, false);
    });

    it('rejects malformed or bare word inputs', () => {
        assert.equal(validateUrl('not-a-url').valid, false);
        assert.equal(validateUrl('http://').valid, false);
    });
});

describe('24-hour TTL expiration & schema indexes', () => {
    it('sets expiresAt to exactly createdAt + 86,400,000 ms', () => {
        const fixedNow = Date.UTC(2026, 11, 19, 10, 0, 0);
        const { createdAt, expiresAt } = computeTimestamps(fixedNow);
        assert.equal(LINK_TTL_MS, 86_400_000);
        assert.equal(createdAt.getTime(), fixedNow);
        assert.equal(expiresAt.getTime() - createdAt.getTime(), 86_400_000);
    });

    it('declares native MongoDB TTL index on expiresAt and unique shortCode', () => {
        const urlIndexes = Url.schema.indexes();
        const hasTtl = urlIndexes.some(
            ([fields, opts]) => fields.expiresAt === 1 && opts.expireAfterSeconds === 0
        );
        assert.equal(hasTtl, true);
        assert.equal(Url.schema.path('shortCode').options.unique, true);

        const rateIndexes = RateLimit.schema.indexes();
        const hasRateTtl = rateIndexes.some(
            ([fields, opts]) => fields.expiresAt === 1 && opts.expireAfterSeconds === 0
        );
        assert.equal(hasRateTtl, true);
    });

    it('enforces strict boundary expiration before physical TTL deletion', async () => {
        const origFindOne = Url.findOne;
        const createdMs = Date.UTC(2026, 11, 19, 10, 0, 0);
        const expiresAt = new Date(createdMs + LINK_TTL_MS);

        try {
            Url.findOne = (query) => ({
                select: () => ({
                    lean: async () => {
                        const threshold = query.expiresAt.$gt.getTime();
                        return expiresAt.getTime() > threshold
                            ? { originalUrl: 'https://example.com/ok', expiresAt }
                            : null;
                    },
                }),
            });

            // 1 ms before expiration -> active
            assert.equal(
                await getActiveOriginalUrl('Ab12Cd3', { nowMs: expiresAt.getTime() - 1 }),
                'https://example.com/ok'
            );
            // Exact expiration boundary -> rejected
            assert.equal(
                await getActiveOriginalUrl('Ab12Cd3', { nowMs: expiresAt.getTime() }),
                null
            );
            // After expiration (doc still in DB awaiting TTL) -> rejected
            assert.equal(
                await getActiveOriginalUrl('Ab12Cd3', { nowMs: expiresAt.getTime() + 60_000 }),
                null
            );
        } finally {
            Url.findOne = origFindOne;
        }
    });

    it('retries on E11000 shortCode collision and creates independent duplicate links', async () => {
        const origSave = Url.prototype.save;
        let callCount = 0;
        const saved = [];

        try {
            Url.prototype.save = async function saveStub() {
                callCount += 1;
                if (callCount === 1) {
                    const err = new Error('E11000 duplicate key');
                    err.code = 11000;
                    throw err;
                }
                saved.push({ shortCode: this.shortCode, expiresAt: this.expiresAt });
                return this;
            };

            const t1 = Date.UTC(2026, 11, 19, 10, 0, 0);
            const t2 = t1 + 3_600_000;
            const first = await shortenUrl('https://example.com/same', { nowMs: t1 });
            const second = await shortenUrl('https://example.com/same', { nowMs: t2 });

            assert.equal(saved.length, 2);
            assert.equal(first.expiresAt.getTime(), t1 + LINK_TTL_MS);
            assert.equal(second.expiresAt.getTime(), t2 + LINK_TTL_MS);
        } finally {
            Url.prototype.save = origSave;
        }
    });
});

describe('short code generation & reserved routes', () => {
    it('generates 7-character Base62 codes', () => {
        const code = generateShortCode();
        assert.equal(code.length, 7);
        assert.match(code, /^[0-9a-zA-Z]{7}$/);
        assert.equal(isValidShortCode(code), true);
    });

    it('rejects reserved route names and malformed codes', () => {
        for (const reserved of RESERVED_CODES) {
            assert.equal(isValidShortCode(reserved), false, `Expected ${reserved} to be rejected`);
        }
        assert.equal(isValidShortCode('a'), false);
        assert.equal(isValidShortCode('../etc/passwd'), false);
        assert.equal(isValidShortCode('code with space'), false);
    });
});

describe('distributed rate limiting', () => {
    it('hashes client IPs pseudonymously without storing raw IP', () => {
        const rawIp = '203.0.113.42';
        const hashed = hashClientId(rawIp);
        assert.equal(hashed.length, 24);
        assert.equal(hashed.includes(rawIp), false);
        assert.equal(hashed, hashClientId(rawIp));
    });

    it('enforces minute and day limits atomically with Retry-After', async () => {
        const origUpdate = RateLimit.findOneAndUpdate;
        const origMin = process.env.RATE_LIMIT_MINUTE_MAX;
        const origDay = process.env.RATE_LIMIT_DAY_MAX;
        const store = new Map();

        process.env.RATE_LIMIT_MINUTE_MAX = '2';
        process.env.RATE_LIMIT_DAY_MAX = '3';

        try {
            RateLimit.findOneAndUpdate = (filter, update) => ({
                lean: async () => {
                    const prev = store.get(filter.key) || { count: 0 };
                    const next = {
                        count: prev.count + (update.$inc?.count || 0),
                        expiresAt: update.$setOnInsert?.expiresAt,
                    };
                    store.set(filter.key, next);
                    return next;
                },
            });

            const t0 = Date.UTC(2026, 11, 19, 10, 0, 10);
            assert.equal((await checkDistributedRateLimit('198.51.100.7', { nowMs: t0 })).allowed, true);
            assert.equal((await checkDistributedRateLimit('198.51.100.7', { nowMs: t0 })).allowed, true);

            const minBlocked = await checkDistributedRateLimit('198.51.100.7', { nowMs: t0 });
            assert.equal(minBlocked.allowed, false);
            assert.equal(minBlocked.reason, 'minute');
            assert.ok(minBlocked.retryAfterSeconds >= 1 && minBlocked.retryAfterSeconds <= 60);

            // Raw IP must never appear in any stored rate-limit key
            for (const key of store.keys()) {
                assert.equal(key.includes('198.51.100.7'), false);
            }
        } finally {
            RateLimit.findOneAndUpdate = origUpdate;
            if (origMin === undefined) delete process.env.RATE_LIMIT_MINUTE_MAX;
            else process.env.RATE_LIMIT_MINUTE_MAX = origMin;
            if (origDay === undefined) delete process.env.RATE_LIMIT_DAY_MAX;
            else process.env.RATE_LIMIT_DAY_MAX = origDay;
        }
    });

    it('prefers Vercel edge client IP header when VERCEL env is set', () => {
        const origVercel = process.env.VERCEL;
        process.env.VERCEL = '1';
        try {
            const req = {
                headers: { 'x-vercel-forwarded-for': '198.51.100.1, 10.0.0.1' },
                socket: { remoteAddress: '127.0.0.1' },
            };
            assert.equal(getClientIp(req), '198.51.100.1');
        } finally {
            if (origVercel === undefined) delete process.env.VERCEL;
            else process.env.VERCEL = origVercel;
        }
    });
});

describe('expired link page', () => {
    it('renders the expected copy and omits sensitive details', () => {
        const html = renderExpiredPage('/');
        assert.ok(html.includes('Snip! This link is gone.'));
        assert.ok(html.includes('NexusLink links are valid for 24 hours.'));
        assert.ok(html.includes('Create a new link'));
        assert.equal(html.includes('mongodb'), false);
    });
});
