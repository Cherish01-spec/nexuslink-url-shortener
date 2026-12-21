const { loadEnv } = require('../config/env');
loadEnv();

const { connectToDatabase, disconnectDatabase } = require('../db/connect');
const Url = require('../models/Url');
const RateLimit = require('../models/RateLimit');

async function main() {
    await connectToDatabase({ ensureIndexes: true });

    const urlIndexes = await Url.collection.indexes();
    const rateIndexes = await RateLimit.collection.indexes();

    const urlUnique = urlIndexes.find((i) => i.key?.shortCode === 1 && i.unique === true);
    const urlTtl = urlIndexes.find((i) => i.key?.expiresAt === 1 && i.expireAfterSeconds === 0);
    const rateUnique = rateIndexes.find((i) => i.key?.key === 1 && i.unique === true);
    const rateTtl = rateIndexes.find((i) => i.key?.expiresAt === 1 && i.expireAfterSeconds === 0);

    console.log(`urls.shortCode unique index: ${urlUnique ? '✅ OK' : '❌ MISSING'}`);
    console.log(`urls.expiresAt TTL index (expireAfterSeconds=0): ${urlTtl ? '✅ OK' : '❌ MISSING'}`);
    console.log(`ratelimits.key unique index: ${rateUnique ? '✅ OK' : '❌ MISSING'}`);
    console.log(`ratelimits.expiresAt TTL index (expireAfterSeconds=0): ${rateTtl ? '✅ OK' : '❌ MISSING'}`);

    if (!urlUnique || !urlTtl || !rateUnique || !rateTtl) {
        console.error('❌ One or more required indexes failed verification.');
        process.exitCode = 1;
    } else {
        console.log('✅ All required unique and TTL indexes verified successfully.');
    }
}

main()
    .catch((err) => {
        console.error('❌ Index setup failed:', err.name || 'Error');
        process.exitCode = 1;
    })
    .finally(async () => {
        await disconnectDatabase().catch(() => {});
    });
