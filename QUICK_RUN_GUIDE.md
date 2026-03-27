# Quick Run Guide - 5 Minutes to Running

## TL;DR - Super Quick Version

### Prerequisites
- Node.js installed? Yes/No
- MongoDB running? Yes/No

### Three Commands

**Terminal 1:**
```bash
cd backend && npm install && npm run dev
```

**Terminal 2:**
```bash
cd frontend && npm install && npm run dev
```

**Browser:**
Open `http://localhost:5173`

Login with: `demo@example.com` / `password123`

Done! 🎉

---

## Slightly Longer Version (10 minutes)

### 1. Ensure Prerequisites

```bash
# Check Node.js
node --version  # Should be v14+

# Check MongoDB is running
mongod          # Start in separate terminal if not running
```

### 2. Backend Setup (2 minutes)

```bash
# Navigate to backend
cd project-management-tool/backend

# Install packages (first time only)
npm install

# Start server
npm run dev
```

**Expected output:**
```
Server running on port 5000
MongoDB Connected Successfully
```

### 3. Frontend Setup (2 minutes)

Open a NEW terminal:

```bash
# Navigate to frontend
cd project-management-tool/frontend

# Install packages (first time only)
npm install

# Start development server
npm run dev
```

**Expected output:**
```
VITE v4.x.x  ready in xxx ms
➜  Local:   http://localhost:5173/
```

### 4. Access Application (1 minute)

1. Open browser: `http://localhost:5173`
2. Click "Sign in"
3. Use: `demo@example.com` / `password123`
4. You're in! Explore the dashboard

---

## File Structure (For Reference)

```
project-management-tool/
├── backend/
│   ├── server.js          ← Main server file
│   ├── config/db.js       ← MongoDB connection
│   ├── .env               ← Configuration
│   └── package.json       ← Dependencies
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx        ← Main app
│   │   └── pages/         ← Page components
│   ├── vite.config.js     ← Vite config
│   └── package.json       ← Dependencies
│
└── [Documentation files]
```

---

## Port Overview

| Service | Port | URL |
|---------|------|-----|
| Backend API | 5000 | http://localhost:5000 |
| Frontend | 5173 | http://localhost:5173 |
| MongoDB | 27017 | localhost:27017 |

---

## Key Folders

### Backend
- **config/** - Database configuration
- **models/** - Database schemas (User, Project, Task, etc)
- **controllers/** - Business logic for each route
- **routes/** - API endpoints
- **middleware/** - Authentication & error handling

### Frontend
- **pages/** - Full page components (Login, Dashboard, etc)
- **components/** - Reusable UI components
- **services/** - API communication
- **redux/** - State management

---

## What's Connected

### Backend → MongoDB
- Configured in `config/db.js`
- Models defined in `models/` folder
- Connection string in `.env` file

### Frontend → Backend
- API base URL: `http://localhost:5000`
- Configured in `services/api.js`
- JWT tokens stored in localStorage

### Socket.io (Real-time)
- Backend: Configured in `server.js`
- Frontend: Can connect to socket events
- Enabled for notifications & live updates

---

## After Running - What to Do

### Explore Features
1. **Register** - Create a new account
2. **Login** - Use credentials or demo account
3. **Dashboard** - See all projects
4. **Create Project** - Click "New Project" button
5. **View Tasks** - Click on a project to see tasks
6. **Create Task** - Add tasks to projects
7. **Teams** - Create teams from sidebar
8. **Invite** - Invite members to teams

### Check Connections

**Backend Terminal** - Should show:
```
Server running on port 5000
MongoDB Connected Successfully
GET /api/projects
GET /api/tasks
POST /api/auth/login
[API calls as you use the app]
```

**Browser Console (F12)** - Should have:
- No red errors
- Application data loading
- Token in localStorage

---

## Troubleshooting Quick Fixes

| Problem | Fix |
|---------|-----|
| MongoDB error | Run `mongod` in new terminal |
| Port 5000 taken | Kill process or change PORT in .env |
| Module not found | Run `npm install` again |
| Cannot reach frontend | Check port 5173 in browser |
| Cannot reach backend | Check port 5000 and verify `npm run dev` |
| Login not working | Check .env has JWT_SECRET |
| Changes not updating | Restart the dev server |

---

## Development Workflow

### Making Changes

**Backend:**
- Edit files in `backend/`
- Server auto-reloads with nodemon
- Check terminal for errors

**Frontend:**
- Edit files in `frontend/src/`
- Page auto-reloads with Vite
- Check browser console for errors

No need to restart servers unless installing new packages!

---

## Database Verification

To check if data is being saved:

```bash
# Open MongoDB shell (in new terminal)
mongosh

# List databases
show dbs

# Use project database
use project-management

# List collections
show collections

# View users
db.users.find()

# View projects
db.projects.find()
```

---

## API Quick Test

**Login in browser console (F12):**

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
.then(d => {
  console.log('Login successful!');
  console.log('Token:', d.token);
})
```

If you get a token, backend is working!

---

## Hot Reload Features

### Backend
- Edit any file in `backend/`
- Changes auto-apply (nodemon)
- No restart needed

### Frontend
- Edit any file in `frontend/src/`
- Changes auto-reflect (Vite HMR)
- No refresh needed usually

---

## Next Steps

1. Read **INSTALLATION_STEPS.md** for detailed setup
2. Check **VERIFICATION_CHECKLIST.md** to verify connection
3. Review **API_DOCUMENTATION.md** for all endpoints
4. Explore **DOCUMENTATION_INDEX.md** for all guides

---

## Common Commands

```bash
# Terminal 1 - Backend
cd backend
npm install          # First time only
npm run dev          # Start server

# Terminal 2 - Frontend
cd frontend
npm install          # First time only
npm run dev          # Start dev server

# MongoDB (separate terminal if needed)
mongod               # Start MongoDB

# Browser
http://localhost:5173  # Access app
```

---

## Success Checklist

- [ ] Backend running on port 5000
- [ ] Frontend running on port 5173
- [ ] MongoDB connected
- [ ] Can see login page
- [ ] Can login with demo account
- [ ] Can see dashboard with projects
- [ ] No errors in browser console
- [ ] No errors in backend terminal

**If all checked → You're ready to go!** 🚀

---

## Still Having Issues?

1. **Run INSTALLATION_STEPS.md** - Complete setup guide
2. **Run VERIFICATION_CHECKLIST.md** - Connection verification
3. **Check troubleshooting section** in INSTALLATION_STEPS.md
4. **Look at browser console errors** (F12)
5. **Look at backend terminal errors**

Good luck! You've got this! 💪
