const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        index: true
    },
    buildingId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Building'
    },
    type: {
        type: String,
        enum: ['building_update', 'building_announcement', 'nearby_alert', 'system_notice'],
        required: true
    },
    title: {
        type: String,
        required: true
    },
    message: {
        type: String,
        required: true
    },
    category: {
        type: String,
        enum: ['maintenance', 'closure', 'event', 'announcement', 'emergency', 'general'],
        default: 'general'
    },
    priority: {
        type: String,
        enum: ['low', 'medium', 'high', 'urgent'],
        default: 'medium'
    },
    read: {
        type: Boolean,
        default: false
    },
    readAt: Date,
    actionUrl: String,
    imageUrl: String,
    metadata: {
        buildingName: String,
        buildingCategory: String,
        location: {
            latitude: Number,
            longitude: Number
        }
    },
    expiresAt: {
        type: Date,
        default: () => new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) // 30 days default
    },
    createdAt: {
        type: Date,
        default: Date.now,
        index: true
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
}, { timestamps: true });

// Auto-delete expired notifications
notificationSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

// Mark as read method
notificationSchema.methods.markAsRead = async function() {
    this.read = true;
    this.readAt = new Date();
    return await this.save();
};

module.exports = mongoose.model('Notification', notificationSchema);