# Frontend-Backend Integration Guide

## 🔗 Connecting Your Frontend to the Backend API

### Step 1: Create API Configuration

Create `frontend/config.js`:

```javascript
// API Base URL - change based on environment
const API_BASE_URL = process.env.NODE_ENV === 'production'
    ? 'https://your-api-domain.com'
    : 'http://localhost:5000/api';

const API_ENDPOINTS = {
    buildings: '/buildings',
    search: '/search',
    users: '/users',
    locations: '/locations',
    imageSearch: '/image-search'
};

export { API_BASE_URL, API_ENDPOINTS };
```

### Step 2: Update Frontend JavaScript

Replace hardcoded building data with API calls in `frontend/script.js`:

```javascript
// OLD: Static buildings array
// const campusBuildings = [...]

// NEW: Fetch from backend
async function loadBuildings() {
    try {
        const response = await fetch('http://localhost:5000/api/buildings');
        const data = await response.json();
        return data.data || [];
    } catch (error) {
        console.error('Failed to load buildings:', error);
        return [];
    }
}

// Load buildings on page load
let campusBuildings = [];
loadBuildings().then(buildings => {
    campusBuildings = buildings;
    initializeMap();
});
```

### Step 3: Implement User Authentication

Update `frontend/script.js` with user management:

```javascript
// User authentication state
let currentUser = null;
let authToken = null;

// Login function
async function loginUser(email, password) {
    try {
        const response = await fetch('http://localhost:5000/api/users/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
        
        const data = await response.json();
        if (data.success) {
            currentUser = data.user;
            authToken = data.token;
            localStorage.setItem('authToken', authToken);
            localStorage.setItem('userId', data.user._id);
            return true;
        }
        return false;
    } catch (error) {
        console.error('Login failed:', error);
        return false;
    }
}

// Get authenticated headers
function getAuthHeaders() {
    return {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${authToken}`
    };
}
```

### Step 4: Implement Search Functionality

Update `frontend/search.js`:

```javascript
// Text search
async function performTextSearch(query) {
    if (!query || !query.trim()) return;
    
    try {
        const response = await fetch(
            `http://localhost:5000/api/search?q=${encodeURIComponent(query)}&userId=${localStorage.getItem('userId')}`
        );
        const data = await response.json();
        
        if (data.success) {
            displaySearchResults(data.data);
            highlightBuildingsOnMap(data.data);
        }
    } catch (error) {
        console.error('Search failed:', error);
    }
}

// Image search
async function performImageSearch(file) {
    const formData = new FormData();
    formData.append('photo', file);
    formData.append('userId', localStorage.getItem('userId'));
    
    try {
        const response = await fetch('http://localhost:5000/api/image-search', {
            method: 'POST',
            body: formData,
            headers: {
                'Authorization': `Bearer ${authToken}`
            }
        });
        
        const data = await response.json();
        if (data.success) {
            displaySearchResults(data.results.buildings);
        }
    } catch (error) {
        console.error('Image search failed:', error);
    }
}
```

### Step 5: Implement Location Tracking

Update location tracking in `frontend/script.js`:

```javascript
// Save location to backend
async function saveLocationToBackend(latitude, longitude, accuracy) {
    try {
        const response = await fetch('http://localhost:5000/api/locations', {
            method: 'POST',
            headers: getAuthHeaders(),
            body: JSON.stringify({
                userId: localStorage.getItem('userId'),
                latitude,
                longitude,
                accuracy,
                sessionId: generateSessionId()
            })
        });
        
        const data = await response.json();
        if (data.success && data.data.nearbyBuilding) {
            console.log('Nearby building:', data.data.nearbyBuilding);
        }
    } catch (error) {
        console.error('Failed to save location:', error);
    }
}

// Get location history
async function getLocationHistory() {
    try {
        const userId = localStorage.getItem('userId');
        const response = await fetch(
            `http://localhost:5000/api/locations/user/${userId}?days=7`,
            { headers: getAuthHeaders() }
        );
        
        const data = await response.json();
        return data.data || [];
    } catch (error) {
        console.error('Failed to get location history:', error);
        return [];
    }
}
```

### Step 6: Implement Directions API Integration

Update directions in `frontend/script.js`:

```javascript
// Get directions between two buildings
async function getDirections(fromBuildingId, toBuildingId) {
    try {
        const fromBuilding = await getBuildingById(fromBuildingId);
        const toBuilding = await getBuildingById(toBuildingId);
        
        // Calculate distance and bearing locally
        const distance = calculateDistance(
            fromBuilding.lat, fromBuilding.lng,
            toBuilding.lat, toBuilding.lng
        );
        
        const bearing = calculateBearing(
            fromBuilding.lat, fromBuilding.lng,
            toBuilding.lat, toBuilding.lng
        );
        
        return {
            from: fromBuilding,
            to: toBuilding,
            distance,
            bearing,
            walkingTime: Math.ceil(distance / 1.4 / 60)
        };
    } catch (error) {
        console.error('Failed to get directions:', error);
    }
}

// Helper function
async function getBuildingById(buildingId) {
    const response = await fetch(`http://localhost:5000/api/buildings/${buildingId}`);
    const data = await response.json();
    return data.data;
}
```

### Step 7: Add Favorite Buildings

```javascript
// Add to favorites
async function addFavorite(buildingId) {
    const userId = localStorage.getItem('userId');
    try {
        const response = await fetch(
            `http://localhost:5000/api/users/${userId}/favorites/${buildingId}`,
            {
                method: 'POST',
                headers: getAuthHeaders()
            }
        );
        
        const data = await response.json();
        if (data.success) {
            console.log('Added to favorites');
        }
    } catch (error) {
        console.error('Failed to add favorite:', error);
    }
}

// Remove from favorites
async function removeFavorite(buildingId) {
    const userId = localStorage.getItem('userId');
    try {
        const response = await fetch(
            `http://localhost:5000/api/users/${userId}/favorites/${buildingId}`,
            {
                method: 'DELETE',
                headers: getAuthHeaders()
            }
        );
        
        const data = await response.json();
        if (data.success) {
            console.log('Removed from favorites');
        }
    } catch (error) {
        console.error('Failed to remove favorite:', error);
    }
}
```

### Step 8: Update Index HTML

Add login/registration UI to `frontend/index.html`:

```html
<!-- Add to navigation -->
<div class="auth-section" id="auth-section">
    <button id="login-btn" class="auth-btn">Login</button>
    <button id="register-btn" class="auth-btn">Register</button>
    <div id="user-profile" style="display: none;">
        <span id="user-name"></span>
        <button id="logout-btn" class="auth-btn">Logout</button>
    </div>
</div>

<!-- Login Modal -->
<div id="login-modal" class="modal" style="display: none;">
    <div class="modal-content">
        <h2>Login</h2>
        <input type="email" id="login-email" placeholder="Email">
        <input type="password" id="login-password" placeholder="Password">
        <button onclick="handleLogin()">Login</button>
        <button onclick="closeModal()">Cancel</button>
    </div>
</div>
```

## 🔄 Running Both Frontend & Backend

### Terminal 1 - Backend

```bash
cd backend
npm install
npm run dev
```

Should show:
```
🚀 Campus Navigator API Server running on http://localhost:5000
```

### Terminal 2 - Frontend

```bash
# If using a simple HTTP server
python -m http.server 3000 --directory frontend

# Or with Node.js http-server
npx http-server frontend -p 3000
```

Should show:
```
Starting up http-server, serving frontend
Hit CTRL-C to stop the server
```

### Terminal 3 - MongoDB (if local)

```bash
mongod
```

## 🧪 Testing the Integration

### 1. Test API Endpoints

```bash
# Check backend health
curl http://localhost:5000/api/health

# Get buildings
curl http://localhost:5000/api/buildings

# Search buildings
curl http://localhost:5000/api/search?q=library
```

### 2. Open Frontend in Browser

```
http://localhost:3000
```

### 3. Test Features

- ✅ Load buildings from backend
- ✅ Search functionality works
- ✅ User registration/login
- ✅ Location tracking saves to backend
- ✅ Favorites functionality works

## 🔒 Environment Variables

Create `.env` files for both frontend and backend:

**backend/.env:**
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/campus-navigator
JWT_SECRET=your_secret_key
FRONTEND_URL=http://localhost:3000
```

**frontend/.env** (if using build tool):
```
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_ENV=development
```

## 📱 Production Deployment

### Frontend Deployment (Netlify/Vercel)

1. Build frontend (if applicable)
2. Deploy to Netlify/Vercel
3. Set API endpoint to production backend URL

### Backend Deployment (Heroku/AWS)

1. Create account on Heroku or AWS
2. Set environment variables
3. Deploy using Git or Docker
4. Update frontend API URL

### Update Frontend for Production

In `frontend/script.js`:
```javascript
const API_BASE_URL = 'https://your-api-domain.com/api';
```

## 🚨 Common Issues & Solutions

### CORS Error

**Problem:** Access denied from frontend to backend

**Solution:** Ensure CORS is configured in backend `.env`:
```
FRONTEND_URL=http://localhost:3000
```

### 404 API Endpoints

**Problem:** Endpoints return 404

**Solution:** 
- Ensure backend is running
- Check endpoint URL matches server routes
- Verify MongoDB connection

### Authentication Fails

**Problem:** Login doesn't work

**Solution:**
- Register user first
- Check credentials
- Verify JWT_SECRET is set in .env

## 📚 Additional Resources

- [Leaflet.js Documentation](https://leafletjs.com/)
- [Express.js Guide](https://expressjs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [JWT Authentication](https://jwt.io/)

---

Happy integrating! 🚀