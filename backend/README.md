# Campus Navigator Backend API

Professional RESTful API backend for the Campus Navigator web application. Built with Node.js, Express, and MongoDB.

## 📋 Features

✅ **Complete REST API** for building information, search, directions, and location tracking
✅ **User Management** - Registration, login, favorites, preferences
✅ **Location Tracking** - GPS tracking, location history, geospatial queries
✅ **Search Functionality** - Text search, image search (with upload support)
✅ **Building Management** - Complete CRUD operations with categories
✅ **Geospatial Queries** - Find nearby buildings, distance calculations
✅ **Security** - JWT authentication, password hashing, CORS
✅ **Database** - MongoDB with full geospatial indexing
✅ **Error Handling** - Comprehensive error handling and logging
✅ **Rate Limiting** - Protection against abuse
✅ **File Uploads** - Image upload support for photo search

## 🚀 Quick Start

### 1. Prerequisites

- **Node.js** (v14 or higher)
- **MongoDB** (local or MongoDB Atlas)
- **npm** or **yarn**

### 2. Installation

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install
```

### 3. Configuration

Create a `.env` file in the backend directory:

```bash
# Copy from example
cp .env.example .env
```

Edit `.env` with your configuration:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/campus-navigator
JWT_SECRET=your_super_secret_key_here
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:3000
```

### 4. Database Setup

**Option A: Local MongoDB**

```bash
# Start MongoDB service
mongod
```

**Option B: MongoDB Atlas**

Update `.env` with your MongoDB Atlas connection string:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/campus-navigator
```

### 5. Seed Database with Campus Buildings

```bash
# Populate database with campus buildings
node utils/seedDatabase.js
```

You should see:
```
✓ Connected to MongoDB
✓ Cleared existing buildings
✓ Seeded 12 buildings to database
✓ Database seeding completed successfully!
```

### 6. Start the Server

```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

You should see:
```
🚀 Campus Navigator API Server running on http://localhost:5000
📍 Environment: development
📊 Health check: http://localhost:5000/api/health
```

## 📚 API Endpoints

### Buildings

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/buildings` | Get all buildings with pagination |
| GET | `/api/buildings/:id` | Get single building details |
| GET | `/api/buildings/category/:category` | Get buildings by category |
| GET | `/api/buildings/nearby/:lat/:lng` | Get nearby buildings |
| POST | `/api/buildings` | Create building (admin) |
| PUT | `/api/buildings/:id` | Update building (admin) |
| DELETE | `/api/buildings/:id` | Delete building (admin) |

**Example - Get all buildings:**
```bash
curl http://localhost:5000/api/buildings?category=academic&limit=10
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "...",
      "id": "cse",
      "name": "CSE Department",
      "lat": 13.00935,
      "lng": 76.12070,
      "category": "academic",
      "description": "Computer Science & Engineering"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 12,
    "pages": 2
  }
}
```

### Search

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/search?q=query` | Text search buildings |
| POST | `/api/search/advanced` | Advanced search with filters |
| GET | `/api/search/history/:userId` | Get user search history |

**Example - Search buildings:**
```bash
curl http://localhost:5000/api/search?q=library
```

### Users

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/users/register` | Register new user |
| POST | `/api/users/login` | Login user |
| GET | `/api/users/:userId` | Get user profile |
| PUT | `/api/users/:userId` | Update user profile |
| POST | `/api/users/:userId/favorites/:buildingId` | Add to favorites |
| DELETE | `/api/users/:userId/favorites/:buildingId` | Remove from favorites |

**Example - Register user:**
```bash
curl -X POST http://localhost:5000/api/users/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "student@college.edu",
    "password": "securePassword123",
    "name": "John Doe",
    "phone": "+91-9876543210",
    "role": "student"
  }'
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "_id": "...",
    "email": "student@college.edu",
    "name": "John Doe",
    "role": "student"
  }
}
```

**Example - Login:**
```bash
curl -X POST http://localhost:5000/api/users/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "student@college.edu",
    "password": "securePassword123"
  }'
```

### Locations

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/locations` | Save user location |
| GET | `/api/locations/user/:userId` | Get location history |
| GET | `/api/locations/stats/:userId` | Get location statistics |
| GET | `/api/locations/radius/:lat/:lng` | Get locations within radius |

**Example - Save location:**
```bash
curl -X POST http://localhost:5000/api/locations \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "user_id_here",
    "latitude": 13.00944,
    "longitude": 76.12056,
    "accuracy": 10,
    "sessionId": "session123"
  }'
```

### Image Search

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/image-search` | Upload and search by image |
| GET | `/api/image-search/history/:userId` | Get image search history |

**Example - Image search:**
```bash
curl -X POST http://localhost:5000/api/image-search \
  -F "photo=@path/to/image.jpg" \
  -F "userId=user_id_here"
```

### Health Check

```bash
curl http://localhost:5000/api/health
```

**Response:**
```json
{
  "status": "OK",
  "timestamp": "2024-01-20T10:30:00Z",
  "uptime": 1234.56,
  "environment": "development"
}
```

## 🗂️ Project Structure

```
backend/
├── models/                 # MongoDB schemas
│   ├── Building.js        # Building model
│   ├── User.js            # User model
│   ├── Location.js        # Location tracking model
│   └── SearchQuery.js     # Search history model
├── routes/                # API endpoints
│   ├── buildings.js       # Building endpoints
│   ├── search.js          # Search endpoints
│   ├── users.js           # User endpoints
│   ├── locations.js       # Location endpoints
│   └── imageSearch.js     # Image search endpoints
├── utils/
│   └── seedDatabase.js    # Database seeding script
├── uploads/               # Uploaded images directory
├── server.js              # Main server file
├── package.json           # Dependencies
├── .env                   # Environment variables (create from .env.example)
├── .env.example           # Example environment file
└── README.md              # This file
```

## 🔧 Configuration & Customization

### Adding More Buildings

Edit `backend/utils/seedDatabase.js`:

```javascript
const buildingsData = [
    { 
        id: 'building-id',
        name: 'Building Name',
        lat: 13.00944,
        lng: 76.12056,
        category: 'academic',
        description: 'Building description'
    },
    // Add more...
];
```

Then run:
```bash
node utils/seedDatabase.js
```

### Connecting Frontend to Backend

Update your frontend's API base URL. In `frontend/script.js`:

```javascript
const API_BASE_URL = 'http://localhost:5000/api';

// Use in fetch calls:
fetch(`${API_BASE_URL}/buildings`)
    .then(res => res.json())
    .then(data => console.log(data));
```

### Categories Available

- `academic` - Departments, labs, library
- `dining` - Cafeteria, restaurants
- `residence` - Hostels, dormitories
- `recreation` - Sports, gym, leisure
- `admin` - Administrative buildings
- `other` - Miscellaneous

## 🔐 Security Features

- **JWT Authentication** - Token-based user authentication
- **Password Hashing** - Bcrypt for secure password storage
- **CORS** - Cross-origin resource sharing configured
- **Helmet** - HTTP headers security
- **Rate Limiting** - Prevent API abuse (can be configured)
- **Input Validation** - Express-validator for request validation
- **Error Handling** - No sensitive data exposed in errors

## 🗄️ Database Indexes

MongoDB automatically creates these indexes for optimal performance:

```javascript
// Building model
- name (text search)
- category (filtering)
- location (geospatial queries)
- popularity (sorting)

// Location model
- location (geospatial)
- timestamp (time-based queries)
- userId (user lookups)

// User model
- email (login)
```

## 📊 Data Models

### Building
```javascript
{
  id: String,              // Unique identifier
  name: String,            // Building name
  description: String,     // Description
  category: String,        // academic, dining, residence, recreation, admin
  lat: Number,             // Latitude
  lng: Number,             // Longitude
  location: GeoJSON,       // Geospatial point
  address: String,         // Physical address
  phone: String,           // Contact number
  email: String,           // Email address
  amenities: [String],     // Available amenities
  popularity: Number,      // Rating 0-5
  visitCount: Number,      // Number of visits
  reviews: [Object],       // User reviews
  createdAt: Date,
  updatedAt: Date
}
```

### User
```javascript
{
  email: String,           // User email
  password: String,        // Hashed password
  name: String,            // User name
  role: String,            // student, staff, visitor, admin
  preferences: {
    favoriteBuildings: [ObjectId],
    theme: String,
    notifications: Boolean,
    language: String
  },
  searchHistory: [Object],
  locationHistory: [Object],
  stats: {
    totalSearches: Number,
    totalVisits: Number,
    lastVisit: Date
  },
  lastLogin: Date,
  createdAt: Date,
  updatedAt: Date
}
```

## 🧪 Testing API Endpoints

### Using cURL

```bash
# Test health endpoint
curl http://localhost:5000/api/health

# Get all buildings
curl http://localhost:5000/api/buildings

# Search for buildings
curl http://localhost:5000/api/search?q=library

# Get nearby buildings
curl http://localhost:5000/api/buildings/nearby/13.00944/76.12056
```

### Using Postman

1. Import the API endpoints
2. Set `{{BASE_URL}}` to `http://localhost:5000`
3. Use the provided endpoint examples
4. Send requests and view responses

## 🐛 Troubleshooting

### MongoDB Connection Error

```
✗ MongooseError: Cannot connect to MongoDB
```

**Solution:**
- Ensure MongoDB is running: `mongod`
- Check MONGODB_URI in .env file
- Verify MongoDB is listening on correct port (default: 27017)

### Port Already in Use

```
Error: listen EADDRINUSE :::5000
```

**Solution:**
```bash
# Change PORT in .env file or use:
PORT=5001 npm run dev
```

### CORS Error from Frontend

```
Access to XMLHttpRequest blocked by CORS
```

**Solution:**
- Ensure FRONTEND_URL is correctly set in .env
- Check that frontend is running on the URL specified
- Update CORS configuration in `server.js`

## 📦 Deployment

### Deploy to Heroku

```bash
# Create Heroku app
heroku create campus-navigator-api

# Set environment variables
heroku config:set MONGODB_URI=your_atlas_uri
heroku config:set JWT_SECRET=your_secret_key

# Deploy
git push heroku main
```

### Deploy to AWS, DigitalOcean, etc.

1. Install Node.js on server
2. Clone repository
3. Install dependencies: `npm install`
4. Set environment variables
5. Start with PM2: `pm2 start server.js --name "campus-api"`

## 📈 Performance Optimization

- ✅ Database indexes for faster queries
- ✅ Geospatial indexing for location queries
- ✅ Pagination for large datasets
- ✅ Rate limiting to prevent abuse
- ✅ Caching ready (can add Redis)
- ✅ Async/await for non-blocking operations

## 🔮 Future Enhancements

- 🚀 Real-time notifications via WebSockets
- 🤖 ML-based image recognition for photo search
- 📱 Mobile app integration
- 🗺️ Advanced pathfinding algorithms
- 📊 Analytics dashboard
- 🎥 Video tours of buildings
- 🌐 Multi-language support
- 🔔 Event notifications and updates
- 🎓 Integration with student management system

## 📝 License

MIT

## 👨‍💻 Support

For issues or questions:
1. Check the troubleshooting section
2. Review API endpoint examples
3. Check MongoDB connection settings
4. Review console logs for errors

---

**Happy coding! 🎉**