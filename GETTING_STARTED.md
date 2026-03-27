# Getting Started with ProjectHub

Welcome to ProjectHub! This guide will help you set up and run the application locally.

## 🎯 What You'll Learn

By the end of this guide, you'll have:
- A fully functional project management application running locally
- All necessary dependencies installed
- Database configured and ready to use
- Both frontend and backend running simultaneously

## 📋 Prerequisites

Before starting, ensure you have:

1. **Node.js** (v14 or higher)
   - Download from: https://nodejs.org/
   - Verify: `node -v` and `npm -v`

2. **MongoDB** (choose one option)
   - **Local Installation**: https://www.mongodb.com/try/download/community
   - **Cloud (Recommended)**: https://www.mongodb.com/cloud/atlas (free tier available)

3. **Git** (optional, but recommended)
   - Download from: https://git-scm.com/

4. **Text Editor** (optional)
   - VS Code recommended: https://code.visualstudio.com/

## 🚀 Step-by-Step Setup

### Step 1: Navigate to Project Directory

```bash
cd projectmanagementtool34
```

### Step 2: Set Up Backend

#### 2.1 Navigate to Backend Folder
```bash
cd backend
```

#### 2.2 Install Dependencies
```bash
npm install
```

This will install all required packages including:
- Express.js
- MongoDB/Mongoose
- JWT authentication
- Socket.io
- And more...

#### 2.3 Create Environment File

**Option A: Copy from example**
```bash
# On Mac/Linux
cp .env.example .env

# On Windows
copy .env.example .env
```

**Option B: Create manually**
Create a new file named `.env` in the backend folder with:
```
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
MONGODB_URI=mongodb://localhost:27017/projecthub

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production

# CORS Configuration
CORS_ORIGIN=http://localhost:5173

# Optional: Cloudinary (for image uploads)
CLOUDINARY_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

#### 2.4 Configure MongoDB

**Choose One Option:**

**Option A: Local MongoDB**
1. Install MongoDB Community Edition locally
2. Start MongoDB service:
   - Mac: `brew services start mongodb-community`
   - Linux: `sudo systemctl start mongod`
   - Windows: MongoDB service should auto-start
3. Default connection: `mongodb://localhost:27017/projecthub`

**Option B: MongoDB Atlas (Cloud - Recommended)**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a cluster
4. Get connection string: `mongodb+srv://username:password@cluster.mongodb.net/projecthub`
5. Update MONGODB_URI in .env

#### 2.5 Start Backend Server

```bash
npm run dev
```

You should see:
```
Server running on port 5000
MongoDB connected successfully
```

✅ Backend is now running on `http://localhost:5000`

### Step 3: Set Up Frontend

#### 3.1 Open New Terminal (Keep Backend Running)

In a new terminal window:

```bash
# From project root
cd frontend
```

#### 3.2 Install Dependencies
```bash
npm install
```

This will install:
- React & React Router
- Tailwind CSS
- Redux
- Axios
- Socket.io-client
- And more...

#### 3.3 Create Environment File

**Option A: Copy from example** (if exists)
```bash
# On Mac/Linux
cp .env.example .env

# On Windows
copy .env.example .env
```

**Option B: Create manually**
Create a new file named `.env` in the frontend folder:
```
VITE_API_URL=http://localhost:5000
```

#### 3.4 Start Frontend Server

```bash
npm run dev
```

You should see:
```
  VITE v4.4.9  ready in 123 ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

✅ Frontend is now running on `http://localhost:5173`

## 🌐 Access the Application

1. Open your web browser
2. Navigate to: `http://localhost:5173`
3. You should see the ProjectHub login page

## 🔐 First Login

### Test with Demo Account
```
Email: demo@example.com
Password: password123
```

If this account doesn't exist, proceed to registration.

### Create New Account
1. Click "Sign up" on the login page
2. Fill in your details:
   - Full Name: Your name
   - Email: Your email
   - Password: Must be 8+ characters, including uppercase, lowercase, numbers, special chars
   - Confirm Password: Same as above
3. Accept terms and conditions
4. Click "Create Account"
5. You'll be logged in automatically

## 📁 Project Structure

Understanding the directory structure:

```
projectmanagementtool34/
├── backend/              # Node.js/Express backend
│   ├── config/          # Database and service configs
│   ├── models/          # MongoDB schemas
│   ├── controllers/     # Business logic
│   ├── routes/          # API endpoint definitions
│   ├── middleware/      # Auth, error handling
│   ├── .env             # Environment variables (create this)
│   ├── server.js        # Main server file
│   └── package.json     # Backend dependencies
│
├── frontend/            # React frontend
│   ├── src/
│   │   ├── components/  # Reusable React components
│   │   ├── pages/       # Page-level components
│   │   ├── redux/       # State management
│   │   ├── services/    # API calls
│   │   ├── App.jsx      # Main app component
│   │   └── main.jsx     # Entry point
│   ├── .env             # Environment variables (create this)
│   ├── package.json     # Frontend dependencies
│   └── index.html       # HTML template
│
├── README.md            # Main documentation
├── DEMO.md              # Feature demo guide
├── SETUP.md             # Detailed setup guide
├── GETTING_STARTED.md   # This file
└── start.sh/start.bat   # Quick start scripts
```

## ⚙️ Understanding Environment Variables

### Backend (.env)

| Variable | Purpose | Example |
|----------|---------|---------|
| `PORT` | Server port | `5000` |
| `NODE_ENV` | Environment mode | `development` |
| `MONGODB_URI` | Database connection | `mongodb://localhost:27017/projecthub` |
| `JWT_SECRET` | JWT signing key | `your_secret_key_here` |
| `CORS_ORIGIN` | Frontend URL | `http://localhost:5173` |

### Frontend (.env)

| Variable | Purpose | Example |
|----------|---------|---------|
| `VITE_API_URL` | Backend API URL | `http://localhost:5000` |

## 🧪 Testing Your Setup

### 1. Check Backend Health

Open a new terminal and run:
```bash
curl http://localhost:5000/api/auth/login
```

You should get a 400 error (expected, no credentials provided).

### 2. Check Frontend

In your browser:
1. Open `http://localhost:5173`
2. You should see the login page
3. Check browser console (F12 → Console tab)
4. No red errors should appear

### 3. Test Authentication

1. Create a new account or login
2. Check DevTools Network tab
3. You should see API calls to backend
4. Login should succeed and redirect to dashboard

### 4. Test Database

1. Login successfully
2. Create a project
3. Check MongoDB:
   ```bash
   # In MongoDB CLI
   use projecthub
   db.projects.find()
   ```
4. Your project should appear

## 🆘 Troubleshooting

### Common Issues

#### Issue: "Cannot connect to MongoDB"
**Solutions:**
- Verify MongoDB is running
  - Local: Check MongoDB service status
  - Atlas: Verify connection string in .env
  - Check IP whitelist in Atlas (should include your IP)
- Test connection: `mongodb://localhost:27017/` in MongoDB Compass

#### Issue: "Backend not responding from frontend"
**Solutions:**
- Check backend is running on port 5000
- Verify CORS_ORIGIN in backend .env matches frontend URL
- Check browser console for CORS errors
- Verify firewall isn't blocking port 5000

#### Issue: "Port 5000 or 5173 already in use"
**Solutions:**
```bash
# Find process on port 5000
lsof -ti:5000 | xargs kill -9

# Or for specific OS:
# Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux:
lsof -i :5000
kill -9 <PID>
```

#### Issue: "npm install fails"
**Solutions:**
- Clear npm cache: `npm cache clean --force`
- Delete node_modules and package-lock.json
- Run `npm install` again
- Try: `npm install --legacy-peer-deps`

#### Issue: "Page shows blank or 404"
**Solutions:**
- Check frontend is running: `http://localhost:5173`
- Check browser console for errors (F12)
- Verify VITE_API_URL in frontend .env
- Clear browser cache and refresh

### Getting Help

If you encounter issues:
1. Check the browser console (F12) for errors
2. Check terminal where backend is running for errors
3. Review the troubleshooting section in README.md
4. Check MongoDB connection with MongoDB Compass
5. Try restarting both servers

## 🎉 Success!

If you can:
- ✅ Login/register successfully
- ✅ Create a project
- ✅ Create a task
- ✅ See data in MongoDB
- ✅ Drag tasks on Kanban board
- ✅ See dashboard statistics

Then your setup is complete and working!

## 📚 Next Steps

1. **Explore the Demo**: Follow along with `DEMO.md`
2. **Learn the Features**: Review feature documentation
3. **Customize**: 
   - Change colors in `frontend/tailwind.config.js`
   - Add new fields to database models
   - Create additional pages
4. **Deploy**: 
   - Frontend to Vercel
   - Backend to Heroku/Railway
5. **Extend**: 
   - Add new features
   - Integrate with external APIs
   - Add team collaboration features

## 🚀 Quick Commands Reference

```bash
# Backend
cd backend
npm install              # Install dependencies
npm run dev             # Start development server
npm run build           # Build for production
npm test                # Run tests (if configured)

# Frontend
cd frontend
npm install              # Install dependencies
npm run dev             # Start development server
npm run build           # Build for production
npm preview             # Preview production build

# Database
mongod                  # Start MongoDB (local)
mongo                   # Open MongoDB shell
```

## 💡 Tips

1. **Keep terminals visible**: Run frontend and backend in side-by-side terminals
2. **Use DevTools**: Open browser DevTools (F12) while developing
3. **Check logs**: Monitor both server and browser console for errors
4. **Hot reload**: Changes auto-reload in both frontend and backend
5. **Test API**: Use Postman or Thunder Client to test API endpoints

## 📖 Documentation

For more information, see:
- `README.md` - Overview and features
- `DEMO.md` - Complete feature walkthrough
- `SETUP.md` - Detailed setup guide
- `PROJECT_STATUS.md` - Project structure and status

## ✨ Enjoy!

You're all set! Start exploring ProjectHub and managing your projects efficiently.

If you have questions or encounter issues, refer to the troubleshooting section or check the other documentation files.

Happy project managing! 🚀
