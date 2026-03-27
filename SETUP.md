# Project Management Tool - Setup Guide

## Prerequisites
- Node.js (v16+)
- npm or pnpm
- MongoDB (local or cloud instance like MongoDB Atlas)
- Git

## Backend Setup

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Configure Environment Variables
```bash
cp .env.example .env
```

Edit `.env` and update:
- `MONGO_URI`: Your MongoDB connection string
- `JWT_SECRET`: A strong secret key for JWT tokens
- `PORT`: Server port (default: 5000)
- `FRONTEND_URL`: Frontend URL (default: http://localhost:5173)

### 3. Start MongoDB
Make sure MongoDB is running:
```bash
# For local MongoDB
mongod

# Or use MongoDB Atlas cloud service
```

### 4. Seed Sample Data (Optional)
Create a `backend/scripts/seed.js` file to populate initial data:
```javascript
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Project = require('../models/Project');
require('dotenv').config();

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    
    // Clear existing data
    await User.deleteMany({});
    await Project.deleteMany({});
    
    // Create sample user
    const hashedPassword = await bcrypt.hash('password123', 10);
    const user = await User.create({
      name: 'Demo User',
      email: 'demo@example.com',
      password: hashedPassword,
      role: 'admin'
    });
    
    // Create sample project
    await Project.create({
      name: 'Sample Project',
      description: 'This is a sample project',
      owner: user._id,
      members: [user._id],
      status: 'active'
    });
    
    console.log('Seed completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Seed failed:', error);
    process.exit(1);
  }
}

seed();
```

Then run:
```bash
node scripts/seed.js
```

### 5. Start Backend Server
```bash
npm run dev
```

Server will run on `http://localhost:5000`

## Frontend Setup

### 1. Install Dependencies
```bash
cd frontend
pnpm install
# or npm install
```

### 2. Start Development Server
```bash
pnpm dev
# or npm run dev
```

Frontend will run on `http://localhost:5173`

## Available API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (requires auth)

### Projects
- `GET /api/projects` - Get all user projects (requires auth)
- `POST /api/projects` - Create new project (requires auth)
- `GET /api/projects/:id` - Get project by ID (requires auth)
- `PUT /api/projects/:id` - Update project (requires auth)
- `DELETE /api/projects/:id` - Delete project (requires auth)

### Tasks
- `GET /api/tasks/project/:projectId` - Get tasks by project (requires auth)
- `POST /api/tasks` - Create new task (requires auth)
- `GET /api/tasks/:id` - Get task by ID (requires auth)
- `PUT /api/tasks/:id` - Update task (requires auth)
- `DELETE /api/tasks/:id` - Delete task (requires auth)

## Test Credentials

After seeding, use:
- Email: `demo@example.com`
- Password: `password123`

## Project Structure

```
project-management-tool/
├── backend/
│   ├── config/           # Configuration files
│   ├── controllers/       # Route controllers
│   ├── middleware/        # Express middleware
│   ├── models/            # MongoDB models
│   ├── routes/            # API routes
│   ├── utils/             # Utility functions
│   └── server.js          # Entry point
├── frontend/
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── pages/         # Page components
│   │   ├── hooks/         # Custom hooks
│   │   ├── redux/         # Redux state
│   │   ├── services/      # API services
│   │   └── App.jsx        # Root component
│   └── index.html         # HTML template
└── README.md              # Project documentation
```

## Features Implemented

### Backend
- ✅ User authentication with JWT
- ✅ Project management (CRUD)
- ✅ Task management (CRUD)
- ✅ MongoDB integration
- ✅ Socket.io for real-time updates
- ✅ Error handling and validation
- ✅ Authorization and permissions

### Frontend
- ✅ Modern UI with Tailwind CSS
- ✅ Authentication pages (Login/Register)
- ✅ Dashboard with project cards
- ✅ Project detail page
- ✅ Kanban board for tasks
- ✅ Real-time notifications
- ✅ Responsive design
- ✅ Form validation
- ✅ Error handling
- ✅ Toast notifications

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check `MONGO_URI` in `.env` file
- Verify network access if using MongoDB Atlas

### CORS Error
- Check that `FRONTEND_URL` in `.env` matches your frontend URL
- Ensure CORS is properly configured in `server.js`

### Port Already in Use
- Backend: Change `PORT` in `.env`
- Frontend: Backend will suggest alternative port automatically

### JWT Token Issues
- Clear browser local storage (localStorage)
- Re-login to get a new token
- Ensure `JWT_SECRET` is set in `.env`

## Next Steps

1. Implement user team management
2. Add file upload functionality
3. Implement activity logs
4. Add calendar view for tasks
5. Create notification system
6. Add search functionality
7. Implement task filters and sorting
8. Add project templates

## Support

For issues or questions, please create an issue in the repository.
