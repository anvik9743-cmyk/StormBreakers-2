# 🎯 Get Started - Profile & Notifications Backend

## Welcome! 👋

Your Campus Navigator backend now has a complete **Profile Management** and **Notification System**!

This guide will get you up and running in minutes.

---

## ⚡ 5-Minute Quick Start

### 1️⃣ Start Your Backend
```bash
cd backend
npm run dev
```

You should see:
```
✓ Connected to MongoDB
🚀 Campus Navigator API Server running on http://localhost:5000
```

### 2️⃣ Test It's Working
```bash
curl http://localhost:5000/api/health
```

### 3️⃣ Create a Test User
```bash
curl -X POST http://localhost:5000/api/users/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@campus.edu",
    "password": "test12345",
    "name": "Test User",
    "role": "student"
  }'
```

**Copy the `_id` from the response** - you'll need it!

### 4️⃣ Get User Profile
```bash
curl http://localhost:5000/api/users/{YOUR_USER_ID}/profile
```

### 5️⃣ Create a Notification
```bash
curl -X POST http://localhost:5000/api/notifications \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "{YOUR_USER_ID}",
    "type": "building_announcement",
    "title": "Welcome!",
    "message": "You are all set up!",
    "category": "announcement",
    "priority": "medium"
  }'
```

✅ **Done!** You've used the system!

---

## 📚 What's Available Now

### User Profile System ✨
Your users can now have:
- **Statistics**: Total searches, visits, unique locations
- **Activity**: Weekly trends, top searches
- **History**: Search history with pagination
- **Preferences**: Theme, language, notification settings
- **Favorites**: Favorite buildings

### Notification System ✨
You can now:
- **Send** notifications to users
- **Broadcast** to multiple users at once
- **Track** read/unread status
- **Filter** by category or priority
- **Auto-expire** after 30 days
- **Manage** preferences

---

## 🔌 How to Use

### Get Profile Stats
```
GET /api/users/USER_ID/profile
```

**Returns:**
- User information
- Statistics (searches, visits, unique locations)
- Recent activity (last 7 days)
- Account age
- Preferences

### Send Notification
```
POST /api/notifications
```

**With body:**
```json
{
  "userId": "USER_ID",
  "type": "building_announcement",
  "title": "Title",
  "message": "Your message",
  "category": "announcement",
  "priority": "medium"
}
```

### Get Notifications
```
GET /api/notifications/user/USER_ID
```

**Returns:**
- List of notifications
- Unread count
- Read status
- Priority/category

### Mark as Read
```
PUT /api/notifications/NOTIFICATION_ID/read
```

---

## 📖 Documentation

We've created complete documentation for you:

| File | Use This For |
|------|---|
| **QUICK_START_PROFILE_NOTIFICATIONS.md** | Quick examples & commands |
| **PROFILE_NOTIFICATION_API.md** | Full API reference |
| **TEST_PROFILE_NOTIFICATIONS.md** | Testing guide |
| **SETUP_PROFILE_NOTIFICATIONS.md** | Detailed setup |
| **IMPLEMENTATION_SUMMARY.md** | What changed & overview |

---

## 💡 Real-World Examples

### Example 1: Send Announcement to All Students
```bash
curl -X POST http://localhost:5000/api/notifications/bulk/create \
  -H "Content-Type: application/json" \
  -d '{
    "userIds": ["student1", "student2", "student3"],
    "type": "building_announcement",
    "title": "Library Extended Hours",
    "message": "Library is now open until 11 PM on weekends!",
    "category": "announcement",
    "priority": "medium"
  }'
```

### Example 2: Get Unread Notifications
```bash
curl "http://localhost:5000/api/notifications/user/USER_ID?unreadOnly=true"
```

### Example 3: Get User Activity
```bash
curl http://localhost:5000/api/users/USER_ID/activity
```

### Example 4: Mark All as Read
```bash
curl -X PUT http://localhost:5000/api/notifications/user/USER_ID/read-all
```

### Example 5: Send High-Priority Alert
```bash
curl -X POST http://localhost:5000/api/notifications \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "USER_ID",
    "type": "system_notice",
    "title": "Emergency Alert",
    "message": "Campus closure due to weather",
    "category": "emergency",
    "priority": "urgent"
  }'
```

---

## 🎯 Available Endpoints

### Profile (User Stats)
```
GET    /api/users/:id/profile              Profile with stats
GET    /api/users/:id/activity             Activity analytics  
GET    /api/users/:id/search-history       Search history
DELETE /api/users/:id/search-history       Clear history
PUT    /api/users/:id/preferences          Update preferences
```

### Notifications
```
GET    /api/notifications/user/:id         List notifications
POST   /api/notifications                  Create notification
POST   /api/notifications/bulk/create      Send to multiple
PUT    /api/notifications/:id/read         Mark as read
PUT    /api/notifications/user/:id/read-all Mark all read
GET    /api/notifications/user/:id/category/:cat Filter by type
GET    /api/notifications/user/:id/priority/:pri Filter by priority
DELETE /api/notifications/:id              Delete notification
DELETE /api/notifications/user/:id/all     Delete all
```

---

## 🔥 Key Features

### Profile Features
- 📊 User statistics dashboard
- 📈 Activity trends & analytics
- 🔍 Search history tracking
- ⭐ Favorite buildings
- ⚙️ User preferences
- 📅 Account age tracking

### Notification Features
- 📬 Create & send notifications
- 📢 Bulk broadcast to users
- ✅ Mark as read tracking
- 🔔 Unread count badge
- 🎯 Filter by priority/category
- ⏰ Auto-delete after 30 days
- 🏷️ 6 categories
- 🎨 4 priority levels
- 📝 4 notification types

---

## 🧪 Testing Your Setup

### Check Backend is Running
```bash
curl http://localhost:5000/api/health
```

### See All Available Endpoints
```bash
curl http://localhost:5000
```

### Check Notifications Route
```bash
curl http://localhost:5000/api/notifications/user/test_id
```

---

## 🛠️ Troubleshooting

### Problem: Backend won't start
**Solution:**
1. Check MongoDB is running
2. Run: `npm install`
3. Check `.env` file for MONGODB_URI

### Problem: User not found error
**Solution:**
1. Make sure user_id is valid
2. Copy exact ID from registration response
3. Check user exists in MongoDB

### Problem: 404 on notifications endpoint
**Solution:**
1. Restart backend: `npm run dev`
2. Check notifications.js is in routes folder
3. Verify server.js has notification import

### Problem: Notifications not saving
**Solution:**
1. Check MongoDB is connected
2. Verify userId is valid
3. Check error message in response

---

## 📱 Next: Frontend Integration

Your frontend can now use:

### Profile Page
```javascript
// Get profile with stats
fetch('/api/users/user_id/profile')
  .then(r => r.json())
  .then(data => {
    const { stats, preferences } = data.data;
    // Display stats on page
  });
```

### Notification Center
```javascript
// Get notifications
fetch('/api/notifications/user/user_id')
  .then(r => r.json())
  .then(data => {
    const { unreadCount, data: notifications } = data;
    // Show unread badge
    // Display notification list
  });
```

### Mark as Read
```javascript
// Mark notification as read
fetch('/api/notifications/notification_id/read', {
  method: 'PUT'
})
  .then(r => r.json())
  .then(data => console.log('Marked as read'));
```

---

## 🎓 Learning Resources

1. **Start Here:** `QUICK_START_PROFILE_NOTIFICATIONS.md`
2. **Need Details?** `PROFILE_NOTIFICATION_API.md`
3. **Testing?** `TEST_PROFILE_NOTIFICATIONS.md`
4. **Setup Help?** `SETUP_PROFILE_NOTIFICATIONS.md`
5. **What Changed?** `IMPLEMENTATION_SUMMARY.md`

---

## ✅ Success Checklist

- [ ] Backend running on port 5000
- [ ] MongoDB connected
- [ ] Can register a user
- [ ] Can get profile with stats
- [ ] Can create a notification
- [ ] Can get notifications list
- [ ] Can mark as read
- [ ] Can get unread count

---

## 🚀 You're Ready!

Your backend now has:
- ✅ 27+ working API endpoints
- ✅ Complete Profile Management
- ✅ Full Notification System
- ✅ Comprehensive Documentation
- ✅ Testing Guides

---

## 📞 Quick Reference

| What | Where |
|------|-------|
| Start Backend | `npm run dev` |
| Check Health | `curl http://localhost:5000/api/health` |
| Register User | `POST /api/users/register` |
| Get Profile | `GET /api/users/:id/profile` |
| Create Notification | `POST /api/notifications` |
| Get Notifications | `GET /api/notifications/user/:id` |
| Mark as Read | `PUT /api/notifications/:id/read` |

---

## 🎉 Welcome Aboard!

You now have enterprise-grade Profile and Notification features!

**Next Step:** Read `QUICK_START_PROFILE_NOTIFICATIONS.md` for more examples.

---

**Need Help?** Check the documentation files in your backend folder!

Happy coding! 🚀