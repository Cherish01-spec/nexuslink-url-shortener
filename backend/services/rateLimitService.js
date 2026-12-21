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
        console.warn('⚠️ RATE_LIMIT_SECRET is not set; using ephemeral per-instance secret.');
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

async function updateBucket(key, update) {
    for (let attempt = 0; attempt < 2; attempt += 1) {
        try {
            return await RateLimit.findOneAndUpdate(
                { key },
                update,
                { upsert: true, returnDocument: 'after', updatePipeline: Array.isArray(update) }
            ).lean();
        } catch (error) {
            if (error?.code !== 11000 || attempt !== 0) throw error;
        }
    }
}

/**
 * One atomic update per client and UTC day. Reset the minute counter in place;
 * attempts blocked by the minute limit must not consume the daily allowance.
 */
async function checkDistributedRateLimit(clientIp, { nowMs = Date.now() } = {}) {
    const { minuteMax, dayMax } = getRateLimitConfig();
    const clientHash = hashClientId(clientIp);

    const minuteBucket = Math.floor(nowMs / MINUTE_WINDOW_MS);
    const minuteResetMs = (minuteBucket + 1) * MINUTE_WINDOW_MS;
    const dayBucket = Math.floor(nowMs / DAY_WINDOW_MS);
    const dayResetMs = (dayBucket + 1) * DAY_WINDOW_MS;
    const dayKey = `d:${clientHash}:${dayBucket}`;
    const expiresAt = new Date(dayResetMs + 60 * 60 * 1000);

    const nextMinuteCount = {
        $cond: [{ $eq: ['$minuteBucket', minuteBucket] }, { $add: ['$minuteCount', 1] }, 1],
    };
    // Leave legacy daily records and out-of-order requests untouched.
    const canAdvance = {
        $or: [
            { $eq: [{ $type: '$count' }, 'missing'] },
            { $and: [{ $isNumber: '$minuteBucket' }, { $lte: ['$minuteBucket', minuteBucket] }] },
        ],
    };
    const next = {
        key: '$key',
        expiresAt,
        minuteBucket,
        minuteCount: nextMinuteCount,
        count: {
            $add: [
                { $ifNull: ['$count', 0] },
                { $cond: [{ $lte: [nextMinuteCount, minuteMax] }, 1, 0] },
            ],
        },
    };
    const bucket = await updateBucket(dayKey, [{ $replaceWith: { $cond: [canAdvance, next, '$$ROOT'] } }]);
    let { minuteCount, count: dayCount } = bucket;

    // Pre-upgrade clients keep their separate counters until their existing day ends.
    if (bucket.minuteBucket == null) {
        const minuteKey = `m:${clientHash}:${minuteBucket}`;
        const minuteExpiry = new Date(minuteResetMs + MINUTE_WINDOW_MS);
        const minute = await updateBucket(minuteKey, {
            $inc: { count: 1 },
            $setOnInsert: { expiresAt: minuteExpiry },
        });
        minuteCount = minute.count;
        if (minuteCount <= minuteMax) {
            dayCount = (await updateBucket(dayKey, { $inc: { count: 1 }, $setOnInsert: { expiresAt } })).count;
        }
    }
    if (bucket.minuteBucket > minuteBucket || minuteCount > minuteMax) {
        return {
            allowed: false,
            retryAfterSeconds: Math.max(1, Math.ceil((minuteResetMs - nowMs) / 1000)),
            reason: 'minute',
        };
    }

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
