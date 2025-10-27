const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const Building = require('../models/Building');
const SearchQuery = require('../models/SearchQuery');

// Configure multer for file uploads
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        const dir = path.join(__dirname, '../uploads/images');
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }
        cb(null, dir);
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({
    storage: storage,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
    fileFilter: (req, file, cb) => {
        const allowedMimes = ['image/jpeg', 'image/png', 'image/jpg', 'image/gif', 'image/webp'];
        if (allowedMimes.includes(file.mimetype)) {
            cb(null, true);
        } else {
            cb(new Error('Invalid file type. Only JPEG, PNG, GIF, and WebP are allowed.'));
        }
    }
});

// Image search endpoint
router.post('/', upload.single('photo'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                error: 'No image file uploaded'
            });
        }

        const imageUrl = `/uploads/images/${req.file.filename}`;
        const { userId } = req.body;

        // In a real implementation, you would use:
        // 1. Google Vision API for image recognition
        // 2. TensorFlow.js with COCO-SSD model for object detection
        // 3. Custom ML model trained on campus building images
        
        // For now, we'll do a basic implementation that returns all buildings
        // This can be enhanced with real image recognition

        const buildings = await Building.find().limit(10);

        // Log search
        if (userId) {
            const searchQuery = new SearchQuery({
                userId,
                query: 'photo_upload',
                type: 'image',
                imageUrl,
                resultCount: buildings.length,
                results: buildings.map(b => ({ buildingId: b._id })),
                confidence: 0.5 // Placeholder confidence
            });
            await searchQuery.save();
        }

        res.json({
            success: true,
            message: 'Image processed successfully',
            imageUrl,
            results: {
                detectedObjects: [],
                buildings: buildings,
                confidence: 0.5
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// Advanced image recognition (stub for future ML integration)
router.post('/analyze', upload.single('photo'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                error: 'No image file uploaded'
            });
        }

        const imageUrl = `/uploads/images/${req.file.filename}`;

        // TODO: Integrate with actual image recognition service
        // Options:
        // 1. Google Cloud Vision API
        // 2. AWS Rekognition
        // 3. TensorFlow.js COCO-SSD model
        // 4. Custom trained model

        const analysisResult = {
            imageUrl,
            objects: [],
            labels: [],
            text: [],
            faces: [],
            confidence: 0
        };

        res.json({
            success: true,
            data: analysisResult
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// Get image search history
router.get('/history/:userId', async (req, res) => {
    try {
        const searches = await SearchQuery.find({
            userId: req.params.userId,
            type: 'image'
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

module.exports = router;