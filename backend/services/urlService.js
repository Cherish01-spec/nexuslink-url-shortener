const crypto = require('crypto');
const Url = require('../models/Url');

const BASE62 = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
const SHORT_CODE_LENGTH = 7;
const MAX_GENERATION_ATTEMPTS = 5;
const SHORT_CODE_REGEX = /^[a-zA-Z0-9_-]{4,16}$/;
const LINK_TTL_MS = 24 * 60 * 60 * 1000; // Exactly 86,400,000 ms (24 hours)

const RESERVED_CODES = new Set([
    'api',
    'health',
    'expired',
    'admin',
    'login',
    'logout',
    'assets',
    'static',
    'favicon',
    'robots',
    'sitemap',
    'index',
]);

function generateShortCode(length = SHORT_CODE_LENGTH) {
    const bytes = crypto.randomBytes(length);
    let code = '';
    for (let i = 0; i < length; i += 1) {
        code += BASE62[bytes[i] % BASE62.length];
    }
    return code;
}

function isValidShortCode(code) {
    return typeof code === 'string' && SHORT_CODE_REGEX.test(code) && !RESERVED_CODES.has(code.toLowerCase());
}

function computeTimestamps(nowMs = Date.now()) {
    const createdAt = new Date(nowMs);
    const expiresAt = new Date(nowMs + LINK_TTL_MS);
    return { createdAt, expiresAt };
}

/**
 * Always creates a fresh independent short link valid for exactly 24 hours.
 * Duplicate submissions never mutate or extend any existing link's expiration.
 */
async function shortenUrl(originalUrl, { nowMs = Date.now() } = {}) {
    const { createdAt, expiresAt } = computeTimestamps(nowMs);

    for (let attempt = 0; attempt < MAX_GENERATION_ATTEMPTS; attempt += 1) {
        const shortCode = generateShortCode();
        if (RESERVED_CODES.has(shortCode.toLowerCase())) {
            continue;
        }

        try {
            const url = new Url({ originalUrl, shortCode, createdAt, expiresAt });
            await url.save();
            return { shortCode, createdAt, expiresAt };
        } catch (error) {
            if (error && error.code === 11000) {
                continue;
            }
            throw error;
        }
    }

    throw new Error('Unable to generate a unique short code. Please try again.');
}

/**
 * Strict expiration check independent of async MongoDB TTL cleanup:
 * requires shortCode match AND expiresAt strictly greater than current server time.
 */
async function getActiveOriginalUrl(shortCode, { nowMs = Date.now() } = {}) {
    if (!isValidShortCode(shortCode)) {
        return null;
    }
    const now = new Date(nowMs);
    const doc = await Url.findOne({
        shortCode,
        expiresAt: { $gt: now },
    })
        .select({ originalUrl: 1, expiresAt: 1, _id: 0 })
        .lean();

    if (!doc || !doc.expiresAt || new Date(doc.expiresAt).getTime() <= nowMs) {
        return null;
    }
    return doc.originalUrl;
}

module.exports = {
    LINK_TTL_MS,
    shortenUrl,
    getActiveOriginalUrl,
    computeTimestamps,
    generateShortCode,
    isValidShortCode,
    RESERVED_CODES,
};
