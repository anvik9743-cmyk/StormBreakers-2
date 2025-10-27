# Campus Navigator - Complete Setup Guide

A professional full-stack campus navigation application with GPS tracking, satellite mapping, and turn-by-turn directions.

## 📦 Project Structure

```
campus tracker/
├── frontend/                 # React-based web application
│   ├── index.html           # Main HTML file
│   ├── script.js            # Map & navigation logic
│   ├── search.js            # Search functionality
│   ├── style.css            # Styling
│   └── README.md            # Frontend documentation
├── backend/                 # Node.js/Express API server
│   ├── models/              # MongoDB schemas
│   ├── routes/              # API endpoints
│   ├── utils/               # Helper functions
│   ├── server.js            # Main server file
│   ├── package.json         # Dependencies
│   ├── .env.example         # Environment template
│   ├── README.md            # Backend documentation
│   ├── ENDPOINTS.md         # API reference
│   └── INTEGRATION.md       # Frontend-Backend integration
└── SETUP_GUIDE.md          # This file
```

## 🚀 Quick Start (5 Minutes)

### Prerequisites
- Node.js v14+ ([Download](https://nodejs.org/))
- MongoDB ([Local](https://www.mongodb.com/try/download/community) or [Atlas](https://www.mongodb.com/cloud/atlas))
- Git (optional)

### Step 1: Setup Backend

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Seed database with buildings
node utils/seedDatabase.js
```

### Step 2: Start Backend Server

```bash
# From backend directory
npm run dev
```

Expected output:
```
🚀 Campus Navigator API Server running on http://localhost:5000
📊 Health check: http://localhost:5000/api/health
```

### Step 3: Open Frontend

Open a new terminal and serve the frontend:

```bash
# Option A: Using Python
cd frontend
python -m http.server 3000

# Option B: Using Node.js http-server
npx http-server frontend -p 3000
```

### Step 4: Open Browser

Navigate to: **http://localhost:3000**

You should see:
- ✅ Satellite map loaded
- ✅ Campus buildings visible
- ✅ All features working

---

## 🛠️ Detailed Setup

### Backend Setup

#### 1. Install Node.js
Download from [nodejs.org](https://nodejs.org/) (v14 or higher)

#### 2. Navigate to Backend Directory
```bash
cd "path/to/campus tracker/backend"
```

#### 3. Install Dependencies
```bash
npm install
```

This installs:
- Express (web framework)
- MongoDB (database)
- JWT (authentication)
- Multer (file uploads)
- And more...

#### 4. Setup MongoDB

**Option A: Local MongoDB**

Download and install from [mongodb.com/try/download/community](https://www.mongodb.com/try/download/community)

Start MongoDB:
```bash
# Windows
mongod

# macOS
mongod

# Linux
sudo systemctl start mongod
```

**Option B: MongoDB Atlas (Cloud)**

1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create free account
3. Create cluster
4. Get connection string
5. Update `.env`:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/campus-navigator
```

#### 5. Configure Environment Variables

Create `.env` from template:
```bash
cp .env.example .env
```

Edit `.env`:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/campus-navigator
JWT_SECRET=your_secret_key_change_in_production
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:3000
```

#### 6. Seed Database

Populate with campus buildings:
```bash
node utils/seedDatabase.js
```

Output:
```
✓ Connected to MongoDB
✓ Cleared existing buildings
✓ Seeded 12 buildings to database
✓ Database seeding completed successfully!
```

#### 7. Start Backend Server

```bash
# Development (with auto-reload)
npm run dev

# Production
npm start
```

Expected output:
```
🚀 Campus Navigator API Server running on http://localhost:5000
📍 Environment: development
📊 Health check: http://localhost:5000/api/health
```

#### 8. Test Backend

In another terminal:
```bash
# Test health endpoint
curl http://localhost:5000/api/health

# Get all buildings
curl http://localhost:5000/api/buildings

# Get specific building
curl http://localhost:5000/api/buildings/cse
```

---

### Frontend Setup

#### 1. Navigate to Frontend Directory
```bash
cd "path/to/campus tracker/frontend"
```

#### 2. Update API Configuration (Optional)

Edit `script.js` and update API base URL if needed:
```javascript
const API_BASE_URL = 'http://localhost:5000/api';
```

#### 3. Serve Frontend

**Option A: Python HTTP Server**
```bash
python -m http.server 3000
```

**Option B: Node.js http-server**
```bash
npx http-server . -p 3000
```

**Option C: VS Code Live Server**
- Install extension "Live Server"
- Right-click `index.html` → "Open with Live Server"

#### 4. Open in Browser

Navigate to: **http://localhost:3000**

---

## 🎯 Features Overview

### 🗺️ Satellite Map
- High-resolution Esri satellite imagery
- Multiple map layers (satellite, street)
- Zoom-based detail enhancement
- Smooth pan and zoom

### 📍 GPS Location Tracking
- Real-time blue dot indicator
- Accuracy circle visualization
- Location history tracking
- Latitude/longitude display

### 🧭 Turn-by-Turn Directions
- Building-to-building navigation
- Cardinal direction guidance (N, NE, E, etc.)
- Distance and walking time estimates
- Visual route overlay

### 🔍 Campus Search
- Text search buildings
- Filter by category (academic, dining, residence, etc.)
- Voice search support
- Image/photo search

### 👤 User Management
- User registration/login
- Profile management
- Favorite buildings
- Search/location history

### 🏢 Building Directory
- 12 campus buildings pre-loaded
- Detailed building information
- Categories and amenities
- Building popups with details

---

## 📡 API Reference

### Buildings API
```
GET  /api/buildings                 # Get all buildings
GET  /api/buildings/:id             # Get specific building
GET  /api/buildings/category/:cat   # Get by category
GET  /api/buildings/nearby/:lat/:lng # Get nearby
```

### Search API
```
GET  /api/search?q=query           # Text search
POST /api/search/advanced          # Advanced search
GET  /api/search/history/:userId   # Search history
```

### Users API
```
POST   /api/users/register         # Register
POST   /api/users/login            # Login
GET    /api/users/:userId          # Get profile
PUT    /api/users/:userId          # Update profile
POST   /api/users/:userId/favorites/:buildingId  # Add favorite
DELETE /api/users/:userId/favorites/:buildingId  # Remove favorite
```

### Locations API
```
POST /api/locations                # Save location
GET  /api/locations/user/:userId   # Location history
GET  /api/locations/stats/:userId  # Location statistics
GET  /api/locations/radius/:lat/:lng # Nearby locations
```

### Image Search API
```
POST /api/image-search             # Upload and search
GET  /api/image-search/history/:userId # Search history
```

Complete reference: See `backend/ENDPOINTS.md`

---

## 🔗 Frontend-Backend Integration

### Making API Calls

Example in `frontend/script.js`:
```javascript
// Fetch buildings from backend
async function loadBuildings() {
    const response = await fetch('http://localhost:5000/api/buildings');
    const data = await response.json();
    return data.data;
}

// Search buildings
async function searchBuildings(query) {
    const response = await fetch(
        `http://localhost:5000/api/search?q=${encodeURIComponent(query)}`
    );
    const data = await response.json();
    return data.data;
}
```

### Authentication Flow

```javascript
// Login
async function login(email, password) {
    const response = await fetch('http://localhost:5000/api/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
    });
    
    const data = await response.json();
    localStorage.setItem('token', data.token);
    return data.user;
}

// Use token in requests
const headers = {
    'Authorization': `Bearer ${localStorage.getItem('token')}`
};
```

---

## 🧪 Testing

### Test API Endpoints

```bash
# Health check
curl http://localhost:5000/api/health

# Get all buildings
curl http://localhost:5000/api/buildings

# Search buildings
curl "http://localhost:5000/api/search?q=library"

# Get nearby buildings
curl "http://localhost:5000/api/buildings/nearby/13.00944/76.12056"

# Register user
curl -X POST http://localhost:5000/api/users/register \
  -H "Content-Type: application/json" \
  -d '{
    "email":"test@test.com",
    "password":"Test123",
    "name":"Test User"
  }'
```

### Test Frontend Features

1. **Map Loading**
   - ✅ Satellite map displays
   - ✅ Buildings shown with markers
   - ✅ Can zoom and pan

2. **Location Tracking**
   - ✅ Click "My Location" button
   - ✅ Blue dot appears
   - ✅ Location banner shows

3. **Search**
   - ✅ Type in search box
   - ✅ Buildings highlight on map
   - ✅ Results show in sidebar

4. **Directions**
   - ✅ Select start and end buildings
   - ✅ Click "Get Directions"
   - ✅ Route shows with details

5. **User Management**
   - ✅ Register new user
   - ✅ Login successfully
   - ✅ View profile
   - ✅ Add favorites

---

## 🐛 Troubleshooting

### MongoDB Connection Error
```
✗ MongoDB connection error: connect ECONNREFUSED
```

**Solution:**
- Start MongoDB: `mongod`
- Check MongoDB is running: `mongo`
- Verify MONGODB_URI in .env

### Port Already in Use
```
Error: listen EADDRINUSE :::5000
```

**Solution:**
- Kill process: `lsof -ti:5000 | xargs kill -9`
- Or change port: `PORT=5001 npm run dev`

### CORS Error
```
Access to XMLHttpRequest from localhost:3000 blocked by CORS
```

**Solution:**
- Ensure backend is running
- Check FRONTEND_URL in .env: `FRONTEND_URL=http://localhost:3000`
- Restart backend server

### Buildings Not Loading
```
Empty map with no markers
```

**Solution:**
- Run: `node utils/seedDatabase.js`
- Check MongoDB connection
- Test API: `curl http://localhost:5000/api/buildings`

### Frontend Not Connecting to Backend
```
API calls fail with 404
```

**Solution:**
- Ensure backend is running
- Check API URL in frontend code
- Verify ports: Backend (5000), Frontend (3000)
- Check CORS configuration

---

## 📚 Documentation

- **Backend README**: `backend/README.md` - Complete backend documentation
- **API Endpoints**: `backend/ENDPOINTS.md` - Detailed API reference
- **Integration Guide**: `backend/INTEGRATION.md` - Frontend-Backend integration
- **Frontend README**: `frontend/README.md` - Frontend documentation (if exists)

---

## 🚀 Deployment

### Deploy Backend to Heroku

```bash
# Install Heroku CLI
npm install -g heroku

# Login
heroku login

# Create app
heroku create campus-navigator-api

# Add environment variables
heroku config:set MONGODB_URI=your_mongodb_uri
heroku config:set JWT_SECRET=your_secret_key

# Deploy
git push heroku main

# View logs
heroku logs --tail
```

### Deploy Frontend to Netlify

```bash
# Using Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod --dir=frontend
```

### Update Frontend API URL

In `frontend/script.js`:
```javascript
const API_BASE_URL = 'https://your-api-domain.herokuapp.com/api';
```

---

## 🎓 Learning Resources

- [Express.js Documentation](https://expressjs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Leaflet.js Guide](https://leafletjs.com/)
- [JWT Authentication](https://jwt.io/)
- [REST API Best Practices](https://restfulapi.net/)
- [Web Security](https://owasp.org/www-project-top-ten/)

---

## 💡 Tips & Tricks

### Database Backup
```bash
# Export data
mongodump --db campus-navigator

# Import data
mongorestore --db campus-navigator ./dump/campus-navigator
```

### View Database
```bash
# Connect to MongoDB
mongo

# Show databases
show dbs

# Use database
use campus-navigator

# Show collections
show collections

# View buildings
db.buildings.find()

# View users
db.users.find()
```

### Check Running Processes
```bash
# Windows
netstat -ano | findstr :5000

# macOS/Linux
lsof -i :5000
```

### Clear Database
```bash
# From backend directory
node -e "require('mongoose').connect('mongodb://localhost/campus-navigator').then(() => require('./models/Building').deleteMany({}).then(r => { console.log('Cleared'); process.exit(); }))"
```

---

## 📞 Support

### Getting Help

1. **Check Documentation**: Review README files
2. **Review Logs**: Check console output for errors
3. **Verify Setup**: Run health check: `curl http://localhost:5000/api/health`
4. **Test Endpoints**: Use provided curl commands
5. **Check Connectivity**: Verify frontend-backend communication

### Common Issues Repository

- Check `.env` configuration
- Ensure ports are available
- Verify MongoDB connection
- Check internet connection for CDN resources
- Clear browser cache

---

## ✅ Checklist

Before deploying to production:

- [ ] MongoDB connection working
- [ ] All 12 buildings seeded
- [ ] Backend API responding
- [ ] Frontend loading buildings
- [ ] GPS tracking functional
- [ ] Search working
- [ ] User authentication working
- [ ] SSL certificates configured (for HTTPS)
- [ ] Environment variables secured
- [ ] Error handling tested
- [ ] Rate limiting configured
- [ ] Backup strategy in place

---

## 🎉 You're All Set!

Your Campus Navigator is now ready to use. 

**Quick Commands:**
```bash
# Terminal 1: Backend
cd backend && npm run dev

# Terminal 2: Frontend
cd frontend && python -m http.server 3000

# Terminal 3: MongoDB (if local)
mongod

# Then open browser
http://localhost:3000
```

Enjoy! 🚀📍🗺️

---

**Last Updated:** January 2024