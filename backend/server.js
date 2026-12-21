const { loadEnv } = require('./config/env');
loadEnv();

const app = require('./app');
const { connectToDatabase } = require('./db/connect');

const PORT = Number(process.env.PORT) || 8080;

// Warm up MongoDB connection on local startup without crashing if temporarily offline
connectToDatabase({ ensureIndexes: true })
    .then(() => {
        console.log('✅ Connected to MongoDB and verified indexes');
    })
    .catch((error) => {
        console.error('❌ Initial MongoDB connection failed:', error.name || 'ConnectionError');
    });

const server = app.listen(PORT, () => {
    console.log(`✅ NexusLink backend running on http://localhost:${PORT}`);
});
server.requestTimeout = 15_000;
server.headersTimeout = 16_000;
