# Complete Installation & Running Guide

## Prerequisites

Before you start, make sure you have installed:

1. **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
2. **MongoDB** (Community Edition) - [Download here](https://www.mongodb.com/try/download/community)
3. **Git** (Optional but recommended) - [Download here](https://git-scm.com/)
4. **VS Code** or any code editor - [Download here](https://code.visualstudio.com/)

### Verify Installations

Open terminal/command prompt and run:

```bash
node --version
npm --version
mongod --version
```

---

## Step 1: Extract the Project

1. Download the ZIP file from v0
2. Extract it to your desired location
3. Rename the folder to `project-management-tool` (optional)

---

## Step 2: Start MongoDB

### On Windows:
```bash
# If MongoDB is installed via installer
mongod

# Or if you have MongoDB in your system PATH
mongod --dbpath "C:\data\db"
```

### On macOS:
```bash
# Using Homebrew
brew services start mongodb-community

# Or run directly
mongod
```

### On Linux:
```bash
sudo systemctl start mongod

# Or run directly
mongod
```

**Verify MongoDB is running:**
Open a new terminal and run:
```bash
mongo
```
You should see a MongoDB shell prompt. Type `exit` to close.

---

## Step 3: Setup Backend

### 3.1 Navigate to backend folder
```bash
cd project-management-tool/backend
```

### 3.2 Install dependencies
```bash
npm install
```

This will install all required packages:
- express (web framework)
- mongoose (MongoDB driver)
- bcryptjs (password hashing)
- jsonwebtoken (JWT authentication)
- cors (cross-origin requests)
- socket.io (real-time updates)
- dotenv (environment variables)
- nodemon (development server)

### 3.3 Verify .env file
Check if `.env` file exists in the backend folder. If not, copy `.env.example`:
```bash
cp .env.example .env
```

The `.env` file should contain:
```
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/project-management
JWT_SECRET=your_jwt_secret_key_here_change_in_production
FRONTEND_URL=http://localhost:5173
```

### 3.4 Start backend server
```bash
npm run dev
```

You should see:
```
Server running on port 5000
MongoDB Connected Successfully
```

**Leave this terminal open. Open a new terminal for frontend setup.**

---

## Step 4: Setup Frontend

### 4.1 Open new terminal and navigate to frontend folder
```bash
cd project-management-tool/frontend
```

### 4.2 Install dependencies
```bash
npm install
```

This will install:
- React (UI library)
- React Router (routing)
- Axios (HTTP client)
- Tailwind CSS (styling)
- Redux (state management)
- And other dependencies

### 4.3 Start development server
```bash
npm run dev
```

You should see:
```
  VITE v4.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

---

## Step 5: Access the Application

Open your browser and go to:
```
http://localhost:5173
```

You should see the login page.

---

## Step 6: Login with Demo Account

Use these credentials to test:

**Email:** `demo@example.com`
**Password:** `password123`

---

## Project Structure

```
project-management-tool/
├── backend/
│   ├── config/              # Database configuration
│   ├── controllers/         # Business logic
│   ├── models/             # Database schemas
│   ├── routes/             # API endpoints
│   ├── middleware/         # Authentication, etc
│   ├── utils/              # Helper functions
│   ├── server.js           # Main server file
│   ├── package.json        # Dependencies
│   └── .env                # Environment variables
│
├── frontend/
│   ├── src/
│   │   ├── pages/          # Page components
│   │   ├── components/     # Reusable components
│   │   ├── services/       # API calls
│   │   ├── hooks/          # Custom hooks
│   │   ├── redux/          # State management
│   │   ├── App.jsx         # Main app
│   │   └── main.jsx        # Entry point
│   ├── package.json        # Dependencies
│   └── vite.config.js      # Vite configuration
│
├── README.md               # Project overview
└── DOCUMENTATION_INDEX.md  # All docs index
```

---

## API Endpoints Overview

### Authentication
- `POST /api/auth/register` - Create new account
- `POST /api/auth/login` - Login to account
- `GET /api/auth/me` - Get current user

### Projects
- `GET /api/projects` - Get all projects
- `POST /api/projects` - Create new project
- `GET /api/projects/:id` - Get project details
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

### Tasks
- `GET /api/tasks/project/:projectId` - Get tasks by project
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

### Teams
- `GET /api/teams` - Get user's teams
- `POST /api/teams` - Create new team
- `POST /api/teams/:id/members` - Add member to team
- `DELETE /api/teams/:teamId/members/:memberId` - Remove member

### Notifications
- `GET /api/notifications` - Get notifications
- `PUT /api/notifications/:id/read` - Mark as read
- `DELETE /api/notifications/:id` - Delete notification

---

## Troubleshooting

### Issue: "MongoDB connection failed"
**Solution:**
1. Make sure MongoDB is running
2. Check if MONGO_URI in .env is correct
3. Try: `mongod` in a separate terminal

### Issue: "Port 5000 already in use"
**Solution:**
1. Change PORT in `.env` to another number (e.g., 5001)
2. Or kill the process using port 5000

### Issue: "Cannot find module 'express'"
**Solution:**
1. Make sure you ran `npm install` in backend folder
2. Delete `node_modules` and try `npm install` again

### Issue: "Frontend won't connect to backend"
**Solution:**
1. Make sure backend is running on port 5000
2. Check if FRONTEND_URL in backend .env is correct
3. Verify CORS is enabled in server.js

### Issue: "npm: command not found"
**Solution:**
1. Node.js is not installed
2. [Download and install Node.js](https://nodejs.org/)
3. Restart your terminal

---

## Development Workflow

1. Make changes in your code
2. Backend: Changes auto-reload with nodemon
3. Frontend: Changes auto-reload with Vite
4. No need to restart servers for code changes

---

## Production Deployment

For production deployment:

1. Set `NODE_ENV=production` in .env
2. Use a real MongoDB service (MongoDB Atlas, AWS, etc)
3. Change `JWT_SECRET` to a secure random string
4. Use a production frontend hosting (Vercel, Netlify, etc)
5. Configure CORS for your production domain
6. Enable HTTPS

See `DEPLOYMENT_GUIDE.md` for more details.

---

## Running Tests (Optional)

Currently, the project doesn't have automated tests, but you can test manually:

### Using Postman or cURL

Example: Register a new user
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

---

## Next Steps

1. Read `DOCUMENTATION_INDEX.md` for all available guides
2. Check `API_DOCUMENTATION.md` for complete API reference
3. Explore features in the app
4. Customize the project for your needs

---

## Support

For issues or questions:
1. Check troubleshooting section above
2. Review documentation files
3. Check browser console for errors (F12)
4. Check terminal for backend errors

Good luck! Happy coding! 🚀
