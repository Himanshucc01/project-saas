# ProjectHub - Quick Reference Card

Print this page or keep it open while setting up!

## 🚀 Setup Commands

```bash
# Extract and enter directory
cd projectmanagementtool34

# Backend setup (Terminal 1)
cd backend
npm install
npm run dev
# Runs on: http://localhost:5000

# Frontend setup (Terminal 2)
cd frontend
npm install
npm run dev
# Runs on: http://localhost:5173
```

## 🔐 Login Credentials

```
Email:    demo@example.com
Password: password123
```

## 📋 Files You Need to Know

| File | Purpose |
|------|---------|
| `START_HERE.md` | **Read first** - Navigation guide |
| `QUICK_START.md` | 5-minute setup |
| `GETTING_STARTED.md` | 15-minute detailed setup |
| `DEMO.md` | See all features |
| `README.md` | Full documentation |
| `backend/.env.example` | Backend config template |
| `frontend/.env` | Frontend config |

## ⚙️ Environment Variables

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/projecthub
JWT_SECRET=your_secret_key
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000
```

## 🗄️ MongoDB Connection

**Local**: `mongodb://localhost:27017/projecthub`

**Atlas Cloud**:
```
mongodb+srv://username:password@cluster.mongodb.net/projecthub
```

## 🎯 Main Features

| Feature | Location |
|---------|----------|
| Login/Register | `/` (home) |
| Dashboard | `/dashboard` |
| Project Details | `/project/:id` |
| Task Board | `/project/:id/tasks` |

## 📱 Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `F12` | Open browser DevTools |
| `Ctrl+K` (or `Cmd+K`) | Open search |
| `Ctrl+Enter` (or `Cmd+Enter`) | Submit form |
| `Esc` | Close modal |

## 🔗 URLs

| Service | URL | Status |
|---------|-----|--------|
| Frontend | http://localhost:5173 | Check in browser |
| Backend | http://localhost:5000 | Check in terminal |
| MongoDB | localhost:27017 | Check connection |

## 🆘 Troubleshooting Checklist

- [ ] Node.js installed? `node -v`
- [ ] npm installed? `npm -v`
- [ ] MongoDB running? Check service
- [ ] Backend running? Terminal shows "port 5000"
- [ ] Frontend running? Terminal shows "Local: http://localhost:5173"
- [ ] Can access http://localhost:5173? Yes → ✅
- [ ] Can login? Yes → ✅
- [ ] Can create project? Yes → ✅

## 📊 API Endpoints

### Authentication
```
POST   /api/auth/register      - Create account
POST   /api/auth/login         - Login user
GET    /api/auth/me            - Current user
```

### Projects
```
POST   /api/projects           - Create project
GET    /api/projects           - All projects
GET    /api/projects/:id       - Project details
PUT    /api/projects/:id       - Edit project
DELETE /api/projects/:id       - Delete project
```

### Tasks
```
POST   /api/tasks              - Create task
GET    /api/tasks/project/:id  - Project tasks
GET    /api/tasks/:id          - Task details
PUT    /api/tasks/:id          - Edit task
DELETE /api/tasks/:id          - Delete task
```

## 🎨 Color Reference

| Use | Color | HEX |
|-----|-------|-----|
| Primary | Blue | #3B82F6 |
| Secondary | Purple | #8B5CF6 |
| Success | Green | #10B981 |
| Warning | Amber | #F59E0B |
| Error | Red | #EF4444 |
| Background | Dark | #0F172A |
| Text | Light | #F1F5F9 |

## 📁 Project Structure Quick View

```
projectmanagementtool34/
├── backend/
│   ├── server.js              (main server)
│   ├── config/db.js           (database connection)
│   ├── models/                (MongoDB schemas)
│   ├── controllers/           (business logic)
│   ├── routes/                (API endpoints)
│   └── .env                   (create this)
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx            (main component)
│   │   ├── pages/             (page components)
│   │   ├── components/        (UI components)
│   │   └── services/api.js    (API calls)
│   ├── index.html             (HTML template)
│   └── .env                   (create this)
│
└── Documentation files (*.md)
```

## 🎬 5-Minute Setup

```bash
# 1. Navigate to project
cd projectmanagementtool34

# 2. Setup backend
cd backend && npm install

# 3. Create backend/.env with MongoDB connection

# 4. Setup frontend
cd ../frontend && npm install

# 5. Terminal 1: Start backend
cd backend && npm run dev

# 6. Terminal 2: Start frontend
cd frontend && npm run dev

# 7. Open http://localhost:5173 in browser

# Done! Login with:
# demo@example.com / password123
```

## ✨ Features to Try

1. [ ] Login successfully
2. [ ] Create a project
3. [ ] View project details
4. [ ] Create tasks
5. [ ] Drag tasks on Kanban board
6. [ ] Edit a task
7. [ ] Add comment to task
8. [ ] Search projects
9. [ ] Filter projects by status
10. [ ] Delete a project

## 📞 Quick Help

| Problem | Solution |
|---------|----------|
| Can't connect to MongoDB | Update MONGODB_URI in backend/.env |
| Port 5000 in use | Kill process: `lsof -ti:5000 \| xargs kill -9` |
| Port 5173 in use | Kill process: `lsof -ti:5173 \| xargs kill -9` |
| npm install fails | Run: `npm cache clean --force` |
| Blank page | Check browser console (F12) |
| Can't login | Try registering new account |
| Backend connection error | Ensure backend is running on port 5000 |

## 📚 Read Next

1. If you need **step-by-step setup**: Read `GETTING_STARTED.md`
2. If you need **feature demo**: Read `DEMO.md`
3. If you need **all details**: Read `README.md`
4. If you need **quick setup**: Read `QUICK_START.md`

## ✅ Success Indicators

You'll know it's working when:

- ✅ Backend shows "Server running on port 5000"
- ✅ Frontend shows "Local: http://localhost:5173"
- ✅ Browser opens login page at http://localhost:5173
- ✅ You can login with demo credentials
- ✅ Dashboard loads with projects
- ✅ You can create a new project
- ✅ You can create a new task
- ✅ You can drag tasks on Kanban board

## 🎉 You're Ready!

Everything you need is in this project. Pick a guide and start building!

---

**Print this page** or keep it open as a reference while setting up ProjectHub! 🚀
