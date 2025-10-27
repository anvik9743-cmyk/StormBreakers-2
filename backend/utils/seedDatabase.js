const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Building = require('../models/Building');

dotenv.config();

// Campus buildings data - matches your frontend data
const buildingsData = [
    { id: 'main', name: 'Main Building (Admin)', lat: 13.00944, lng: 76.12056, category: 'admin', description: 'Administrative Building - Main Entry' },
    { id: 'cse', name: 'CSE Department', lat: 13.00935, lng: 76.12070, category: 'academic', description: 'Computer Science & Engineering' },
    { id: 'ece', name: 'ECE Department', lat: 13.00955, lng: 76.12045, category: 'academic', description: 'Electronics & Communication' },
    { id: 'mech', name: 'Mechanical Engineering', lat: 13.00920, lng: 76.12030, category: 'academic', description: 'Mechanical Engineering Department' },
    { id: 'civil', name: 'Civil Engineering', lat: 13.00955, lng: 76.12075, category: 'academic', description: 'Civil Engineering Department' },
    { id: 'library', name: 'Central Library', lat: 13.00960, lng: 76.12000, category: 'academic', description: 'Main Library & Resource Center' },
    { id: 'cafeteria', name: 'Main Cafeteria', lat: 13.00900, lng: 76.12080, category: 'dining', description: 'Dining & Food Court' },
    { id: 'hostel1', name: 'Boys Hostel Block A', lat: 13.00880, lng: 76.12040, category: 'residence', description: 'Residential Block A' },
    { id: 'hostel2', name: 'Boys Hostel Block B', lat: 13.00875, lng: 76.12100, category: 'residence', description: 'Residential Block B' },
    { id: 'gym', name: 'Sports Complex', lat: 13.00850, lng: 76.12070, category: 'recreation', description: 'Gymnasium & Sports Facilities' },
    { id: 'lab', name: 'Computing Lab', lat: 13.00940, lng: 76.12090, category: 'academic', description: 'Central Computing Laboratory' },
    { id: 'clinic', name: 'Medical Center', lat: 13.00920, lng: 76.12000, category: 'admin', description: 'Campus Medical Center' }
];

async function seedDatabase() {
    try {
        console.log('Connecting to MongoDB...');
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/campus-navigator', {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });

        console.log('✓ Connected to MongoDB');

        // Clear existing buildings
        await Building.deleteMany({});
        console.log('✓ Cleared existing buildings');

        // Insert new buildings
        const buildings = buildingsData.map(building => ({
            ...building,
            location: {
                type: 'Point',
                coordinates: [building.lng, building.lat]
            },
            amenities: [],
            popularity: Math.floor(Math.random() * 5) + 1
        }));

        await Building.insertMany(buildings);
        console.log(`✓ Seeded ${buildings.length} buildings to database`);

        console.log('\n✓ Database seeding completed successfully!');
        process.exit(0);
    } catch (error) {
        console.error('✗ Error seeding database:', error);
        process.exit(1);
    }
}

seedDatabase();