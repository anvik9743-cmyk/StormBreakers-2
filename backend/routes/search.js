const express = require('express');
const router = express.Router();
const Building = require('../models/Building');
const SearchQuery = require('../models/SearchQuery');

// Text search
router.get('/', async (req, res) => {
    try {
        const { q, userId } = req.query;

        if (!q || q.trim() === '') {
            return res.status(400).json({
                success: false,
                error: 'Search query is required'
            });
        }

        // Search in building names and descriptions
        const results = await Building.find({
            $or: [
                { name: { $regex: q, $options: 'i' } },
                { description: { $regex: q, $options: 'i' } },
                { category: { $regex: q, $options: 'i' } },
                { amenities: { $in: [new RegExp(q, 'i')] } }
            ]
        }).limit(20);

        // Log search query
        if (userId) {
            const searchQuery = new SearchQuery({
                userId,
                query: q,
                type: 'text',
                resultCount: results.length,
                results: results.map(r => ({ buildingId: r._id }))
            });
            await searchQuery.save();
        }

        res.json({
            success: true,
            query: q,
            count: results.length,
            data: results
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// Advanced search with filters
router.post('/advanced', async (req, res) => {
    try {
        const { category, amenities, minPopularity, maxDistance, lat, lng } = req.body;

        let query = {};

        if (category) {
            query.category = category;
        }

        if (amenities && amenities.length > 0) {
            query.amenities = { $in: amenities };
        }

        if (minPopularity) {
            query.popularity = { $gte: minPopularity };
        }

        let buildings = await Building.find(query);

        // Apply distance filter if coordinates provided
        if (lat && lng && maxDistance) {
            buildings = buildings.filter(building => {
                const distance = calculateDistance(
                    lat, lng,
                    building.lat, building.lng
                );
                return distance <= maxDistance;
            });
        }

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

// Get search history
router.get('/history/:userId', async (req, res) => {
    try {
        const searches = await SearchQuery.find({
            userId: req.params.userId
        })
        .sort({ timestamp: -1 })
        .limit(20);

        res.json({
            success: true,
            count: searches.length,
            data: searches
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// Helper function to calculate distance
function calculateDistance(lat1, lng1, lat2, lng2) {
    const R = 6371000; // Earth's radius in meters
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a = 
        Math.sin(dLat/2) * Math.sin(dLat/2) +
        Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
        Math.sin(dLng/2) * Math.sin(dLng/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
}

module.exports = router;