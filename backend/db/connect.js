const mongoose = require('mongoose');
const { loadEnv } = require('../config/env');
const Url = require('../models/Url');
const RateLimit = require('../models/RateLimit');

const CACHE_KEY = '__nexuslinkMongooseCache__';

function getCache() {
    if (!globalThis[CACHE_KEY]) {
        globalThis[CACHE_KEY] = {
            conn: null,
            promise: null,
            indexesPending: false,
        };
    }
    return globalThis[CACHE_KEY];
}

function getConfiguredMongoUri(uriOverride) {
    loadEnv();
    const uri = (uriOverride || process.env.MONGODB_URI || '').trim();
    if (!uri) {
        throw new Error(
            'MONGODB_URI is not configured. Set it in backend/.env (local) or your hosting environment variables.'
        );
    }
    return uri;
}

function getConfiguredDbName() {
    loadEnv();
    return (process.env.MONGODB_DB_NAME || '').trim() || 'nexuslink';
}

/**
 * Serverless-safe cached Mongoose connection manager.
 * - Never falls back silently to localhost when MONGODB_URI is missing
 * - Reuses warm connections across Vercel Function invocations
 * - Caches the pending promise so concurrent cold-start requests share one pool
 * - Resets cleanly after a failed attempt so later requests can recover
 */
async function connectToDatabase(options = {}) {
    const cache = getCache();

    if (cache.conn) {
        if (isDatabaseConnected()) return cache.conn;
        // The driver is reconnecting. Don't start a second pool during an outage.
        throw new Error('MongoDB is reconnecting.');
    }

    if (!cache.promise) {
        // Keep a failed local startup's index setup pending until a successful retry.
        if (options.ensureIndexes === true) cache.indexesPending = true;
        const uri = getConfiguredMongoUri(options.uriOverride);
        const dbName = getConfiguredDbName();
        cache.promise = mongoose
            .connect(uri, {
                dbName,
                maxPoolSize: Number(process.env.MONGODB_MAX_POOL_SIZE) || 5,
                minPoolSize: 0,
                serverSelectionTimeoutMS: 5000,
                socketTimeoutMS: 10000,
                connectTimeoutMS: 5000,
                autoIndex: false,
                autoCreate: false,
            })
            .then(async (mongooseInstance) => {
                if (cache.indexesPending) {
                    try {
                        await Promise.all([Url.createIndexes(), RateLimit.createIndexes()]);
                        cache.indexesPending = false;
                    } catch (error) {
                        await mongoose.disconnect();
                        throw error;
                    }
                }
                cache.conn = mongooseInstance;
                mongoose.connection.once('close', () => {
                    cache.conn = null;
                });
                return mongooseInstance;
            })
            .finally(() => {
                cache.promise = null;
            });
    }

    return cache.promise;
}

async function disconnectDatabase() {
    const cache = getCache();
    cache.conn = null;
    cache.promise = null;
    cache.indexesPending = false;
    if (mongoose.connection.readyState !== 0) {
        await mongoose.disconnect();
    }
}

function isDatabaseConnected() {
    return mongoose.connection.readyState === 1;
}

module.exports = {
    connectToDatabase,
    disconnectDatabase,
    isDatabaseConnected,
    getConfiguredMongoUri,
    getConfiguredDbName,
};
