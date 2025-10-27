const express = require('express');
const router = express.Router();
const Location = require('../models/Location');
const Building = require('../models/Building');

// Save user location
router.post('/', async (req, res) => {
    try {
        const { userId, latitude, longitude, accuracy, altitude, heading, speed, sessionId, deviceInfo } = req.body;

        if (!latitude || !longitude) {
            return res.status(400).json({
                success: false,
                error: 'Latitude and longitude are required'
            });
        }

        const location = new Location({
            userId,
            latitude,
            longitude,
            accuracy,
            altitude,
            heading,
            speed,
            sessionId,
            deviceInfo,
            location: {
                type: 'Point',
                coordinates: [longitude, latitude]
            }
        });

        await location.save();

        // Find nearby building (within 100 meters)
        const nearbyBuilding = await Building.findOne({
            location: {
                $near: {
                    $geometry: {
                        type: 'Point',
                        coordinates: [longitude, latitude]
                    },
                    $maxDistance: 100
                }
            }
        });

        res.status(201).json({
            success: true,
            data: {
                location: location,
                nearbyBuilding: nearbyBuilding
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// Get user location history
router.get('/user/:userId', async (req, res) => {
    try {
        const { limit = 50, days = 7 } = req.query;
        
        const startDate = new Date();
        startDate.setDate(startDate.getDate() - days);

        const locations = await Location.find({
            userId: req.params.userId,
            timestamp: { $gte: startDate }
        })
        .limit(parseInt(limit))
        .sort({ timestamp: -1 });

        res.json({
            success: true,
            count: locations.length,
            data: locations
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// Get location statistics
router.get('/stats/:userId', async (req, res) => {
    try {
        const locations = await Location.find({ userId: req.params.userId });

        const stats = {
            totalLocations: locations.length,
            averageAccuracy: locations.reduce((sum, loc) => sum + (loc.accuracy || 0), 0) / locations.length,
            latestLocation: locations[0],
            locationsByHour: {}
        };

        // Group by hour
        locations.forEach(loc => {
            const hour = new Date(loc.timestamp).getHours();
            stats.locationsByHour[hour] = (stats.locationsByHour[hour] || 0) + 1;
        });

        res.json({
            success: true,
            data: stats
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// Get locations within radius
router.get('/radius/:lat/:lng', async (req, res) => {
    try {
        const { lat, lng } = req.params;
        const radius = req.query.radius || 500; // meters

        const locations = await Location.find({
            location: {
                $near: {
                    $geometry: {
                        type: 'Point',
                        coordinates: [parseFloat(lng), parseFloat(lat)]
                    },
                    $maxDistance: parseInt(radius)
                }
            }
        });

        res.json({
            success: true,
            count: locations.length,
            data: locations
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

module.exports = router;