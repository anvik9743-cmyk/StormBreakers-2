const express = require('express');
const router = express.Router();
const Building = require('../models/Building');

// Get all buildings
router.get('/', async (req, res) => {
    try {
        const { category, page = 1, limit = 100, search } = req.query;
        
        let query = {};
        
        if (category) {
            query.category = category;
        }
        
        if (search) {
            query.$or = [
                { name: { $regex: search, $options: 'i' } },
                { description: { $regex: search, $options: 'i' } }
            ];
        }

        const skip = (page - 1) * limit;
        
        const buildings = await Building.find(query)
            .limit(parseInt(limit))
            .skip(skip)
            .sort({ popularity: -1, name: 1 });

        const total = await Building.countDocuments(query);

        res.json({
            success: true,
            data: buildings,
            pagination: {
                page: parseInt(page),
                limit: parseInt(limit),
                total,
                pages: Math.ceil(total / limit)
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// Get single building by ID
router.get('/:id', async (req, res) => {
    try {
        const building = await Building.findOne({ id: req.params.id });
        
        if (!building) {
            return res.status(404).json({
                success: false,
                error: 'Building not found'
            });
        }

        // Increment visit count
        building.visitCount += 1;
        await building.save();

        res.json({
            success: true,
            data: building
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// Get buildings by category
router.get('/category/:category', async (req, res) => {
    try {
        const buildings = await Building.find({ category: req.params.category });
        
        res.json({
            success: true,
            count: buildings.length,
            data: buildings
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// Get nearby buildings (geospatial)
router.get('/nearby/:lat/:lng', async (req, res) => {
    try {
        const { lat, lng } = req.params;
        const maxDistance = req.query.distance || 1000; // default 1km

        const buildings = await Building.find({
            location: {
                $near: {
                    $geometry: {
                        type: 'Point',
                        coordinates: [parseFloat(lng), parseFloat(lat)]
                    },
                    $maxDistance: parseInt(maxDistance)
                }
            }
        });

        res.json({
            success: true,
            count: buildings.length,
            data: buildings
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// Create building (admin only)
router.post('/', async (req, res) => {
    try {
        const { id, name, lat, lng, category, description } = req.body;

        const building = new Building({
            id,
            name,
            lat,
            lng,
            category,
            description,
            location: {
                type: 'Point',
                coordinates: [lng, lat]
            }
        });

        await building.save();

        res.status(201).json({
            success: true,
            data: building
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            error: error.message
        });
    }
});

// Update building (admin only)
router.put('/:id', async (req, res) => {
    try {
        const building = await Building.findOneAndUpdate(
            { id: req.params.id },
            req.body,
            { new: true, runValidators: true }
        );

        if (!building) {
            return res.status(404).json({
                success: false,
                error: 'Building not found'
            });
        }

        res.json({
            success: true,
            data: building
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            error: error.message
        });
    }
});

// Delete building (admin only)
router.delete('/:id', async (req, res) => {
    try {
        const building = await Building.findOneAndDelete({ id: req.params.id });

        if (!building) {
            return res.status(404).json({
                success: false,
                error: 'Building not found'
            });
        }

        res.json({
            success: true,
            message: 'Building deleted'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

module.exports = router;