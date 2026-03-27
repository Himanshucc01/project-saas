# ProjectHub - Project Management Tool

A modern, full-stack project management application built with React, Node.js, Express, and MongoDB. Manage projects, tasks, and team collaboration with real-time updates.

## 🎯 Features

- **User Authentication**: Secure login/registration with JWT
- **Project Management**: Create, edit, and manage multiple projects
- **Task Board**: Kanban-style task management with drag-and-drop
- **Real-time Updates**: WebSocket integration for live notifications
- **Team Collaboration**: Add team members and assign tasks
- **Modern UI**: Dark theme with professional design
- **Responsive Design**: Mobile-friendly interface
- **Task Tracking**: Priority levels, due dates, tags, and subtasks
- **Comments**: Discuss tasks with team members

## 📋 Tech Stack

### Frontend
- **React 18** - UI framework
- **React Router v6** - Client-side routing
- **Tailwind CSS** - Styling
- **Redux** - State management
- **Axios** - HTTP client
- **Socket.io Client** - Real-time communication

### Backend
- **Node.js** - Runtime
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Socket.io** - Real-time features
- **Cloudinary** - Image upload (optional)

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas cloud)
- npm or yarn

### Installation

#### 1. Clone/Extract the Project
```bash
cd projectmanagementtool34
```

#### 2. Backend Setup
```bash
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Configure your MongoDB connection in .env
# MONGODB_URI=mongodb://localhost:27017/projecthub
# JWT_SECRET=your_secret_key_here
# PORT=5000

# Start the server
npm run dev
```

The backend will run on `http://localhost:5000`

#### 3. Frontend Setup
```bash
cd ../frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

The frontend will run on `http://localhost:5173`

### 4. Access the Application
Open your browser and navigate to:
```
http://localhost:5173
```

## 📝 Demo Credentials

Use these credentials to test the application:

```
Email: demo@example.com
Password: password123
```

If this account doesn't exist, register a new account to get started.

## 🎮 How to Use

### Dashboard
1. **Login**: Enter your credentials on the login page
2. **View Projects**: See all your projects on the dashboard
3. **Create Project**: Click "New Project" to create a new project
4. **Search & Filter**: Use the search bar and status filters

### Project Management
1. **Open Project**: Click on a project card
2. **View Details**: See project info, team members, and progress
3. **Edit Project**: Click "Edit Project" to update details
4. **View Tasks**: Click "View Tasks" to see the Kanban board

### Task Management
1. **Create Task**: Click "New Task" on the task board
2. **Drag & Drop**: Move tasks between columns (To Do → In Progress → Review → Done)
3. **Edit Task**: Click on a task card to edit details
4. **Assign Tasks**: Assign tasks to team members
5. **Set Priority**: Mark tasks as Low, Medium, or High priority
6. **Due Dates**: Set deadlines for tasks
7. **Comments**: Add comments to discuss tasks with team

## 📁 Project Structure

```
projectmanagementtool34/
├── backend/
│   ├── config/          # Database and cloudinary config
│   ├── models/          # MongoDB schemas
│   ├── controllers/     # Business logic
│   ├── routes/          # API endpoints
│   ├── middleware/      # Auth, error handling
│   ├── utils/           # Helper functions
│   ├── socket/          # WebSocket handlers
│   ├── server.js        # Main server file
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── pages/       # Page components
│   │   ├── hooks/       # Custom hooks
│   │   ├── redux/       # State management
│   │   ├── services/    # API calls
│   │   ├── utils/       # Utilities
│   │   └── App.jsx      # Main app component
│   ├── public/          # Static assets
│   └── package.json
│
└── README.md            # This file
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Projects
- `POST /api/projects` - Create project (protected)
- `GET /api/projects` - Get all projects (protected)
- `GET /api/projects/:id` - Get project by ID (protected)
- `PUT /api/projects/:id` - Update project (protected)
- `DELETE /api/projects/:id` - Delete project (protected)

### Tasks
- `POST /api/tasks` - Create task (protected)
- `GET /api/tasks/project/:projectId` - Get project tasks (protected)
- `GET /api/tasks/:id` - Get task by ID (protected)
- `PUT /api/tasks/:id` - Update task (protected)
- `DELETE /api/tasks/:id` - Delete task (protected)

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcryptjs
- Protected API routes
- Email validation
- CORS configuration
- Environment variable protection

## 🎨 UI Components

### Built-in Components
- Button (multiple variants)
- Input with validation
- Modal dialogs
- Toast notifications
- Cards
- Spinners
- Navbar with user menu
- Sidebar with navigation

### Color Scheme
- **Primary**: Blue (#3B82F6)
- **Secondary**: Purple (#8B5CF6)
- **Success**: Green (#10B981)
- **Warning**: Amber (#F59E0B)
- **Error**: Red (#EF4444)
- **Background**: Dark (#0F172A)

## ⚙️ Environment Variables

### Backend (.env)
```
MONGODB_URI=mongodb://localhost:27017/projecthub
PORT=5000
JWT_SECRET=your_super_secret_jwt_key
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173
CLOUDINARY_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000
```

## 🐛 Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check MONGODB_URI in .env
- For Atlas, ensure IP whitelist includes your IP

### CORS Error
- Backend and frontend ports may be mismatched
- Check CORS_ORIGIN in backend .env
- Ensure frontend is using correct API URL

### Port Already in Use
```bash
# Kill process on port 5000 (backend)
lsof -ti:5000 | xargs kill -9

# Kill process on port 5173 (frontend)
lsof -ti:5173 | xargs kill -9
```

## 🚢 Deployment

### Vercel (Frontend)
1. Push code to GitHub
2. Connect repository to Vercel
3. Set environment variables
4. Deploy automatically

### Heroku or Railway (Backend)
1. Create account and new app
2. Connect MongoDB Atlas
3. Set environment variables
4. Deploy with git push

## 📚 Documentation

- See `SETUP.md` for detailed setup instructions
- See `PROJECT_STATUS.md` for feature checklist
- Backend API documentation in `/backend` folder

## 🤝 Contributing

1. Create feature branch
2. Make your changes
3. Test thoroughly
4. Submit pull request

## 📄 License

This project is open source and available under the MIT License.

## 💬 Support

For issues or questions:
1. Check troubleshooting section
2. Review existing issues
3. Create new issue with details

## 🎉 Enjoy!

Start managing your projects efficiently with ProjectHub. Happy project managing!
