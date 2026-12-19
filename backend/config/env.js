const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');

const ENV_FILE_PATH = path.resolve(__dirname, '..', '.env');
let loaded = false;

/**
 * Load backend/.env deterministically regardless of process.cwd().
 * Uses override: false so Vercel and OS environment variables always win.
 */
function loadEnv() {
    if (loaded) return;
    loaded = true;
    if (fs.existsSync(ENV_FILE_PATH)) {
        dotenv.config({ path: ENV_FILE_PATH, override: false });
    }
}

function classifyMongoUri(uri) {
    if (!uri || typeof uri !== 'string' || !uri.trim()) return 'Not configured';
    const trimmed = uri.trim();
    if (trimmed.startsWith('mongodb+srv://') && trimmed.includes('.mongodb.net')) {
        return 'Atlas';
    }
    if (/^mongodb:\/\/(localhost|127\.0\.0\.1|\[\:\:1\])(:|\/|$)/i.test(trimmed)) {
        return 'Local';
    }
    if (trimmed.startsWith('mongodb://') || trimmed.startsWith('mongodb+srv://')) {
        return 'Other';
    }
    return 'Invalid';
}

function classifyConnectedHost(host) {
    if (!host || typeof host !== 'string') return 'Unknown';
    const lower = host.toLowerCase();
    if (lower.includes('.mongodb.net')) return 'Atlas';
    if (lower === 'localhost' || lower === '127.0.0.1' || lower === '::1') return 'Local';
    return 'Other';
}

module.exports = {
    ENV_FILE_PATH,
    envFileExists: () => fs.existsSync(ENV_FILE_PATH),
    loadEnv,
    classifyMongoUri,
    classifyConnectedHost,
};
