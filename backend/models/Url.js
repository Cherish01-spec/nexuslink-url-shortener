const mongoose = require('mongoose');

const urlSchema = new mongoose.Schema(
    {
        originalUrl: {
            type: String,
            required: true,
        },
        shortCode: {
            type: String,
            required: true,
            unique: true,
            index: true,
        },
        createdAt: {
            type: Date,
            required: true,
        },
        expiresAt: {
            type: Date,
            required: true,
        },
    },
    {
        collection: 'urls',
        versionKey: false,
    }
);

// Single-field native MongoDB TTL index: deletes documents once expiresAt passes
urlSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

module.exports = mongoose.models.Url || mongoose.model('Url', urlSchema);
