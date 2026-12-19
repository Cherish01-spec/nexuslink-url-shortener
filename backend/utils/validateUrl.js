const MAX_URL_LENGTH = 2048;
const CONTROL_CHAR_REGEX = /[\u0000-\u001F\u007F]/;

/**
 * Validates and normalizes a user-submitted URL.
 * Accepts only http: and https: URLs without embedded credentials.
 *
 * @param {unknown} rawInput
 * @param {{ blockedHosts?: string[] }} [options]
 * @returns {{ valid: true, url: string } | { valid: false, error: string }}
 */
function validateUrl(rawInput, options = {}) {
    if (typeof rawInput !== 'string') {
        return { valid: false, error: 'URL must be a text string.' };
    }

    const trimmed = rawInput.trim();
    if (!trimmed) {
        return { valid: false, error: 'URL cannot be empty.' };
    }

    if (trimmed.length > MAX_URL_LENGTH) {
        return { valid: false, error: `URL must be ${MAX_URL_LENGTH} characters or fewer.` };
    }

    if (CONTROL_CHAR_REGEX.test(trimmed)) {
        return { valid: false, error: 'URL contains invalid control characters.' };
    }

    // If a scheme is explicitly present, preserve it so unsafe schemes are rejected.
    // Otherwise default to https:// for convenience (e.g. "example.com").
    const hasScheme = /^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(trimmed);
    const candidate = hasScheme ? trimmed : `https://${trimmed}`;

    let parsed;
    try {
        parsed = new URL(candidate);
    } catch {
        return { valid: false, error: 'Invalid URL format.' };
    }

    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
        return { valid: false, error: 'Only HTTP and HTTPS URLs are allowed.' };
    }

    if (parsed.username || parsed.password) {
        return { valid: false, error: 'URLs containing embedded credentials are not allowed.' };
    }

    const hostname = parsed.hostname.toLowerCase();
    if (!hostname || (!hostname.includes('.') && hostname !== 'localhost')) {
        return { valid: false, error: 'Please enter a valid domain name.' };
    }

    // Prevent obvious redirect loops / recursive shortening of this service's own links
    const blockedHosts = (options.blockedHosts || [])
        .filter(Boolean)
        .map((h) => h.toLowerCase().split(':')[0]);

    if (blockedHosts.includes(hostname) && /^\/[a-zA-Z0-9_-]{4,16}$/.test(parsed.pathname)) {
        return { valid: false, error: 'Cannot shorten an existing NexusLink short URL.' };
    }

    return { valid: true, url: parsed.href };
}

module.exports = { validateUrl, MAX_URL_LENGTH };
