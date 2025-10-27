# Profile & Notification API - Testing Guide

## Quick Start Testing

### Prerequisites
1. Backend running: `npm run dev` (should be on `http://localhost:5000`)
2. MongoDB running and connected
3. Use Postman, curl, or VS Code REST Client

---

## 🧪 STEP-BY-STEP TESTING

### Step 1: Register & Login

**Register User:**
```bash
POST http://localhost:5000/api/users/register
Content-Type: application/json

{
    "email": "test@example.com",
    "password": "password123",
    "name": "John Doe",
    "phone": "1234567890",
    "role": "student"
}
```

**Expected Response:**
```json
{
    "success": true,
    "message": "User registered successfully",
    "token": "jwt_token_here",
    "user": {
        "_id": "user_id_from_response",
        "email": "test@example.com",
        "name": "John Doe"
    }
}
```

**Save the user_id from response for further testing**

---

### Step 2: Test Profile Endpoints

#### Get Basic Profile
```bash
GET http://localhost:5000/api/users/{user_id}
```

#### Get Comprehensive Profile (with stats)
```bash
GET http://localhost:5000/api/users/{user_id}/profile
```

**Should return:**
- Basic user info
- Stats with uniqueSearches, uniqueLocations
- Account age, member since date

#### Get Activity Summary
```bash
GET http://localhost:5000/api/users/{user_id}/activity
```

**Should return:**
- totalSearches, totalVisits
- topSearches array
- activityByWeek breakdown

#### Get Search History
```bash
GET http://localhost:5000/api/users/{user_id}/search-history?limit=10&skip=0
```

#### Update Preferences
```bash
PUT http://localhost:5000/api/users/{user_id}/preferences
Content-Type: application/json

{
    "theme": "dark",
    "language": "es",
    "notifications": false
}
```

---

### Step 3: Test Favorite Buildings

#### Add Favorite
```bash
POST http://localhost:5000/api/users/{user_id}/favorites/{building_id}
```

**Note:** Use a valid building_id from your database or create one first

#### Remove Favorite
```bash
DELETE http://localhost:5000/api/users/{user_id}/favorites/{building_id}
```

---

### Step 4: Test Notification Endpoints

#### Create Single Notification
```bash
POST http://localhost:5000/api/notifications
Content-Type: application/json

{
    "userId": "{user_id}",
    "buildingId": "{building_id}",
    "type": "building_announcement",
    "title": "Library Update",
    "message": "The library is now open on Sundays",
    "category": "announcement",
    "priority": "medium"
}
```

**Types:** building_update, building_announcement, nearby_alert, system_notice
**Categories:** maintenance, closure, event, announcement, emergency, general
**Priorities:** low, medium, high, urgent

#### Create Multiple Notifications (Broadcast)
```bash
POST http://localhost:5000/api/notifications/bulk/create
Content-Type: application/json

{
    "userIds": ["{user_id}", "{user_id_2}"],
    "type": "building_announcement",
    "title": "Campus Maintenance",
    "message": "Campus will undergo maintenance this weekend",
    "category": "maintenance",
    "priority": "high"
}
```

#### Get All Notifications
```bash
GET http://localhost:5000/api/notifications/user/{user_id}?limit=20&skip=0
```

**Response includes:**
- count, total, unreadCount
- Array of notifications

#### Get Only Unread Notifications
```bash
GET http://localhost:5000/api/notifications/user/{user_id}?unreadOnly=true
```

#### Get Single Notification
```bash
GET http://localhost:5000/api/notifications/{notification_id}
```

#### Mark as Read
```bash
PUT http://localhost:5000/api/notifications/{notification_id}/read
```

**Response includes:**
- read: true
- readAt: timestamp

#### Mark All as Read
```bash
PUT http://localhost:5000/api/notifications/user/{user_id}/read-all
```

#### Get High Priority Notifications
```bash
GET http://localhost:5000/api/notifications/user/{user_id}/priority/high
```

#### Get Maintenance Notifications
```bash
GET http://localhost:5000/api/notifications/user/{user_id}/category/maintenance
```

#### Delete Single Notification
```bash
DELETE http://localhost:5000/api/notifications/{notification_id}
```

#### Delete All Notifications
```bash
DELETE http://localhost:5000/api/notifications/user/{user_id}/all
```

---

## 📝 REST Client Test File (VS Code Extension)

Create a file named `test.http` in your backend directory:

```http
@baseUrl = http://localhost:5000
@userId = YOUR_USER_ID_HERE
@notificationId = YOUR_NOTIFICATION_ID_HERE

### Register User
POST {{baseUrl}}/api/users/register
Content-Type: application/json

{
    "email": "testuser@example.com",
    "password": "password123",
    "name": "Test User",
    "phone": "1234567890",
    "role": "student"
}

### Get Profile with Stats
GET {{baseUrl}}/api/users/{{userId}}/profile

### Get Activity Summary
GET {{baseUrl}}/api/users/{{userId}}/activity

### Get Search History
GET {{baseUrl}}/api/users/{{userId}}/search-history?limit=10

### Update Preferences
PUT {{baseUrl}}/api/users/{{userId}}/preferences
Content-Type: application/json

{
    "theme": "dark",
    "language": "en",
    "notifications": true
}

### Create Notification
POST {{baseUrl}}/api/notifications
Content-Type: application/json

{
    "userId": "{{userId}}",
    "type": "building_announcement",
    "title": "Test Notification",
    "message": "This is a test notification",
    "category": "announcement",
    "priority": "medium"
}

### Get All Notifications
GET {{baseUrl}}/api/notifications/user/{{userId}}

### Get Unread Notifications
GET {{baseUrl}}/api/notifications/user/{{userId}}?unreadOnly=true

### Mark Notification as Read
PUT {{baseUrl}}/api/notifications/{{notificationId}}/read

### Mark All as Read
PUT {{baseUrl}}/api/notifications/user/{{userId}}/read-all

### Get High Priority Notifications
GET {{baseUrl}}/api/notifications/user/{{userId}}/priority/high

### Bulk Create Notifications
POST {{baseUrl}}/api/notifications/bulk/create
Content-Type: application/json

{
    "userIds": ["{{userId}}"],
    "type": "system_notice",
    "title": "Bulk Test",
    "message": "Testing bulk notification creation",
    "category": "general",
    "priority": "low"
}

### Delete Notification
DELETE {{baseUrl}}/api/notifications/{{notificationId}}

### Delete All Notifications
DELETE {{baseUrl}}/api/notifications/user/{{userId}}/all

### Clear Search History
DELETE {{baseUrl}}/api/users/{{userId}}/search-history
```

**Usage:**
1. Install "REST Client" extension in VS Code
2. Copy above content to `test.http`
3. Replace `YOUR_USER_ID_HERE` with actual user ID
4. Click "Send Request" on each endpoint

---

## 🔍 Expected Test Results

### Profile Tests
- ✅ Get profile returns user data with all fields
- ✅ Profile includes stats with calculated values
- ✅ Activity summary shows trends
- ✅ Search history is paginated
- ✅ Preferences update correctly

### Notification Tests
- ✅ Single notification creates successfully
- ✅ Bulk create adds multiple notifications
- ✅ Notifications list includes unread count
- ✅ Mark as read updates read flag and timestamp
- ✅ Filter by priority returns correct results
- ✅ Filter by category returns correct results
- ✅ Delete removes notification
- ✅ Bulk delete removes all

---

## 🐛 Troubleshooting

### Issue: 404 User Not Found
**Solution:** Make sure user_id is valid and exists in database

### Issue: 400 Missing Required Fields
**Solution:** Check request body contains all required fields:
- userId, type, title, message (notifications)
- userId (for profile)

### Issue: MongoDB Connection Error
**Solution:** 
1. Check MongoDB is running
2. Verify MONGODB_URI in .env
3. Check connection string format

### Issue: Notifications Not Appearing
**Solution:**
1. Verify userId exists
2. Check notification creation response for errors
3. Verify database has Notification collection

### Issue: Unread Count Wrong
**Solution:**
1. Create new notifications
2. Check read flag in database
3. Verify mark as read endpoint works

---

## 📊 Sample Data for Testing

### Sample User
```json
{
    "email": "demo@campus.edu",
    "password": "SecurePass123",
    "name": "Demo Student",
    "phone": "555-1234",
    "role": "student"
}
```

### Sample Notification
```json
{
    "type": "building_announcement",
    "title": "Dining Hall Hours",
    "message": "Dining hall will be closed for maintenance on Saturday",
    "category": "announcement",
    "priority": "medium",
    "metadata": {
        "buildingName": "Student Center",
        "buildingCategory": "dining"
    }
}
```

---

## ✅ Full Test Scenario

1. **Register new user**
   - Save user_id

2. **Update preferences**
   - Set theme to dark
   - Set notifications to true

3. **Get profile with stats**
   - Verify basic info
   - Verify preferences saved

4. **Create notification**
   - Create with type: building_announcement
   - Save notification_id

5. **Get notifications**
   - Should include unread count
   - Should show created notification

6. **Mark as read**
   - Mark specific notification
   - Verify read = true and readAt set

7. **Mark all as read**
   - Create 3 more notifications
   - Mark all as read
   - Get unread (should be 0)

8. **Filter by priority**
   - Create high priority notification
   - Filter by high priority
   - Should return only high priority

9. **Delete**
   - Delete one notification
   - Verify it's gone

10. **Bulk operations**
    - Create bulk notifications
    - Mark all as read
    - Clear all
    - Should be empty

---

## 📈 Performance Testing

### Test High Volume
```bash
# Create 100 notifications
for i in {1..100}; do
  curl -X POST http://localhost:5000/api/notifications \
    -H "Content-Type: application/json" \
    -d '{
      "userId": "user_id",
      "type": "system_notice",
      "title": "Notification '$i'",
      "message": "This is notification '$i'",
      "category": "general",
      "priority": "low"
    }'
done
```

### Test Pagination
```bash
GET http://localhost:5000/api/notifications/user/user_id?limit=10&skip=0
GET http://localhost:5000/api/notifications/user/user_id?limit=10&skip=10
GET http://localhost:5000/api/notifications/user/user_id?limit=10&skip=20
```

---

## 🎯 Success Criteria

✅ All 15+ endpoints working
✅ Profile stats calculated correctly
✅ Notifications CRUD working
✅ Pagination working
✅ Filtering by category/priority working
✅ Mark as read working
✅ Bulk operations working
✅ Error handling returning correct status codes
✅ Database auto-delete working (wait 30 days or modify expiresAt)

---

## 📞 Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| User not found | Verify user_id exists in Users collection |
| Missing fields error | Add all required fields to request |
| Notification empty | Create notifications first |
| Unread count wrong | Check read flag in database |
| MongoDB error | Restart MongoDB or check connection |
| 500 error | Check backend console for errors |

---

Last Updated: January 2024
Version: 1.0