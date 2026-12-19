const crypto = require('crypto');
const RateLimit = require('../models/RateLimit');

const MINUTE_WINDOW_MS = 60 * 1000;
const DAY_WINDOW_MS = 24 * 60 * 60 * 1000;

// Ephemeral fallback strictly for local dev when RATE_LIMIT_SECRET is not configured
const EPHEMERAL_DEV_SECRET = crypto.randomBytes(32).toString('hex');
let warnedMissingSecret = false;

function getRateLimitSecret() {
    const configured = (process.env.RATE_LIMIT_SECRET || '').trim();
    if (configured) return configured;

    if (process.env.NODE_ENV === 'production' && !warnedMissingSecret) {
        warnedMissingSecret = true;
        console.warn('RATE_LIMIT_SECRET is not set; using ephemeral per-instance secret.');
    }
    return EPHEMERAL_DEV_SECRET;
}

function getRateLimitConfig() {
    return {
        minuteMax: Math.max(1, Number(process.env.RATE_LIMIT_MINUTE_MAX) || 10),
        dayMax: Math.max(1, Number(process.env.RATE_LIMIT_DAY_MAX) || 100),
    };
}

/**
 * Derive a pseudonymous non-reversible client identifier without storing raw IPs.
 */
function hashClientId(clientIp) {
    const normalized = typeof clientIp === 'string' && clientIp.trim() ? clientIp.trim() : 'unknown';
    return crypto
        .createHmac('sha256', getRateLimitSecret())
        .update(normalized)
        .digest('hex')
        .slice(0, 24);
}

/**
 * Extract client IP preferring Vercel's trusted edge header when deployed on Vercel.
 */
function getClientIp(req) {
    if (process.env.VERCEL) {
        const vercelForwarded = req.headers['x-vercel-forwarded-for'];
        if (typeof vercelForwarded === 'string' && vercelForwarded.trim()) {
            return vercelForwarded.split(',')[0].trim();
        }
        const realIp = req.headers['x-real-ip'];
        if (typeof realIp === 'string' && realIp.trim()) {
            return realIp.trim();
        }
    }
    return req.socket?.remoteAddress || req.ip || 'unknown';
}

async function incrementBucket(key, expiresAt) {
    for (let attempt = 0; attempt < 2; attempt += 1) {
        try {
            const doc = await RateLimit.findOneAndUpdate(
                { key },
                {
                    $inc: { count: 1 },
                    $setOnInsert: { expiresAt },
                },
                { upsert: true, returnDocument: 'after' }
            ).lean();
            return doc ? doc.count : 1;
        } catch (error) {
            if (error && error.code === 11000 && attempt === 0) {
                continue;
            }
            throw error;
        }
    }
    return 1;
}

/**
 * Distributed atomic rate limiter backed by MongoDB TTL collections.
 * Enforces both per-minute and per-day sliding-bucket limits.
 */
async function checkDistributedRateLimit(clientIp, { nowMs = Date.now() } = {}) {
    const { minuteMax, dayMax } = getRateLimitConfig();
    const clientHash = hashClientId(clientIp);

    const minuteBucket = Math.floor(nowMs / MINUTE_WINDOW_MS);
    const minuteResetMs = (minuteBucket + 1) * MINUTE_WINDOW_MS;
    const minuteKey = `m:${clientHash}:${minuteBucket}`;
    const minuteExpiresAt = new Date(minuteResetMs + MINUTE_WINDOW_MS); // 1 min grace buffer for TTL

    const minuteCount = await incrementBucket(minuteKey, minuteExpiresAt);
    if (minuteCount > minuteMax) {
        return {
            allowed: false,
            retryAfterSeconds: Math.max(1, Math.ceil((minuteResetMs - nowMs) / 1000)),
            reason: 'minute',
        };
    }

    const dayBucket = Math.floor(nowMs / DAY_WINDOW_MS);
    const dayResetMs = (dayBucket + 1) * DAY_WINDOW_MS;
    const dayKey = `d:${clientHash}:${dayBucket}`;
    const dayExpiresAt = new Date(dayResetMs + 60 * 60 * 1000); // 1 hr grace buffer for TTL

    const dayCount = await incrementBucket(dayKey, dayExpiresAt);
    if (dayCount > dayMax) {
        return {
            allowed: false,
            retryAfterSeconds: Math.max(1, Math.ceil((dayResetMs - nowMs) / 1000)),
            reason: 'day',
        };
    }

    return { allowed: true };
}

module.exports = {
    MINUTE_WINDOW_MS,
    DAY_WINDOW_MS,
    hashClientId,
    getClientIp,
    getRateLimitConfig,
    checkDistributedRateLimit,
};
