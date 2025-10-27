const mongoose = require('mongoose');

const buildingSchema = new mongoose.Schema({
    id: {
        type: String,
        required: true,
        unique: true,
        index: true
    },
    name: {
        type: String,
        required: true,
        index: true
    },
    description: String,
    category: {
        type: String,
        enum: ['academic', 'dining', 'residence', 'recreation', 'admin', 'other'],
        required: true,
        index: true
    },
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
    lat: {
        type: Number,
        required: true
    },
    lng: {
        type: Number,
        required: true
    },
    address: String,
    phone: String,
    email: String,
    operatingHours: {
        open: String,
        close: String
    },
    amenities: [String],
    imageUrl: String,
    floor: Number,
    capacity: Number,
    popularity: {
        type: Number,
        default: 0,
        min: 0,
        max: 5
    },
    reviews: [
        {
            userId: mongoose.Schema.Types.ObjectId,
            rating: Number,
            comment: String,
            createdAt: { type: Date, default: Date.now }
        }
    ],
    visitCount: {
        type: Number,
        default: 0
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
}, { timestamps: true });

// Index for geospatial queries
buildingSchema.index({ location: '2dsphere' });

// Middleware to update timestamp
buildingSchema.pre('save', function(next) {
    this.updatedAt = Date.now();
    next();
});

module.exports = mongoose.model('Building', buildingSchema);