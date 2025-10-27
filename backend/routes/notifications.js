const express = require('express');
const router = express.Router();
const Notification = require('../models/Notification');
const User = require('../models/User');

// Get all notifications for a user
router.get('/user/:userId', async (req, res) => {
    try {
        const { limit = 20, skip = 0, unreadOnly = false } = req.query;
        
        const query = { userId: req.params.userId };
        if (unreadOnly === 'true') {
            query.read = false;
        }

        const notifications = await Notification.find(query)
            .sort({ createdAt: -1 })
            .limit(parseInt(limit))
            .skip(parseInt(skip))
            .lean();

        const total = await Notification.countDocuments(query);
        const unreadCount = await Notification.countDocuments({ 
            userId: req.params.userId, 
            read: false 
        });

        res.json({
            success: true,
            count: notifications.length,
            total,
            unreadCount,
            data: notifications
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// Get single notification
router.get('/:notificationId', async (req, res) => {
    try {
        const notification = await Notification.findById(req.params.notificationId);

        if (!notification) {
            return res.status(404).json({
                success: false,
                error: 'Notification not found'
            });
        }

        res.json({
            success: true,
            data: notification
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// Create notification
router.post('/', async (req, res) => {
    try {
        const { userId, buildingId, type, title, message, category, priority, metadata } = req.body;

        if (!userId || !type || !title || !message) {
            return res.status(400).json({
                success: false,
                error: 'userId, type, title, and message are required'
            });
        }

        // Verify user exists
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({
                success: false,
                error: 'User not found'
            });
        }

        const notification = new Notification({
            userId,
            buildingId,
            type,
            title,
            message,
            category: category || 'general',
            priority: priority || 'medium',
            metadata
        });

        await notification.save();

        res.status(201).json({
            success: true,
            message: 'Notification created successfully',
            data: notification
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// Bulk create notifications (for broadcasting)
router.post('/bulk/create', async (req, res) => {
    try {
        const { userIds, type, title, message, category, priority, metadata } = req.body;

        if (!userIds || !Array.isArray(userIds) || userIds.length === 0) {
            return res.status(400).json({
                success: false,
                error: 'userIds array is required'
            });
        }

        if (!type || !title || !message) {
            return res.status(400).json({
                success: false,
                error: 'type, title, and message are required'
            });
        }

        const notifications = userIds.map(userId => ({
            userId,
            type,
            title,
            message,
            category: category || 'general',
            priority: priority || 'medium',
            metadata
        }));

        const result = await Notification.insertMany(notifications);

        res.status(201).json({
            success: true,
            message: `${result.length} notifications created successfully`,
            count: result.length,
            data: result
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// Mark notification as read
router.put('/:notificationId/read', async (req, res) => {
    try {
        const notification = await Notification.findById(req.params.notificationId);

        if (!notification) {
            return res.status(404).json({
                success: false,
                error: 'Notification not found'
            });
        }

        await notification.markAsRead();

        res.json({
            success: true,
            message: 'Notification marked as read',
            data: notification
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// Mark all notifications as read for a user
router.put('/user/:userId/read-all', async (req, res) => {
    try {
        const result = await Notification.updateMany(
            { userId: req.params.userId, read: false },
            { 
                read: true, 
                readAt: new Date(),
                updatedAt: new Date()
            }
        );

        res.json({
            success: true,
            message: 'All notifications marked as read',
            updatedCount: result.modifiedCount
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// Delete notification
router.delete('/:notificationId', async (req, res) => {
    try {
        const notification = await Notification.findByIdAndDelete(req.params.notificationId);

        if (!notification) {
            return res.status(404).json({
                success: false,
                error: 'Notification not found'
            });
        }

        res.json({
            success: true,
            message: 'Notification deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// Delete all notifications for a user
router.delete('/user/:userId/all', async (req, res) => {
    try {
        const result = await Notification.deleteMany({ userId: req.params.userId });

        res.json({
            success: true,
            message: 'All notifications deleted',
            deletedCount: result.deletedCount
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// Get notifications by category
router.get('/user/:userId/category/:category', async (req, res) => {
    try {
        const { limit = 20, skip = 0 } = req.query;

        const notifications = await Notification.find({
            userId: req.params.userId,
            category: req.params.category
        })
        .sort({ createdAt: -1 })
        .limit(parseInt(limit))
        .skip(parseInt(skip))
        .lean();

        const total = await Notification.countDocuments({
            userId: req.params.userId,
            category: req.params.category
        });

        res.json({
            success: true,
            count: notifications.length,
            total,
            data: notifications
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// Get notifications by priority
router.get('/user/:userId/priority/:priority', async (req, res) => {
    try {
        const { limit = 20, skip = 0 } = req.query;

        const notifications = await Notification.find({
            userId: req.params.userId,
            priority: req.params.priority
        })
        .sort({ createdAt: -1 })
        .limit(parseInt(limit))
        .skip(parseInt(skip))
        .lean();

        const total = await Notification.countDocuments({
            userId: req.params.userId,
            priority: req.params.priority
        });

        res.json({
            success: true,
            count: notifications.length,
            total,
            data: notifications
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

module.exports = router;