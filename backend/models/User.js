const mongoose = require('mongoose');
const bcryptjs = require('bcryptjs');

const userSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        match: /.+\@.+\..+/,
        index: true
    },
    password: {
        type: String,
        required: true,
        minlength: 6
    },
    name: {
        type: String,
        required: true
    },
    phone: String,
    role: {
        type: String,
        enum: ['student', 'staff', 'visitor', 'admin'],
        default: 'visitor'
    },
    preferences: {
        favoriteBuildings: [mongoose.Schema.Types.ObjectId],
        theme: { type: String, default: 'light' },
        notifications: { type: Boolean, default: true },
        language: { type: String, default: 'en' }
    },
    searchHistory: [
        {
            query: String,
            timestamp: { type: Date, default: Date.now },
            results: Number
        }
    ],
    locationHistory: [
        {
            buildingId: mongoose.Schema.Types.ObjectId,
            visitedAt: { type: Date, default: Date.now }
        }
    ],
    stats: {
        totalSearches: { type: Number, default: 0 },
        totalVisits: { type: Number, default: 0 },
        lastVisit: Date
    },
    lastLogin: Date,
    isActive: {
        type: Boolean,
        default: true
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

// Hash password before saving
userSchema.pre('save', async function(next) {
    if (!this.isModified('password')) return next();
    
    try {
        const salt = await bcryptjs.genSalt(10);
        this.password = await bcryptjs.hash(this.password, salt);
        next();
    } catch (error) {
        next(error);
    }
});

// Method to compare passwords
userSchema.methods.comparePassword = async function(candidatePassword) {
    return await bcryptjs.compare(candidatePassword, this.password);
};

// Remove password from response
userSchema.methods.toJSON = function() {
    const obj = this.toObject();
    delete obj.password;
    return obj;
};

module.exports = mongoose.model('User', userSchema);