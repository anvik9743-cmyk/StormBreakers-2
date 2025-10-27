const mongoose = require('mongoose');

const searchQuerySchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        index: true
    },
    query: {
        type: String,
        required: true,
        index: true
    },
    type: {
        type: String,
        enum: ['text', 'image', 'voice', 'location'],
        default: 'text'
    },
    results: [
        {
            buildingId: mongoose.Schema.Types.ObjectId,
            relevanceScore: Number
        }
    ],
    resultCount: Number,
    imageUrl: String,
    confidence: Number,
    timestamp: {
        type: Date,
        default: Date.now,
        index: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
}, { timestamps: true });

module.exports = mongoose.model('SearchQuery', searchQuerySchema);