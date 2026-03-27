# ProjectHub - Quick Start (5 Minutes)

The fastest way to get ProjectHub running locally.

## 🚀 Quick Start

### For Mac/Linux:
```bash
# 1. Extract the project and enter directory
cd projectmanagementtool34

# 2. Run the setup script
chmod +x start.sh
./start.sh

# 3. Update backend/.env with your MongoDB connection

# 4. In first terminal - Start Backend
cd backend
npm run dev

# 5. In second terminal - Start Frontend
cd frontend
npm run dev

# 6. Open http://localhost:5173 in browser
```

### For Windows:
```bash
# 1. Extract the project and enter directory
cd projectmanagementtool34

# 2. Run the setup script
start.bat

# 3. Update backend\.env with your MongoDB connection

# 4. In first terminal - Start Backend
cd backend
npm run dev

# 5. In second terminal - Start Frontend
cd frontend
npm run dev

# 6. Open http://localhost:5173 in browser
```

## 📝 MongoDB Setup

### Option 1: Local MongoDB (Simple)
```bash
# Already running if you installed MongoDB locally
# Connection string: mongodb://localhost:27017/projecthub
```

### Option 2: MongoDB Atlas (Cloud - Recommended)
1. Sign up at https://www.mongodb.com/cloud/atlas
2. Create free cluster
3. Get connection string like: `mongodb+srv://user:pass@cluster.mongodb.net/projecthub`
4. Add to backend/.env as MONGODB_URI

## 🔐 Login Credentials

```
Email: demo@example.com
Password: password123
```

Or create your own account via registration.

## 📋 What Gets Installed

### Backend
- Express.js - Web framework
- MongoDB - Database
- JWT - Authentication
- Socket.io - Real-time updates

### Frontend
- React 18 - UI framework
- Tailwind CSS - Styling
- Redux - State management
- Axios - API calls

## ✅ Verify It's Working

1. **Backend running?**: `http://localhost:5000` shows no error
2. **Frontend running?**: `http://localhost:5173` loads login page
3. **Database connected?**: Login succeeds without errors
4. **Create project?**: Click "New Project" and it saves

## 📂 Project Structure

```
projectmanagementtool34/
├── backend/       # Node.js server
├── frontend/      # React app
├── README.md      # Full documentation
├── DEMO.md        # Feature walkthrough
├── GETTING_STARTED.md  # Detailed setup
└── start.sh/bat   # Auto setup
```

## 🎯 Main Features

- ✅ User authentication (register/login)
- ✅ Project management (create/edit/delete)
- ✅ Task board (Kanban with drag & drop)
- ✅ Task management (create/update/delete)
- ✅ Comments on tasks
- ✅ Real-time updates
- ✅ Responsive design
- ✅ Dark theme

## 🆘 Common Issues

| Issue | Solution |
|-------|----------|
| MongoDB connection error | Check MONGODB_URI in backend/.env |
| CORS error | Verify CORS_ORIGIN in backend/.env matches frontend URL |
| Port in use | Kill process: `lsof -ti:5000 \| xargs kill -9` |
| npm install fails | `npm cache clean --force` then try again |
| Blank page | Check browser console (F12) for errors |

## 📚 Detailed Guides

- **Full setup**: See `GETTING_STARTED.md`
- **Feature demo**: See `DEMO.md`
- **All docs**: See `README.md`

## 🎉 You're Ready!

```bash
# Terminal 1 - Backend
cd backend && npm run dev

# Terminal 2 - Frontend
cd frontend && npm run dev

# Browser
Open http://localhost:5173
```

That's it! Enjoy ProjectHub! 🚀
