# ⚡ Quick Start Guide - Profile & Notifications

## 🚀 Get Running in 5 Minutes

### Step 1: Start Backend
```bash
cd backend
npm run dev
```

Expected output:
```
✓ Connected to MongoDB
🚀 Campus Navigator API Server running on http://localhost:5000
```

### Step 2: Test Health Check
```bash
curl http://localhost:5000/api/health
```

### Step 3: Create User Account
```bash
curl -X POST http://localhost:5000/api/users/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "demo@campus.edu",
    "password": "demo123456",
    "name": "Demo User",
    "role": "student"
  }'
```

Save the `_id` from response (you'll need it)

### Step 4: Get Profile with Stats
```bash
curl http://localhost:5000/api/users/{saved_user_id}/profile
```

### Step 5: Create Notification
```bash
curl -X POST http://localhost:5000/api/notifications \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "{saved_user_id}",
    "type": "building_announcement",
    "title": "Welcome!",
    "message": "Welcome to Campus Navigator",
    "category": "announcement",
    "priority": "medium"
  }'
```

### Step 6: Get Notifications
```bash
curl http://localhost:5000/api/notifications/user/{saved_user_id}
```

✅ **Done!** You're now using the Profile & Notification system!

---

## 📊 Files Created

| File | Purpose |
|------|---------|
| `models/Notification.js` | Database schema |
| `routes/notifications.js` | API endpoints |
| `PROFILE_NOTIFICATION_API.md` | Full documentation |
| `TEST_PROFILE_NOTIFICATIONS.md` | Testing guide |
| `SETUP_PROFILE_NOTIFICATIONS.md` | Setup details |

---

## 🎯 Key Endpoints

### Profile (User Stats)
```
GET  /api/users/:id/profile        - Get profile with stats
GET  /api/users/:id/activity       - Get activity analytics
GET  /api/users/:id/search-history - Get search history
PUT  /api/users/:id/preferences    - Update preferences
```

### Notifications
```
POST   /api/notifications                  - Create notification
GET    /api/notifications/user/:id         - List notifications
PUT    /api/notifications/:id/read         - Mark as read
DELETE /api/notifications/:id              - Delete notification
POST   /api/notifications/bulk/create      - Send to many users
```

---

## 💡 Common Tasks

### Send Announcement to Multiple Users
```bash
curl -X POST http://localhost:5000/api/notifications/bulk/create \
  -H "Content-Type: application/json" \
  -d '{
    "userIds": ["user_id_1", "user_id_2", "user_id_3"],
    "type": "building_announcement",
    "title": "Maintenance Notice",
    "message": "Campus maintenance this weekend",
    "category": "maintenance",
    "priority": "high"
  }'
```

### Get Unread Notifications
```bash
curl "http://localhost:5000/api/notifications/user/{user_id}?unreadOnly=true"
```

### Mark All as Read
```bash
curl -X PUT http://localhost:5000/api/notifications/user/{user_id}/read-all
```

### Get High Priority Notifications
```bash
curl http://localhost:5000/api/notifications/user/{user_id}/priority/high
```

---

## 🔍 What You Get

### Profile Features
✅ User statistics (searches, visits, unique locations)  
✅ Activity tracking (last 7 days, weekly breakdown)  
✅ Search history with pagination  
✅ Favorite buildings management  
✅ User preferences (theme, language)  
✅ Account age tracking  

### Notification Features
✅ Create notifications  
✅ Send to individual or bulk users  
✅ Mark as read  
✅ Filter by priority/category  
✅ Auto-delete after 30 days  
✅ Unread count tracking  
✅ 4 notification types  
✅ 6 categories  
✅ 4 priority levels  

---

## 📝 Notes

- ✅ MongoDB auto-creates collections on first use
- ✅ Notifications auto-expire after 30 days
- ✅ All endpoints validate input
- ✅ Proper error handling with status codes
- ✅ Ready for frontend integration

---

## 🐛 Troubleshooting

**Error: User not found?**
- Make sure user_id exists
- Copy exact _id from registration response

**Error: Cannot find module?**
- Make sure you're in `backend` directory
- Run `npm install` if needed
- Restart with `npm run dev`

**Error: MongoDB connection?**
- Check MongoDB is running
- Check MONGODB_URI in .env

---

## 📚 Need More Info?

- `PROFILE_NOTIFICATION_API.md` - Complete API reference
- `TEST_PROFILE_NOTIFICATIONS.md` - Testing guide with examples
- `SETUP_PROFILE_NOTIFICATIONS.md` - Detailed setup

---

## ✅ Success!

Your backend now has professional-grade Profile and Notification capabilities!

**Next:** Integrate with your frontend 🎉

---

**Version:** 1.0 | **Status:** ✅ Production Ready