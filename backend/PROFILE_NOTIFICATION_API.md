# Profile & Notification API Documentation

## Overview
Complete Profile and Notification system for Campus Navigator backend with user statistics, activity tracking, and announcement management.

---

## 📋 TABLE OF CONTENTS

1. [Profile Endpoints](#profile-endpoints)
2. [Notification Endpoints](#notification-endpoints)
3. [Data Models](#data-models)
4. [Usage Examples](#usage-examples)
5. [Error Handling](#error-handling)

---

## 👤 PROFILE ENDPOINTS

### 1. Get User Profile (Basic)
```
GET /api/users/:userId
```

**Description:** Retrieve basic user profile information (authentication endpoint)

**Response:**
```json
{
    "success": true,
    "data": {
        "_id": "user_id",
        "email": "user@example.com",
        "name": "John Doe",
        "phone": "1234567890",
        "role": "student",
        "preferences": {
            "favoriteBuildings": [],
            "theme": "light",
            "notifications": true,
            "language": "en"
        },
        "stats": {
            "totalSearches": 10,
            "totalVisits": 5,
            "lastVisit": "2024-01-15T10:30:00Z"
        }
    }
}
```

---

### 2. Get Comprehensive Profile with Stats
```
GET /api/users/:userId/profile
```

**Description:** Get detailed profile with calculated statistics and activity metrics

**Response:**
```json
{
    "success": true,
    "data": {
        "_id": "user_id",
        "email": "user@example.com",
        "name": "John Doe",
        "phone": "1234567890",
        "role": "student",
        "preferences": {
            "favoriteBuildings": ["building_id_1", "building_id_2"],
            "theme": "light",
            "notifications": true,
            "language": "en"
        },
        "stats": {
            "totalSearches": 25,
            "totalVisits": 15,
            "lastVisit": "2024-01-15T10:30:00Z",
            "uniqueSearches": 12,
            "uniqueLocations": 8,
            "recentSearches": 5,
            "recentVisits": 3,
            "memberSince": "2023-12-01T00:00:00Z",
            "accountAge": 45
        }
    }
}
```

**Fields:**
- `uniqueSearches` - Number of unique search queries
- `uniqueLocations` - Number of unique buildings visited
- `recentSearches` - Searches in last 7 days
- `recentVisits` - Building visits in last 7 days
- `accountAge` - Days since account creation

---

### 3. Get User Activity Summary
```
GET /api/users/:userId/activity
```

**Description:** Retrieve user activity analytics including top searches and weekly activity breakdown

**Response:**
```json
{
    "success": true,
    "data": {
        "totalSearches": 25,
        "totalVisits": 15,
        "topSearches": [
            { "query": "Library", "count": 5 },
            { "query": "Cafeteria", "count": 3 },
            { "query": "Gym", "count": 2 }
        ],
        "activityByWeek": {
            "week_0": 5,
            "week_1": 3,
            "week_2": 2
        },
        "lastLogin": "2024-01-15T10:30:00Z",
        "createdAt": "2023-12-01T00:00:00Z"
    }
}
```

---

### 4. Get User Search History
```
GET /api/users/:userId/search-history?limit=50&skip=0
```

**Description:** Get paginated search history

**Query Parameters:**
- `limit` (default: 50) - Number of records to return
- `skip` (default: 0) - Number of records to skip for pagination

**Response:**
```json
{
    "success": true,
    "count": 10,
    "total": 25,
    "data": [
        {
            "query": "Library",
            "timestamp": "2024-01-15T10:30:00Z",
            "results": 1
        }
    ]
}
```

---

### 5. Clear Search History
```
DELETE /api/users/:userId/search-history
```

**Description:** Clear all search history for a user

**Response:**
```json
{
    "success": true,
    "message": "Search history cleared"
}
```

---

### 6. Update User Profile
```
PUT /api/users/:userId
```

**Description:** Update user profile information (name, phone, preferences)

**Request Body:**
```json
{
    "name": "Jane Doe",
    "phone": "9876543210",
    "preferences": {
        "theme": "dark",
        "language": "en",
        "notifications": false
    }
}
```

**Response:**
```json
{
    "success": true,
    "data": {
        "_id": "user_id",
        "name": "Jane Doe",
        "phone": "9876543210",
        "preferences": {
            "theme": "dark",
            "language": "en",
            "notifications": false,
            "favoriteBuildings": []
        }
    }
}
```

---

### 7. Update User Preferences
```
PUT /api/users/:userId/preferences
```

**Description:** Update specific user preferences

**Request Body:**
```json
{
    "theme": "dark",
    "language": "es",
    "notifications": true
}
```

**Response:**
```json
{
    "success": true,
    "message": "Preferences updated",
    "data": {
        "favoriteBuildings": [],
        "theme": "dark",
        "notifications": true,
        "language": "es"
    }
}
```

---

### 8. Add Favorite Building
```
POST /api/users/:userId/favorites/:buildingId
```

**Description:** Add a building to user's favorites

**Response:**
```json
{
    "success": true,
    "message": "Building added to favorites",
    "data": ["building_id_1", "building_id_2"]
}
```

---

### 9. Remove Favorite Building
```
DELETE /api/users/:userId/favorites/:buildingId
```

**Description:** Remove a building from user's favorites

**Response:**
```json
{
    "success": true,
    "message": "Building removed from favorites",
    "data": ["building_id_1"]
}
```

---

## 🔔 NOTIFICATION ENDPOINTS

### 1. Get User Notifications
```
GET /api/notifications/user/:userId?limit=20&skip=0&unreadOnly=false
```

**Description:** Get paginated notifications for a user with unread count

**Query Parameters:**
- `limit` (default: 20) - Number of notifications to return
- `skip` (default: 0) - Offset for pagination
- `unreadOnly` (default: false) - Show only unread notifications

**Response:**
```json
{
    "success": true,
    "count": 10,
    "total": 50,
    "unreadCount": 5,
    "data": [
        {
            "_id": "notification_id",
            "userId": "user_id",
            "buildingId": "building_id",
            "type": "building_update",
            "title": "Library Update",
            "message": "The library has extended hours",
            "category": "announcement",
            "priority": "medium",
            "read": false,
            "createdAt": "2024-01-15T10:30:00Z"
        }
    ]
}
```

---

### 2. Get Single Notification
```
GET /api/notifications/:notificationId
```

**Description:** Retrieve a specific notification

**Response:**
```json
{
    "success": true,
    "data": {
        "_id": "notification_id",
        "userId": "user_id",
        "buildingId": "building_id",
        "type": "building_update",
        "title": "Library Update",
        "message": "The library has extended hours",
        "category": "announcement",
        "priority": "medium",
        "read": false,
        "readAt": null,
        "actionUrl": "/buildings/library",
        "imageUrl": "https://...",
        "metadata": {
            "buildingName": "Main Library",
            "buildingCategory": "academic",
            "location": {
                "latitude": 40.0,
                "longitude": -74.0
            }
        },
        "expiresAt": "2024-02-14T10:30:00Z",
        "createdAt": "2024-01-15T10:30:00Z"
    }
}
```

---

### 3. Create Notification
```
POST /api/notifications
```

**Description:** Create a single notification for a user

**Request Body:**
```json
{
    "userId": "user_id",
    "buildingId": "building_id",
    "type": "building_update",
    "title": "Library Update",
    "message": "The library has extended hours on weekends",
    "category": "announcement",
    "priority": "medium",
    "metadata": {
        "buildingName": "Main Library",
        "buildingCategory": "academic",
        "location": {
            "latitude": 40.0,
            "longitude": -74.0
        }
    }
}
```

**Parameters:**
- `type` (required): `building_update`, `building_announcement`, `nearby_alert`, `system_notice`
- `category` (optional): `maintenance`, `closure`, `event`, `announcement`, `emergency`, `general`
- `priority` (optional): `low`, `medium`, `high`, `urgent`

**Response:**
```json
{
    "success": true,
    "message": "Notification created successfully",
    "data": { /* notification object */ }
}
```

---

### 4. Bulk Create Notifications
```
POST /api/notifications/bulk/create
```

**Description:** Create notifications for multiple users (broadcast)

**Request Body:**
```json
{
    "userIds": ["user_id_1", "user_id_2", "user_id_3"],
    "type": "building_announcement",
    "title": "Campus Maintenance",
    "message": "Campus will undergo maintenance on Saturday",
    "category": "maintenance",
    "priority": "high",
    "metadata": {
        "location": {
            "latitude": 40.0,
            "longitude": -74.0
        }
    }
}
```

**Response:**
```json
{
    "success": true,
    "message": "3 notifications created successfully",
    "count": 3,
    "data": [ /* array of notification objects */ ]
}
```

---

### 5. Mark Notification as Read
```
PUT /api/notifications/:notificationId/read
```

**Description:** Mark a single notification as read

**Response:**
```json
{
    "success": true,
    "message": "Notification marked as read",
    "data": {
        "_id": "notification_id",
        "read": true,
        "readAt": "2024-01-15T11:00:00Z"
    }
}
```

---

### 6. Mark All Notifications as Read
```
PUT /api/notifications/user/:userId/read-all
```

**Description:** Mark all unread notifications as read for a user

**Response:**
```json
{
    "success": true,
    "message": "All notifications marked as read",
    "updatedCount": 5
}
```

---

### 7. Get Notifications by Category
```
GET /api/notifications/user/:userId/category/:category?limit=20&skip=0
```

**Description:** Get notifications filtered by category

**Categories:** `maintenance`, `closure`, `event`, `announcement`, `emergency`, `general`

**Response:**
```json
{
    "success": true,
    "count": 5,
    "total": 10,
    "data": [ /* notifications with specified category */ ]
}
```

---

### 8. Get Notifications by Priority
```
GET /api/notifications/user/:userId/priority/:priority?limit=20&skip=0
```

**Description:** Get notifications filtered by priority

**Priorities:** `low`, `medium`, `high`, `urgent`

**Response:**
```json
{
    "success": true,
    "count": 3,
    "total": 8,
    "data": [ /* notifications with specified priority */ ]
}
```

---

### 9. Delete Notification
```
DELETE /api/notifications/:notificationId
```

**Description:** Delete a single notification

**Response:**
```json
{
    "success": true,
    "message": "Notification deleted successfully"
}
```

---

### 10. Delete All Notifications
```
DELETE /api/notifications/user/:userId/all
```

**Description:** Delete all notifications for a user

**Response:**
```json
{
    "success": true,
    "message": "All notifications deleted",
    "deletedCount": 15
}
```

---

## 📊 DATA MODELS

### User Model (Enhanced)
```javascript
{
    email: String (unique, required),
    password: String (hashed, required),
    name: String (required),
    phone: String,
    role: String (enum: student, staff, visitor, admin),
    preferences: {
        favoriteBuildings: [ObjectId],
        theme: String (light/dark),
        notifications: Boolean,
        language: String
    },
    searchHistory: [{
        query: String,
        timestamp: Date,
        results: Number
    }],
    locationHistory: [{
        buildingId: ObjectId,
        visitedAt: Date
    }],
    stats: {
        totalSearches: Number,
        totalVisits: Number,
        lastVisit: Date
    },
    lastLogin: Date,
    isActive: Boolean,
    createdAt: Date,
    updatedAt: Date
}
```

### Notification Model
```javascript
{
    userId: ObjectId (required),
    buildingId: ObjectId,
    type: String (enum: building_update, building_announcement, nearby_alert, system_notice),
    title: String (required),
    message: String (required),
    category: String (enum: maintenance, closure, event, announcement, emergency, general),
    priority: String (enum: low, medium, high, urgent),
    read: Boolean,
    readAt: Date,
    actionUrl: String,
    imageUrl: String,
    metadata: {
        buildingName: String,
        buildingCategory: String,
        location: {
            latitude: Number,
            longitude: Number
        }
    },
    expiresAt: Date (auto-delete after this date),
    createdAt: Date,
    updatedAt: Date
}
```

---

## 💡 USAGE EXAMPLES

### Example 1: Create a Building Announcement
```bash
curl -X POST http://localhost:5000/api/notifications/bulk/create \
  -H "Content-Type: application/json" \
  -d '{
    "userIds": ["user_id_1", "user_id_2", "user_id_3"],
    "type": "building_announcement",
    "title": "Library Extended Hours",
    "message": "The library is now open until 11 PM on weekdays",
    "category": "announcement",
    "priority": "medium",
    "metadata": {
      "buildingName": "Main Library",
      "buildingCategory": "academic"
    }
  }'
```

### Example 2: Get User Profile with Stats
```bash
curl -X GET http://localhost:5000/api/users/user_id/profile
```

### Example 3: Get Unread Notifications
```bash
curl -X GET "http://localhost:5000/api/notifications/user/user_id?unreadOnly=true"
```

### Example 4: Mark All Notifications as Read
```bash
curl -X PUT http://localhost:5000/api/notifications/user/user_id/read-all
```

### Example 5: Get High Priority Notifications
```bash
curl -X GET "http://localhost:5000/api/notifications/user/user_id/priority/high"
```

---

## ⚠️ ERROR HANDLING

### Common Error Responses

**Missing Required Fields (400):**
```json
{
    "success": false,
    "error": "userId, type, title, and message are required"
}
```

**User Not Found (404):**
```json
{
    "success": false,
    "error": "User not found"
}
```

**Notification Not Found (404):**
```json
{
    "success": false,
    "error": "Notification not found"
}
```

**Server Error (500):**
```json
{
    "success": false,
    "error": "Error message"
}
```

---

## 🔄 NOTIFICATION LIFECYCLE

1. **Create** → Notification created with status `read: false`
2. **Read** → User receives notification in list
3. **Mark as Read** → User clicks notification, `read: true`, `readAt` timestamp set
4. **Delete** → User can delete individually or clear all
5. **Expire** → Auto-deleted after `expiresAt` date (default 30 days)

---

## 📌 BEST PRACTICES

1. **Profile Updates:**
   - Always validate user ID before fetching profile
   - Use `/profile` endpoint for comprehensive stats
   - Cache profile data on frontend to reduce API calls

2. **Notifications:**
   - Use bulk create for broadcasts to many users
   - Set appropriate priority and category for sorting
   - Consider user preferences before sending
   - Implement pagination to handle large notification lists
   - Set `expiresAt` to auto-clean old notifications

3. **Activity Tracking:**
   - Regularly sync searchHistory from frontend
   - Track locationHistory for user engagement metrics
   - Use activity data for recommendations

---

## 🚀 QUICK START

1. **Get user profile:**
   ```
   GET /api/users/USER_ID/profile
   ```

2. **Get user notifications:**
   ```
   GET /api/notifications/user/USER_ID
   ```

3. **Send announcement to all users:**
   ```
   POST /api/notifications/bulk/create
   ```

4. **Mark notification as read:**
   ```
   PUT /api/notifications/NOTIFICATION_ID/read
   ```

---

## 📞 Integration with Frontend

The frontend can use these endpoints to:

1. Display user profile and statistics
2. Show notification center with unread count
3. Allow users to manage preferences
4. Display activity history
5. Manage favorite buildings
6. Clear search history

---

## ✅ TESTING CHECKLIST

- [ ] Create user account
- [ ] Update user profile
- [ ] Get profile with stats
- [ ] Create notification
- [ ] Get notifications
- [ ] Mark as read
- [ ] Delete notification
- [ ] Bulk create notifications
- [ ] Get by category
- [ ] Get by priority
- [ ] Test pagination
- [ ] Test error handling

---

Last Updated: January 2024
Version: 1.0