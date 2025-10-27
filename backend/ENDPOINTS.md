# API Endpoints Reference

## Base URL
```
http://localhost:5000/api
```

---

## 🏢 Buildings Endpoints

### Get All Buildings
```
GET /buildings
```

**Query Parameters:**
- `category` - Filter by category (academic, dining, residence, recreation, admin)
- `page` - Page number (default: 1)
- `limit` - Results per page (default: 100)
- `search` - Search in name/description

**Example:**
```bash
curl "http://localhost:5000/api/buildings?category=academic&limit=10&page=1"
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "id": "cse",
      "name": "CSE Department",
      "lat": 13.00935,
      "lng": 76.12070,
      "category": "academic",
      "description": "Computer Science & Engineering",
      "visitCount": 42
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

---

### Get Building by ID
```
GET /buildings/:id
```

**Example:**
```bash
curl http://localhost:5000/api/buildings/cse
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "id": "cse",
    "name": "CSE Department",
    "lat": 13.00935,
    "lng": 76.12070,
    "category": "academic",
    "description": "Computer Science & Engineering",
    "address": "Main Campus",
    "phone": "+91-XXXXXX",
    "amenities": ["WiFi", "Parking", "Lab"],
    "popularity": 4.5,
    "visitCount": 42
  }
}
```

---

### Get Buildings by Category
```
GET /buildings/category/:category
```

**Example:**
```bash
curl http://localhost:5000/api/buildings/category/academic
```

---

### Get Nearby Buildings
```
GET /buildings/nearby/:lat/:lng
```

**Query Parameters:**
- `distance` - Search radius in meters (default: 1000)

**Example:**
```bash
curl "http://localhost:5000/api/buildings/nearby/13.00944/76.12056?distance=500"
```

---

### Create Building (Admin)
```
POST /buildings
```

**Body:**
```json
{
  "id": "new-building",
  "name": "New Building",
  "lat": 13.00944,
  "lng": 76.12056,
  "category": "academic",
  "description": "A new building"
}
```

---

### Update Building (Admin)
```
PUT /buildings/:id
```

**Example:**
```bash
curl -X PUT http://localhost:5000/api/buildings/cse \
  -H "Content-Type: application/json" \
  -d '{"popularity": 5}'
```

---

### Delete Building (Admin)
```
DELETE /buildings/:id
```

---

## 🔍 Search Endpoints

### Text Search
```
GET /search
```

**Query Parameters:**
- `q` - Search query (required)
- `userId` - User ID for logging searches

**Example:**
```bash
curl "http://localhost:5000/api/search?q=library&userId=507f1f77bcf86cd799439011"
```

**Response:**
```json
{
  "success": true,
  "query": "library",
  "count": 1,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "id": "library",
      "name": "Central Library",
      "lat": 13.00960,
      "lng": 76.12000,
      "category": "academic"
    }
  ]
}
```

---

### Advanced Search
```
POST /search/advanced
```

**Body:**
```json
{
  "category": "academic",
  "amenities": ["WiFi", "Parking"],
  "minPopularity": 4,
  "lat": 13.00944,
  "lng": 76.12056,
  "maxDistance": 500
}
```

---

### Search History
```
GET /search/history/:userId
```

---

## 👤 User Endpoints

### Register User
```
POST /users/register
```

**Body:**
```json
{
  "email": "student@college.edu",
  "password": "SecurePass123",
  "name": "John Doe",
  "phone": "+91-9876543210",
  "role": "student"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "_id": "507f1f77bcf86cd799439013",
    "email": "student@college.edu",
    "name": "John Doe",
    "role": "student"
  }
}
```

---

### Login User
```
POST /users/login
```

**Body:**
```json
{
  "email": "student@college.edu",
  "password": "SecurePass123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "_id": "507f1f77bcf86cd799439013",
    "email": "student@college.edu",
    "name": "John Doe",
    "role": "student"
  }
}
```

---

### Get User Profile
```
GET /users/:userId
```

**Headers:**
```
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439013",
    "email": "student@college.edu",
    "name": "John Doe",
    "role": "student",
    "preferences": {
      "favoriteBuildings": [],
      "theme": "light",
      "notifications": true,
      "language": "en"
    },
    "stats": {
      "totalSearches": 5,
      "totalVisits": 12,
      "lastVisit": "2024-01-20T10:30:00Z"
    }
  }
}
```

---

### Update User Profile
```
PUT /users/:userId
```

**Body:**
```json
{
  "name": "John Doe Updated",
  "phone": "+91-9999999999",
  "preferences": {
    "theme": "dark",
    "notifications": false
  }
}
```

---

### Add to Favorites
```
POST /users/:userId/favorites/:buildingId
```

**Example:**
```bash
curl -X POST http://localhost:5000/api/users/507f1f77bcf86cd799439013/favorites/cse \
  -H "Authorization: Bearer {token}"
```

---

### Remove from Favorites
```
DELETE /users/:userId/favorites/:buildingId
```

---

## 📍 Location Endpoints

### Save Location
```
POST /locations
```

**Body:**
```json
{
  "userId": "507f1f77bcf86cd799439013",
  "latitude": 13.00944,
  "longitude": 76.12056,
  "accuracy": 10,
  "altitude": 920,
  "heading": 45,
  "speed": 0,
  "sessionId": "session-123-456"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "location": {
      "_id": "507f1f77bcf86cd799439014",
      "latitude": 13.00944,
      "longitude": 76.12056,
      "accuracy": 10,
      "timestamp": "2024-01-20T10:30:00Z"
    },
    "nearbyBuilding": {
      "id": "main",
      "name": "Main Building"
    }
  }
}
```

---

### Get Location History
```
GET /locations/user/:userId
```

**Query Parameters:**
- `limit` - Number of results (default: 50)
- `days` - Days back to fetch (default: 7)

**Example:**
```bash
curl "http://localhost:5000/api/locations/user/507f1f77bcf86cd799439013?limit=20&days=7"
```

---

### Get Location Statistics
```
GET /locations/stats/:userId
```

**Response:**
```json
{
  "success": true,
  "data": {
    "totalLocations": 42,
    "averageAccuracy": 15.5,
    "latestLocation": {
      "latitude": 13.00944,
      "longitude": 76.12056,
      "timestamp": "2024-01-20T10:30:00Z"
    },
    "locationsByHour": {
      "9": 5,
      "10": 8,
      "11": 6
    }
  }
}
```

---

### Get Locations in Radius
```
GET /locations/radius/:lat/:lng
```

**Query Parameters:**
- `radius` - Search radius in meters (default: 500)

**Example:**
```bash
curl "http://localhost:5000/api/locations/radius/13.00944/76.12056?radius=1000"
```

---

## 🖼️ Image Search Endpoints

### Upload Image and Search
```
POST /image-search
```

**Form Data:**
- `photo` - Image file (required)
- `userId` - User ID (optional)

**Example using cURL:**
```bash
curl -X POST http://localhost:5000/api/image-search \
  -F "photo=@/path/to/image.jpg" \
  -F "userId=507f1f77bcf86cd799439013"
```

**Response:**
```json
{
  "success": true,
  "message": "Image processed successfully",
  "imageUrl": "/uploads/images/1705747800000.jpg",
  "results": {
    "detectedObjects": [],
    "buildings": [
      {
        "_id": "507f1f77bcf86cd799439011",
        "id": "cse",
        "name": "CSE Department"
      }
    ],
    "confidence": 0.5
  }
}
```

---

### Analyze Image
```
POST /image-search/analyze
```

**Form Data:**
- `photo` - Image file (required)

---

### Image Search History
```
GET /image-search/history/:userId
```

---

## 🏥 Health Check Endpoint

### Check API Health
```
GET /health
```

**Response:**
```json
{
  "status": "OK",
  "timestamp": "2024-01-20T10:30:00.000Z",
  "uptime": 1234.56,
  "environment": "development"
}
```

---

## 📋 Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Request successful |
| 201 | Created - Resource created |
| 400 | Bad Request - Invalid input |
| 401 | Unauthorized - Authentication required |
| 404 | Not Found - Resource doesn't exist |
| 409 | Conflict - Resource already exists |
| 500 | Server Error - Internal error |

---

## 🔑 Authentication

All protected endpoints require an `Authorization` header with JWT token:

```
Authorization: Bearer {token}
```

**Example:**
```bash
curl http://localhost:5000/api/users/507f1f77bcf86cd799439013 \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

---

## 📝 Error Response Format

```json
{
  "success": false,
  "error": "Error message describing what went wrong",
  "statusCode": 400
}
```

---

## 🧪 Quick Test Commands

```bash
# Test API is running
curl http://localhost:5000/api/health

# Get all buildings
curl http://localhost:5000/api/buildings

# Search for buildings
curl "http://localhost:5000/api/search?q=library"

# Register user
curl -X POST http://localhost:5000/api/users/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@college.edu","password":"Pass123","name":"Test User"}'

# Get buildings by category
curl http://localhost:5000/api/buildings/category/academic

# Get nearby buildings
curl "http://localhost:5000/api/buildings/nearby/13.00944/76.12056?distance=500"
```

---

**Last Updated:** January 2024