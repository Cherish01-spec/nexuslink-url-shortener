/**
 * Safe dry-run migration for legacy `urls` documents missing `expiresAt`.
 * Usage:
 *   node scripts/migrateExpiresAt.js           # Dry run (reports counts only)
 *   node scripts/migrateExpiresAt.js --apply   # Sets expiresAt = createdAt + 24h ONLY where createdAt exists
 *
 * Never extends old links with a new 24h window and never deletes records automatically.
 */
const { loadEnv } = require('../config/env');
loadEnv();

const { connectToDatabase, disconnectDatabase } = require('../db/connect');
const Url = require('../models/Url');
const { LINK_TTL_MS } = require('../services/urlService');

async function main() {
    const apply = process.argv.includes('--apply');

    await connectToDatabase({ ensureIndexes: false });

    const missingExpiry = await Url.find({ expiresAt: { $exists: false } })
        .select({ _id: 1, createdAt: 1, shortCode: 1 })
        .lean();

    let withCreatedAt = 0;
    let missingCreatedAt = 0;
    const ops = [];

    for (const doc of missingExpiry) {
        const created = doc.createdAt ? new Date(doc.createdAt) : null;
        if (!created || Number.isNaN(created.getTime())) {
            missingCreatedAt += 1;
            continue;
        }
        withCreatedAt += 1;
        ops.push({
            updateOne: {
                filter: { _id: doc._id, expiresAt: { $exists: false } },
                update: { $set: { expiresAt: new Date(created.getTime() + LINK_TTL_MS) } },
            },
        });
    }

    console.log(`🔍 Total legacy documents missing expiresAt: ${missingExpiry.length}`);
    console.log(`  - With reliable createdAt (eligible for createdAt + 24h): ${withCreatedAt}`);
    console.log(`  ${missingCreatedAt ? '⚠️' : '-'} Missing reliable createdAt (requires manual review): ${missingCreatedAt}`);

    if (apply && ops.length > 0) {
        const result = await Url.bulkWrite(ops);
        console.log(`✅ Applied expiresAt to ${result.modifiedCount} document(s).`);
    } else if (!apply) {
        console.log('✅ Dry run complete. Re-run with --apply to write expiresAt values.');
    }
}

main()
    .catch((err) => {
        console.error('❌ Migration failed:', err.name || 'Error');
        process.exitCode = 1;
    })
    .finally(async () => {
        await disconnectDatabase().catch(() => {});
    });
