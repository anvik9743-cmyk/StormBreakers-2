const mongoose = require('mongoose');

const locationSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        index: true
    },
    buildingId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Building',
        index: true
    },
    latitude: {
        type: Number,
        required: true
    },
    longitude: {
        type: Number,
        required: true
    },
    accuracy: {
        type: Number, // in meters
        default: 50
    },
    altitude: Number,
    heading: Number,
    speed: Number,
    location: {
        type: {
            type: String,
            enum: ['Point'],
            default: 'Point'
        },
        coordinates: {
            type: [Number], // [longitude, latitude]
            required: true
        }
    },
    sessionId: String,
    deviceInfo: {
        userAgent: String,
        platform: String,
        browser: String
    },
    timestamp: {
        type: Date,
        default: Date.now,
        index: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

// Index for geospatial queries
locationSchema.index({ location: '2dsphere' });
locationSchema.index({ timestamp: -1 });

module.exports = mongoose.model('Location', locationSchema);