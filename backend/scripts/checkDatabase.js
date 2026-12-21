/**
 * Safe read-only database diagnostic command (`npm run db:check`).
 * Never displays connection strings, credentials, raw hostnames, or documents.
 * Never creates, modifies, or deletes records or indexes.
 */
const mongoose = require('mongoose');
const {
    ENV_FILE_PATH,
    envFileExists,
    loadEnv,
    classifyMongoUri,
    classifyConnectedHost,
} = require('../config/env');
const {
    connectToDatabase,
    disconnectDatabase,
    getConfiguredDbName,
} = require('../db/connect');

async function getIndexesSafely(db, collectionName) {
    try {
        return await db.collection(collectionName).indexes();
    } catch {
        return null;
    }
}

async function main() {
    const fileFound = envFileExists();
    loadEnv();

    const rawUri = (process.env.MONGODB_URI || '').trim();
    const uriConfigured = Boolean(rawUri);
    const connectionType = classifyMongoUri(rawUri);
    const configuredDbName = getConfiguredDbName();

    console.log('🔍 NexusLink Database Diagnostic (Read-Only)');
    console.log(`Environment file path : ${ENV_FILE_PATH}`);
    console.log(`Environment file found: ${fileFound ? '✅ Yes' : '⚠️ No'}`);
    console.log(`MONGODB_URI configured: ${uriConfigured ? '✅ Yes' : '❌ No'}`);
    console.log(`Connection type       : ${connectionType}`);
    console.log(`Database name         : ${configuredDbName}`);

    if (!uriConfigured) {
        console.log('Connection status     : ❌ Failed (MONGODB_URI missing)');
        process.exitCode = 1;
        return;
    }

    try {
        await connectToDatabase({ ensureIndexes: false });
        const db = mongoose.connection.db;
        const connectedHostType = classifyConnectedHost(mongoose.connection.host);
        const activeDbName = db.databaseName;

        const collectionsRaw = await db.listCollections({}, { nameOnly: true }).toArray();
        const collectionNames = collectionsRaw.map((c) => c.name).sort();
        const hasUrls = collectionNames.includes('urls');
        const hasRateLimits = collectionNames.includes('ratelimits');

        const urlCount = hasUrls ? await db.collection('urls').countDocuments() : 0;

        const urlIndexes = hasUrls ? await getIndexesSafely(db, 'urls') : null;
        const rateIndexes = hasRateLimits ? await getIndexesSafely(db, 'ratelimits') : null;

        const urlUnique = urlIndexes?.find((i) => i.key?.shortCode === 1 && i.unique === true);
        const urlTtl = urlIndexes?.find((i) => i.key?.expiresAt === 1 && typeof i.expireAfterSeconds === 'number');
        const rateUnique = rateIndexes?.find((i) => i.key?.key === 1 && i.unique === true);
        const rateTtl = rateIndexes?.find((i) => i.key?.expiresAt === 1 && typeof i.expireAfterSeconds === 'number');

        console.log('Connection status     : ✅ Successful');
        console.log(`Connected host type   : ${connectedHostType}`);
        console.log(`Active database name  : ${activeDbName}`);
        console.log(`Collections           : ${collectionNames.length ? collectionNames.join(', ') : '(none yet)'}`);
        console.log(`Saved URL count       : ${urlCount}`);
        console.log(
            `URL unique index      : ${urlUnique ? '✅ OK (shortCode unique)' : hasUrls ? '❌ MISSING' : '⚠️ Collection not created yet'}`
        );
        console.log(
            `URL TTL index         : ${urlTtl ? `✅ OK (expireAfterSeconds=${urlTtl.expireAfterSeconds})` : hasUrls ? '❌ MISSING' : '⚠️ Collection not created yet'}`
        );
        console.log(
            `RateLimit unique index: ${rateUnique ? '✅ OK (key unique)' : hasRateLimits ? '❌ MISSING' : '⚠️ Collection not created yet'}`
        );
        console.log(
            `RateLimit TTL index   : ${rateTtl ? `✅ OK (expireAfterSeconds=${rateTtl.expireAfterSeconds})` : hasRateLimits ? '❌ MISSING' : '⚠️ Collection not created yet'}`
        );
    } catch (error) {
        console.log(`Connection status     : ❌ Failed (${error.name || 'ConnectionError'})`);
        process.exitCode = 1;
    } finally {
        await disconnectDatabase().catch(() => {});
    }
}

main();
