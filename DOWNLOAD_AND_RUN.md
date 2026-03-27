# Download and Run Your SaaS Project

## Step 1: Download the Project

1. Click the **three dots menu** (⋯) in the top right of v0
2. Select **"Download Project"** or **"Download ZIP"**
3. Extract the ZIP file to your desired location
4. Open terminal and navigate to the project folder

```bash
cd projectmanagementtool34
```

## Step 2: Backend Setup

### 2.1 Install Dependencies
```bash
cd backend
npm install
```

### 2.2 Configure Environment Variables

Create a `.env` file in the backend folder:

```env
# Database
MONGODB_URI=mongodb://localhost:27017/project-management

# JWT
JWT_SECRET=your_super_secret_jwt_key_change_this

# Server
PORT=5000

# Email Configuration (Optional but recommended)
EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password

# Environment
NODE_ENV=development
```

### For MongoDB Setup:
**Option 1: Local MongoDB**
```bash
# Install MongoDB locally
# macOS: brew install mongodb-community
# Linux: sudo apt-get install mongodb
# Windows: Download from mongodb.com

# Start MongoDB
mongod
```

**Option 2: MongoDB Atlas (Cloud)**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create cluster
4. Get connection string
5. Replace MONGODB_URI in .env

### For Email Setup (Gmail):
1. Go to myaccount.google.com
2. Security → 2-Step Verification (enable if not done)
3. App passwords → Select Mail → Select Windows Device
4. Copy 16-character password
5. Paste in EMAIL_PASS in .env

### 2.3 Start Backend Server
```bash
npm run dev
```

You should see:
```
Server running on port 5000
```

## Step 3: Frontend Setup

### 3.1 Install Dependencies
Open **new terminal** and keep backend running:

```bash
cd frontend
npm install
```

### 3.2 Start Frontend Dev Server
```bash
npm run dev
```

You should see:
```
VITE v... ready in ... ms
Local: http://localhost:5173/
```

## Step 4: Access the Application

Open your browser and go to:
```
http://localhost:5173
```

## Step 5: Create Test Account

### First User (Register)
1. Click "Create Account"
2. Enter:
   - Name: John Doe
   - Email: john@example.com
   - Password: password123
3. Click Register
4. You'll be logged in to Dashboard

## Step 6: Test the Features

### Test Team Creation
1. Click "Teams" in sidebar
2. Click "Create Team"
3. Enter team name and description
4. Click "Create Team"

### Test Member Invitation
1. Go to Teams → Select team → Click "Manage Team"
2. Click "Invite Member"
3. Enter email of second user
4. Select role (member or admin)
5. Click "Send Invite"

### Test Invitation Acceptance
1. Create second user account (different email)
2. Log in as second user
3. Check notification bell
4. Accept team invitation
5. User now appears in team members

### Test Notifications
1. Assign task to another user
2. Other user sees notification in bell icon
3. Click bell to open notification center
4. Click notification to mark as read
5. Check notification preferences

### Test Project Member Addition
1. Create project
2. Go to project settings
3. Add team members to project
4. Give different roles
5. Remove members

## Folder Structure Overview

```
projectmanagementtool34/
├── backend/
│   ├── models/          # Database schemas
│   ├── controllers/     # Business logic
│   ├── routes/          # API endpoints
│   ├── middleware/      # Auth middleware
│   ├── utils/           # Helper functions
│   ├── config/          # Database config
│   ├── server.js        # Main server file
│   ├── package.json
│   ├── .env.example
│   └── .env             # Create this file
│
├── frontend/
│   ├── src/
│   │   ├── pages/       # Page components
│   │   ├── components/  # Reusable components
│   │   ├── hooks/       # Custom React hooks
│   │   ├── App.jsx      # Main app file
│   │   └── main.jsx     # Entry point
│   ├── public/          # Static assets
│   ├── package.json
│   └── vite.config.js
│
└── Documentation Files (read these!)
    ├── SAAS_FEATURES_SUMMARY.md  # What's new
    ├── API_DOCUMENTATION.md      # All endpoints
    ├── IMPLEMENTATION_GUIDE.md   # Technical details
    ├── GETTING_STARTED.md        # Detailed setup
    └── README.md                 # Overview
```

## Helpful Commands

### Backend
```bash
# Start dev server with auto-reload
npm run dev

# Production build (when ready)
npm run build
npm start
```

### Frontend
```bash
# Start dev server with hot reload
npm run dev

# Build for production
npm build

# Preview production build
npm preview
```

## Stopping Services

### Stop Backend
Press `Ctrl + C` in backend terminal

### Stop Frontend
Press `Ctrl + C` in frontend terminal

## Troubleshooting

### Backend won't start
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### MongoDB connection error
- Check MongoDB is running
- Verify MONGODB_URI in .env is correct
- For local: use mongodb://localhost:27017/project-management
- For Atlas: use connection string from MongoDB Atlas

### Frontend won't load
```bash
# Clear cache and reinstall
rm -rf node_modules
npm install
npm run dev
```

### Port already in use
```bash
# Backend using port 5000
# Check: lsof -i :5000
# Kill: kill -9 <PID>

# Frontend using port 5173
# Check: lsof -i :5173
# Kill: kill -9 <PID>
```

### Email not sending
1. Verify EMAIL_USER and EMAIL_PASS are correct
2. Check you're using app password (not Google password)
3. Enable 2-factor authentication on Google account
4. Verify less secure apps is OFF (shouldn't be needed)
5. Check spam folder

## Next Steps

### Read Documentation
1. **SAAS_FEATURES_SUMMARY.md** - Understand what's included
2. **API_DOCUMENTATION.md** - Learn all API endpoints
3. **IMPLEMENTATION_GUIDE.md** - Deep dive into architecture

### Customize the App
1. Update branding/logo
2. Change colors in Tailwind config
3. Add your company name
4. Configure proper email service

### Deploy to Production
1. Push code to GitHub
2. Deploy backend to Heroku or Railway
3. Deploy frontend to Vercel
4. Set up MongoDB Atlas
5. Configure environment variables on hosting platform

## Important Notes

- **Dev Mode**: Emails won't send without SMTP configuration
- **Data Persistence**: All data saved to MongoDB
- **Authentication**: Uses JWT tokens (stored in localStorage)
- **CORS**: Configured for localhost:5173 and localhost:5000

## File Reading Order

After downloading, read files in this order:

1. ✅ **This file** - Setup instructions
2. 📚 **SAAS_FEATURES_SUMMARY.md** - What you got
3. 🚀 **GETTING_STARTED.md** - Detailed walkthrough
4. 📖 **API_DOCUMENTATION.md** - Technical reference
5. 🏗️ **IMPLEMENTATION_GUIDE.md** - Architecture deep dive

## Support Resources

### If Something Breaks
1. Check the error message carefully
2. Review IMPLEMENTATION_GUIDE.md troubleshooting section
3. Check MongoDB is running
4. Verify all environment variables
5. Check browser console for errors (F12)
6. Check terminal output for backend errors

### API Testing
Use Postman or Insomnia to test API endpoints:
1. Get token from /auth/login
2. Add Authorization header: `Bearer {token}`
3. Test endpoints documented in API_DOCUMENTATION.md

### Database Inspection
Use MongoDB Compass to inspect database:
1. Connect to your MongoDB instance
2. Browse collections
3. View documents
4. Edit/delete as needed

## Congratulations!

You now have a production-ready SaaS project management tool with:
- Team management
- Member invitations
- Notifications
- Email alerts
- Role-based permissions
- Full REST API
- Modern React frontend

Start building and enjoy!
