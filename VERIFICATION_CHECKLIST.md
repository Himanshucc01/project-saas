# Verification Checklist - Backend & Frontend Connection

## Database Connection Verification

### MongoDB Setup
- [ ] MongoDB installed on your system
- [ ] MongoDB service is running
- [ ] Default connection URI: `mongodb://localhost:27017/project-management`
- [ ] .env file has correct MONGO_URI

### Connection Test
```bash
# In backend directory
npm run dev
```

**Expected Output:**
```
Server running on port 5000
MongoDB Connected Successfully
```

---

## Backend Server Verification

### Files Check
- [ ] `backend/server.js` exists and contains all route imports
- [ ] `backend/config/db.js` exists with MongoDB connection
- [ ] `backend/.env` file exists with all required variables
- [ ] All model files exist:
  - [ ] User.js
  - [ ] Project.js
  - [ ] Task.js
  - [ ] Team.js
  - [ ] TeamInvite.js
  - [ ] Notification.js
  - [ ] Comment.js

### Routes Check
Backend server should have these routes registered:
- [ ] `/api/auth` - Authentication routes
- [ ] `/api/projects` - Project management
- [ ] `/api/tasks` - Task management
- [ ] `/api/teams` - Team management
- [ ] `/api/invites` - Invitation management
- [ ] `/api/notifications` - Notifications

### Server Test
```bash
# Terminal 1: Start Backend
cd backend
npm install
npm run dev
```

**Should show:**
- Server running message
- MongoDB Connected message
- Port 5000 listening

---

## Frontend Setup Verification

### Files Check
- [ ] `frontend/src/App.jsx` exists with all routes
- [ ] `frontend/src/services/api.js` exists for API calls
- [ ] `frontend/src/services/authService.js` exists
- [ ] All page components exist:
  - [ ] Login.jsx
  - [ ] Register.jsx
  - [ ] Dashboard.jsx
  - [ ] Project.jsx
  - [ ] TaskBoard.jsx
  - [ ] Teams.jsx
  - [ ] TeamDetail.jsx

### Components Check
- [ ] All components folder files exist
- [ ] Button, Input, Modal, Toast components present
- [ ] Navbar and Sidebar components present
- [ ] NotificationCenter component present

### Frontend Start
```bash
# Terminal 2: Start Frontend
cd frontend
npm install
npm run dev
```

**Should show:**
- Vite dev server running
- Port 5173 listening
- Hot reload enabled

---

## Frontend & Backend Connection Test

### Step 1: Browser Access
- [ ] Open http://localhost:5173 in browser
- [ ] Login page should load
- [ ] No console errors (F12)

### Step 2: API Connection Test
Try these actions in the app:

1. **Register New User**
   - [ ] Fill registration form
   - [ ] Click "Create Account"
   - [ ] Should redirect to login
   - [ ] Check backend terminal - should see POST request to /api/auth/register

2. **Login**
   - [ ] Use demo@example.com / password123
   - [ ] Should redirect to dashboard
   - [ ] Check backend terminal - should see POST request to /api/auth/login
   - [ ] Check browser storage - should have token saved

3. **Create Project**
   - [ ] Click "New Project" button
   - [ ] Fill project details
   - [ ] Should appear in projects list
   - [ ] Check backend terminal - should see POST to /api/projects

4. **Create Task**
   - [ ] Click on a project
   - [ ] Click "New Task" button
   - [ ] Create a task
   - [ ] Check backend terminal - should see POST to /api/tasks

5. **Notifications**
   - [ ] Check notification bell icon in navbar
   - [ ] Should load notifications
   - [ ] Check backend terminal - should see GET to /api/notifications

---

## API Endpoint Testing

### Using Browser Console (F12)

Test user login:
```javascript
fetch('http://localhost:5000/api/auth/login', {
  method: 'POST',
  headers: {'Content-Type': 'application/json'},
  body: JSON.stringify({
    email: 'demo@example.com',
    password: 'password123'
  })
})
.then(r => r.json())
.then(d => console.log(d))
```

Test get projects (with token):
```javascript
const token = localStorage.getItem('token');
fetch('http://localhost:5000/api/projects', {
  headers: {'Authorization': `Bearer ${token}`}
})
.then(r => r.json())
.then(d => console.log(d))
```

---

## Network Tab Verification

1. Open Browser DevTools (F12)
2. Go to "Network" tab
3. Perform an action (login, create project)
4. Look for:
   - [ ] Request goes to `localhost:5000`
   - [ ] Response status is 200 (success) or 201 (created)
   - [ ] Response has data (not error)
   - [ ] Authorization header contains Bearer token

---

## Common Issues & Solutions

### Connection Refused Error
```
GET http://localhost:5000/api/... net::ERR_CONNECTION_REFUSED
```
**Solution:** Backend is not running. Run `npm run dev` in backend folder.

### CORS Error
```
Access to XMLHttpRequest has been blocked by CORS policy
```
**Solution:** 
- Check CORS is enabled in backend server.js
- Verify FRONTEND_URL in .env matches frontend URL

### 401 Unauthorized Error
```
{"message": "Not authorized"}
```
**Solution:**
- Token might be expired
- Try logging in again
- Check browser localStorage has token

### MongoDB Connection Error
```
MongoDB Connection Failed: connect ECONNREFUSED
```
**Solution:**
- MongoDB service is not running
- Start MongoDB with `mongod`
- Verify MONGO_URI in .env

---

## Performance Checklist

- [ ] Backend responds in <200ms
- [ ] Frontend loads in <3 seconds
- [ ] No console warnings (F12)
- [ ] No memory leaks visible
- [ ] Responsive on mobile (inspect element)

---

## Security Checklist

- [ ] Passwords are hashed in database
- [ ] JWT tokens are used for authentication
- [ ] API requires authorization headers
- [ ] CORS is configured for frontend only
- [ ] Environment variables are not exposed
- [ ] .env file is in .gitignore

---

## Final Verification

Run this complete flow:

1. **Stop all servers** (Ctrl+C in both terminals)
2. **Restart MongoDB** - `mongod`
3. **Terminal 1:** Backend
   ```bash
   cd backend
   npm run dev
   ```
4. **Terminal 2:** Frontend
   ```bash
   cd frontend
   npm run dev
   ```
5. **Browser:** http://localhost:5173
6. **Register** a new account
7. **Login** with new credentials
8. **Create** a project
9. **Create** a task in the project
10. **Create** a team
11. **Invite** a member to team
12. **Check** notifications

All actions should work without errors.

---

## Success Indicators

When everything is properly connected, you should see:

- ✅ Clean login without errors
- ✅ Dashboard loads with projects
- ✅ Projects can be created/edited/deleted
- ✅ Tasks can be created and moved between columns
- ✅ Notifications appear in real-time
- ✅ Teams can be created and members added
- ✅ No console errors in browser
- ✅ No errors in backend terminal
- ✅ Database entries visible in MongoDB

---

If everything passes this checklist, your project is properly connected and ready for development!
