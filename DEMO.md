# ProjectHub - Complete Demo Guide

This guide walks you through all features of the ProjectHub application with step-by-step instructions.

## ✅ Prerequisites
- Backend running on `http://localhost:5000`
- Frontend running on `http://localhost:5173`
- MongoDB database configured and connected

## 🎬 Demo Walkthrough

### Part 1: Authentication

#### Step 1.1: Login Page
1. Open `http://localhost:5173` in your browser
2. You should see the Login page with:
   - ProjectHub logo and branding
   - Email input field
   - Password input field
   - "Remember me" checkbox
   - "Sign in" button
   - Link to register page

#### Step 1.2: Login with Demo Credentials
1. Email: `demo@example.com`
2. Password: `password123`
3. Click "Sign in"
4. Observe:
   - Loading spinner while authenticating
   - Success toast notification
   - Automatic redirect to Dashboard

**If account doesn't exist**, proceed to registration:

#### Step 1.3: Register New Account
1. Click "Sign up" link
2. Fill in form:
   - Full Name: "John Doe"
   - Email: "john@example.com"
   - Password: "SecurePass123"
   - Confirm Password: "SecurePass123"
3. Observe password strength meter:
   - Weak (1/4): Red bar
   - Fair (2/4): Orange bar
   - Good (3/4): Blue bar
   - Strong (4/4): Green bar
4. Check "I agree to terms and conditions"
5. Click "Create Account"
6. After registration, automatically logged in and redirected to Dashboard

---

### Part 2: Dashboard

#### Step 2.1: Dashboard Overview
1. You should see:
   - Top navbar with user menu and notifications
   - Left sidebar with navigation
   - Main dashboard content
   - Welcome message: "Welcome back, [First Name]!"
   - Project count and statistics

#### Step 2.2: View Statistics
The dashboard shows four stat cards:
1. **Total Projects**: Count of all projects
2. **Completed**: Completed projects count
3. **In Progress**: Active projects count
4. **Total Tasks**: Sum of all tasks across projects

#### Step 2.3: Search Projects
1. In the search bar, type "test"
2. Observe projects filter in real-time
3. Clear search by selecting all text and deleting

#### Step 2.4: Filter by Status
1. Click the status dropdown (next to search)
2. Options:
   - All Status (default)
   - In Progress
   - Completed
   - On Hold
3. Select "Completed"
4. Only completed projects appear
5. Change back to "All Status"

---

### Part 3: Project Management

#### Step 3.1: Create First Project
1. Click "New Project" button (top right)
2. Modal appears with:
   - Project Name field
   - Description field (optional)
3. Fill in:
   - Name: "Website Redesign"
   - Description: "Complete overhaul of company website"
4. Click "Create Project"
5. Observe:
   - Success toast: "Project created successfully!"
   - New project card appears in grid
   - Project shows in statistics

#### Step 3.2: Create More Projects
1. Click "New Project" again
2. Create: "Mobile App Development"
3. Create: "Marketing Campaign"
4. Create: "Bug Fixes"
5. Now you have 4 projects displayed

#### Step 3.3: View Project Card Details
Each project card shows:
- Project name (title)
- Progress bar (visual percentage)
- Status badge (Active/On Hold/etc)
- Team member avatars
- Task count
- Last updated date
- Edit/View buttons

#### Step 3.4: Open Project Details
1. Click on "Website Redesign" project card
2. You're taken to Project Detail page
3. Shows:
   - Large project title
   - Project description
   - Status with indicator
   - Team members count
   - Tasks count
   - Progress percentage
   - Team members list with avatars
4. Quick action buttons:
   - View Tasks
   - Edit Project
   - Invite Members
   - Project Settings

#### Step 3.5: Edit Project
1. Click "Edit Project" button
2. Modal appears with current data
3. Change name to: "Website Redesign - Phase 2"
4. Change description: "Updated UI/UX design"
5. Change status to: "On Hold"
6. Click "Save Changes"
7. Go back, see updated project info

#### Step 3.6: Delete Project
1. From Dashboard, click "New Project"
2. Create a test project: "Test Project"
3. Click the project card's menu icon (three dots)
4. Select "Delete"
5. Confirm deletion in dialog
6. Project disappears with toast: "Project deleted successfully"

---

### Part 4: Task Board & Kanban

#### Step 4.1: Access Task Board
1. Open "Website Redesign" project
2. Click "View Tasks"
3. Kanban board appears with 4 columns:
   - **To Do** (left)
   - **In Progress** (center-left)
   - **Review** (center-right)
   - **Done** (right)

#### Step 4.2: Create First Task
1. Click "New Task" button
2. Modal with form:
   - Task Title: "Design homepage layout"
   - Description: "Create mockups for new homepage"
   - Priority: "High"
   - Due Date: (select date 1 week from now)
3. Click "Create Task"
4. Task appears in "To Do" column

#### Step 4.3: Create Multiple Tasks
Create these tasks:
1. "Homepage Banner" - Priority: High, Due in 3 days
2. "Contact Form" - Priority: Medium, Due in 5 days
3. "Product Gallery" - Priority: Medium, Due in 7 days
4. "Performance Testing" - Priority: Low, Due in 10 days
5. "Launch Preparation" - Priority: High, Due in 2 days

#### Step 4.4: Task Card Features
Each card shows:
- Task title
- Priority badge (High=Red, Medium=Yellow, Low=Green)
- Due date countdown
- Assigned user avatar
- Task ID/number
- Comment count

#### Step 4.5: Drag & Drop Tasks
1. Drag "Homepage Banner" from "To Do" to "In Progress"
2. Drag "Design homepage layout" to "In Progress"
3. Drag "Contact Form" to "Review"
4. Drag "Launch Preparation" to "Done"
5. Observe status updates in real-time

#### Step 4.6: View Task Details
1. Click on "Homepage Banner" card
2. Task detail view shows:
   - Full title and description
   - Current status
   - Priority level
   - Due date with countdown
   - Assigned team member
   - Tags (if any)
   - Subtasks section
   - Comments section

#### Step 4.7: Edit Task
1. On task detail, click "Edit"
2. Modify:
   - Title: Add "- Draft 1" to title
   - Description: Add more details
   - Priority: Change to "Medium"
   - Due Date: Extend by 2 days
3. Save changes
4. Task updates on board

#### Step 4.8: Add Comments
1. On task detail, scroll to Comments section
2. Click comment input
3. Type: "This looks great! Ready for review."
4. Click send
5. Comment appears with timestamp
6. Try adding another comment

---

### Part 5: Navigation & UI

#### Step 5.1: Navbar Features
1. **Logo**: Click to go to dashboard
2. **Search Bar**: Global search (functional)
3. **User Menu**:
   - Click user avatar (top right)
   - Shows user name and email
   - "View Profile" option
   - "Settings" option
   - "Logout" button
4. **Notifications**:
   - Click bell icon
   - See notification count badge
   - View recent notifications

#### Step 5.2: Sidebar Navigation
1. **Dashboard**: Link to main dashboard
2. **Recent Projects**: 
   - Shows your 5 most recent projects
   - Quick access with one click
3. **Create Project**: Quick link to new project modal
4. **All Projects**: View all projects
5. **Settings**: Account settings

#### Step 5.3: Logout
1. Click user avatar (top right)
2. Click "Logout"
3. Redirected to login page
4. Try logging back in with your credentials

---

### Part 6: Advanced Features

#### Step 6.1: Task Filtering on Board
1. On task board, look for filter options
2. Filter by:
   - Priority level
   - Status
   - Assigned member
   - Due date range

#### Step 6.2: Responsive Design
1. Open browser DevTools (F12)
2. Click device toolbar (toggle device mode)
3. Try different screen sizes:
   - Mobile (375px): Single column layout
   - Tablet (768px): Two column layout
   - Desktop (1024px+): Full layout
4. Test navigation on mobile:
   - Sidebar collapses to hamburger menu
   - All features still accessible

#### Step 6.3: Dark Theme
- Entire application uses dark theme
- Colors adapt based on status/priority
- Smooth transitions and hover effects
- Professional and modern appearance

---

### Part 7: Error Handling & Validation

#### Step 7.1: Form Validation
1. Try creating project without name:
   - Click "New Project"
   - Leave name empty
   - Click "Create"
   - Error message appears
2. Try creating task without title:
   - Same behavior on task creation

#### Step 7.2: Toast Notifications
1. Create a project: Success toast appears (green)
2. Delete a project: Success toast appears (green)
3. Try invalid email on login: Error toast appears (red)
4. Toasts auto-dismiss after 3 seconds

#### Step 7.3: Loading States
1. While creating project, button shows "Creating..."
2. While deleting, shows loading spinner
3. Prevents duplicate submissions

---

### Part 8: Real-time Features (if WebSocket enabled)

#### Step 8.1: Open in Multiple Tabs
1. Open ProjectHub in two browser tabs
2. Create project in Tab 1
3. In Tab 2, observe:
   - New project appears automatically
   - No page refresh needed
   - Real-time synchronization

#### Step 8.2: Task Updates
1. Move task in Tab 1
2. In Tab 2, observe:
   - Task position updates instantly
   - Status changes reflect in real-time

---

## 🧪 Test Scenarios

### Scenario 1: Complete Project Workflow
1. Create project: "Q1 Launch"
2. Add tasks: Design, Development, Testing, Deployment
3. Move through workflow:
   - Design → In Progress → Review → Done
   - Development → In Progress
   - Testing → To Do
   - Deployment → To Do
4. Check statistics - shows progress

### Scenario 2: Multi-Project Management
1. Create 3 projects: Website, Mobile App, Backend API
2. Each has different statuses
3. Add 5 tasks per project
4. Use search and filters to navigate
5. Verify project isolation (tasks only show for selected project)

### Scenario 3: Team Collaboration
1. Create project
2. View team member list
3. Assign tasks to different team members
4. Add comments discussing tasks
5. Verify member avatars appear on tasks

---

## 📊 Performance Testing

### Load Testing
1. Create 10+ projects
2. Add 20+ tasks
3. Observe performance:
   - Dashboard loads smoothly
   - Filtering is fast
   - No lag when dragging tasks

### Browser DevTools
1. Open DevTools (F12)
2. Go to Network tab
3. Monitor API requests:
   - Create project: POST request
   - Get projects: GET request
   - Update task: PUT request
4. Go to Performance tab
5. Record dashboard load
6. Check for optimization opportunities

---

## ✨ Feature Checklist

After demo, verify these are working:

- [x] User registration
- [x] User login
- [x] Dashboard with statistics
- [x] Project creation
- [x] Project listing with search/filter
- [x] Project editing
- [x] Project deletion
- [x] Task board view
- [x] Task creation
- [x] Drag & drop tasks
- [x] Task editing
- [x] Task deletion
- [x] Comments on tasks
- [x] Toast notifications
- [x] Form validation
- [x] Responsive design
- [x] Dark theme
- [x] User profile menu
- [x] Logout functionality
- [x] Real-time updates (if enabled)

---

## 🐛 Common Demo Issues

### Issue: Backend not connecting
**Solution**: 
- Ensure backend is running: `npm run dev` in backend folder
- Check MONGODB_URI in .env
- Verify port 5000 is not in use

### Issue: Cannot login
**Solution**:
- Create new account via registration
- Check MongoDB has users collection
- Check JWT_SECRET in backend .env

### Issue: Projects not loading
**Solution**:
- Check browser console for errors
- Verify backend API endpoints
- Check network tab in DevTools

### Issue: Tasks not updating on board
**Solution**:
- Refresh page to load latest data
- Check if backend is running
- Verify Socket.io connection

---

## 🎓 Learning Objectives

This demo covers:
1. Modern React development patterns
2. Full-stack application architecture
3. State management with Redux
4. API integration with Axios
5. Real-time communication with WebSockets
6. Responsive web design
7. Dark theme implementation
8. Form validation and error handling
9. User authentication and authorization
10. Database design with MongoDB

---

## 📞 Next Steps

1. Explore the codebase
2. Customize colors and branding
3. Add additional features
4. Deploy to production
5. Invite team members
6. Start managing projects!

Enjoy using ProjectHub! 🚀
