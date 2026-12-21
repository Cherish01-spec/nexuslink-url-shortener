const mongoose = require('mongoose');

const rateLimitSchema = new mongoose.Schema(
    {
        key: {
            type: String,
            required: true,
            unique: true,
        },
        count: {
            type: Number,
            required: true,
            default: 0,
        },
        minuteBucket: Number,
        minuteCount: Number,
        expiresAt: {
            type: Date,
            required: true,
        },
    },
    {
        collection: 'ratelimits',
        versionKey: false,
    }
);

// Automatic cleanup for expired rate-limit buckets
rateLimitSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

module.exports = mongoose.models.RateLimit || mongoose.model('RateLimit', rateLimitSchema);
