const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Register user
router.post('/register', async (req, res) => {
    try {
        const { email, password, name, phone, role } = req.body;

        // Validate input
        if (!email || !password || !name) {
            return res.status(400).json({
                success: false,
                error: 'Email, password, and name are required'
            });
        }

        // Check if user exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(409).json({
                success: false,
                error: 'User already exists with this email'
            });
        }

        // Create user
        const user = new User({
            email,
            password,
            name,
            phone,
            role: role || 'visitor'
        });

        await user.save();

        // Generate JWT
        const token = jwt.sign(
            { userId: user._id, email: user.email },
            process.env.JWT_SECRET || 'secret',
            { expiresIn: process.env.JWT_EXPIRE || '7d' }
        );

        res.status(201).json({
            success: true,
            message: 'User registered successfully',
            token,
            user: user.toJSON()
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// Login user
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                error: 'Email and password are required'
            });
        }

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({
                success: false,
                error: 'Invalid credentials'
            });
        }

        const isPasswordValid = await user.comparePassword(password);
        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                error: 'Invalid credentials'
            });
        }

        // Update last login
        user.lastLogin = new Date();
        await user.save();

        // Generate JWT
        const token = jwt.sign(
            { userId: user._id, email: user.email },
            process.env.JWT_SECRET || 'secret',
            { expiresIn: process.env.JWT_EXPIRE || '7d' }
        );

        res.json({
            success: true,
            message: 'Login successful',
            token,
            user: user.toJSON()
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// Get user profile
router.get('/:userId', async (req, res) => {
    try {
        const user = await User.findById(req.params.userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                error: 'User not found'
            });
        }

        res.json({
            success: true,
            data: user.toJSON()
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// Update user profile
router.put('/:userId', async (req, res) => {
    try {
        const allowedUpdates = ['name', 'phone', 'preferences'];
        const updates = {};

        Object.keys(req.body).forEach(key => {
            if (allowedUpdates.includes(key)) {
                updates[key] = req.body[key];
            }
        });

        const user = await User.findByIdAndUpdate(
            req.params.userId,
            updates,
            { new: true, runValidators: true }
        );

        if (!user) {
            return res.status(404).json({
                success: false,
                error: 'User not found'
            });
        }

        res.json({
            success: true,
            data: user.toJSON()
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            error: error.message
        });
    }
});

// Get user profile with comprehensive stats
router.get('/:userId/profile', async (req, res) => {
    try {
        const user = await User.findById(req.params.userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                error: 'User not found'
            });
        }

        // Calculate additional stats
        const uniqueSearches = new Set(user.searchHistory.map(s => s.query)).size;
        const uniqueLocations = new Set(user.locationHistory.map(l => l.buildingId.toString())).size;
        
        // Get last 7 days activity
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
        
        const recentSearches = user.searchHistory.filter(s => s.timestamp >= sevenDaysAgo).length;
        const recentVisits = user.locationHistory.filter(l => l.visitedAt >= sevenDaysAgo).length;

        const profile = user.toJSON();
        profile.stats = {
            ...profile.stats,
            uniqueSearches,
            uniqueLocations,
            recentSearches,
            recentVisits,
            memberSince: user.createdAt,
            accountAge: Math.floor((Date.now() - user.createdAt) / (1000 * 60 * 60 * 24))
        };

        res.json({
            success: true,
            data: profile
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// Get user activity summary
router.get('/:userId/activity', async (req, res) => {
    try {
        const user = await User.findById(req.params.userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                error: 'User not found'
            });
        }

        // Group activities by week
        const activityByWeek = {};
        const now = new Date();
        
        user.locationHistory.forEach(location => {
            const week = Math.floor((now - location.visitedAt) / (7 * 24 * 60 * 60 * 1000));
            const weekKey = `week_${week}`;
            activityByWeek[weekKey] = (activityByWeek[weekKey] || 0) + 1;
        });

        // Top searched buildings
        const searchFrequency = {};
        user.searchHistory.forEach(search => {
            searchFrequency[search.query] = (searchFrequency[search.query] || 0) + 1;
        });
        
        const topSearches = Object.entries(searchFrequency)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 5)
            .map(([query, count]) => ({ query, count }));

        res.json({
            success: true,
            data: {
                totalSearches: user.searchHistory.length,
                totalVisits: user.locationHistory.length,
                topSearches,
                activityByWeek,
                lastLogin: user.lastLogin,
                createdAt: user.createdAt
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// Add favorite building
router.post('/:userId/favorites/:buildingId', async (req, res) => {
    try {
        const user = await User.findById(req.params.userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                error: 'User not found'
            });
        }

        if (!user.preferences.favoriteBuildings.includes(req.params.buildingId)) {
            user.preferences.favoriteBuildings.push(req.params.buildingId);
            await user.save();
        }

        res.json({
            success: true,
            message: 'Building added to favorites',
            data: user.preferences.favoriteBuildings
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// Remove favorite building
router.delete('/:userId/favorites/:buildingId', async (req, res) => {
    try {
        const user = await User.findById(req.params.userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                error: 'User not found'
            });
        }

        user.preferences.favoriteBuildings = user.preferences.favoriteBuildings.filter(
            id => id.toString() !== req.params.buildingId
        );
        await user.save();

        res.json({
            success: true,
            message: 'Building removed from favorites',
            data: user.preferences.favoriteBuildings
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// Get user search history
router.get('/:userId/search-history', async (req, res) => {
    try {
        const { limit = 50, skip = 0 } = req.query;
        const user = await User.findById(req.params.userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                error: 'User not found'
            });
        }

        const searchHistory = user.searchHistory
            .sort((a, b) => b.timestamp - a.timestamp)
            .slice(parseInt(skip), parseInt(skip) + parseInt(limit));

        res.json({
            success: true,
            count: searchHistory.length,
            total: user.searchHistory.length,
            data: searchHistory
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// Clear search history
router.delete('/:userId/search-history', async (req, res) => {
    try {
        const user = await User.findById(req.params.userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                error: 'User not found'
            });
        }

        user.searchHistory = [];
        await user.save();

        res.json({
            success: true,
            message: 'Search history cleared'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// Update user preferences
router.put('/:userId/preferences', async (req, res) => {
    try {
        const { theme, language, notifications } = req.body;
        const user = await User.findById(req.params.userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                error: 'User not found'
            });
        }

        if (theme) user.preferences.theme = theme;
        if (language) user.preferences.language = language;
        if (notifications !== undefined) user.preferences.notifications = notifications;

        await user.save();

        res.json({
            success: true,
            message: 'Preferences updated',
            data: user.preferences
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

module.exports = router;