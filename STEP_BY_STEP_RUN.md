# Step-by-Step Visual Guide to Run the Project

## Total Time: ~15 minutes

---

## STEP 1: Download the Project
**Time: 2 minutes**

```
┌─────────────────────────────────────────────────┐
│                                                 │
│  1. You are reading this in v0.app             │
│  2. Look for three dots (⋯) in top-right       │
│  3. Click the menu                             │
│  4. Select "Download Project" or "Download ZIP"│
│  5. Save the ZIP file to your computer         │
│                                                 │
└─────────────────────────────────────────────────┘
```

---

## STEP 2: Extract the ZIP File
**Time: 2 minutes**

### Windows:
```
1. Right-click the ZIP file
2. Click "Extract All"
3. Choose destination folder
4. Click "Extract"
```

### macOS:
```
1. Double-click the ZIP file
2. It auto-extracts
3. Check your Downloads folder
```

### Linux:
```bash
unzip downloaded-file.zip
cd extracted-folder
```

After extraction, you should have:
```
project-management-tool/
├── backend/
├── frontend/
└── Documentation files
```

---

## STEP 3: Install Required Software
**Time: 5 minutes**

### Required: Node.js
Check if installed:
```bash
node --version
```

If not installed:
1. Go to https://nodejs.org/
2. Download LTS version
3. Install it
4. Restart your terminal/VS Code

### Required: MongoDB
Check if installed:
```bash
mongod --version
```

If not installed:
1. Go to https://www.mongodb.com/try/download/community
2. Download Community Edition
3. Install it
4. Start MongoDB:
   - Windows: Run `mongod` in terminal
   - macOS: Run `mongod` in terminal
   - Linux: Run `sudo systemctl start mongod`

**Keep MongoDB running in background!**

---

## STEP 4: Open in VS Code or Code Editor
**Time: 1 minute**

```
1. Open VS Code
2. Click "File" → "Open Folder"
3. Select the extracted project folder
4. Click "Open"
5. The folder structure should appear on left
```

---

## STEP 5: Start Backend Server
**Time: 3 minutes**

### In VS Code Terminal:

```
1. Click "Terminal" in menu
2. Click "New Terminal"
3. A terminal opens at bottom
4. Type these commands:

   cd backend
   npm install
   npm run dev
```

### What you should see:
```
Server running on port 5000
MongoDB Connected Successfully
```

**LEAVE THIS TERMINAL OPEN!**

---

## STEP 6: Start Frontend Server
**Time: 3 minutes**

### Open a NEW Terminal:

```
1. In VS Code, click "+" next to terminal tab at bottom
2. OR: Click "Terminal" → "New Terminal"
3. A new terminal appears
4. Type these commands:

   cd frontend
   npm install
   npm run dev
```

### What you should see:
```
VITE v4.x.x ready in xxx ms
➜ Local: http://localhost:5173/
```

Now you have:
- Terminal 1: Backend running ✅
- Terminal 2: Frontend running ✅
- Both showing success messages ✅

---

## STEP 7: Open in Browser
**Time: 1 minute**

### Open Web Browser:

1. Copy and paste in address bar: `http://localhost:5173`
2. Press Enter
3. The login page should appear

---

## STEP 8: Login to the App
**Time: 1 minute**

### On the Login Page:

```
Email:    demo@example.com
Password: password123
```

Click "Sign In"

You should see the Dashboard! 🎉

---

## You're Done! Celebrate! 🎊

You now have:
- ✅ Backend running on http://localhost:5000
- ✅ Frontend running on http://localhost:5173
- ✅ Database connected to MongoDB
- ✅ Logged into the application
- ✅ Access to all features

---

## Terminal Layout

You should have 2 terminals open:

```
┌─────────────────────────────────────────────────┐
│  TERMINAL 1 (Backend)                           │
│  ─────────────────────────────────────────────  │
│  cd backend && npm run dev                      │
│                                                 │
│  Server running on port 5000                   │
│  MongoDB Connected Successfully                │
│                                                 │
│  [Keep this open!]                             │
└─────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────┐
│  TERMINAL 2 (Frontend)                          │
│  ─────────────────────────────────────────────  │
│  cd frontend && npm run dev                     │
│                                                 │
│  VITE ready on http://localhost:5173/          │
│  ...                                            │
│                                                 │
│  [Keep this open!]                             │
└─────────────────────────────────────────────────┘
```

---

## Browser Layout

```
┌─────────────────────────────────────────────────┐
│  http://localhost:5173                          │
│  ─────────────────────────────────────────────  │
│                                                 │
│  ┌─────────────────────────────────────────┐   │
│  │ PROJECT MANAGEMENT TOOL                 │   │
│  │                                         │   │
│  │ Email: demo@example.com                │   │
│  │ Password: ••••••••••                    │   │
│  │                                         │   │
│  │ [Sign In]                               │   │
│  │                                         │   │
│  │ Don't have account? Register here       │   │
│  │                                         │   │
│  └─────────────────────────────────────────┘   │
│                                                 │
│  F12 to see console (for debugging)            │
└─────────────────────────────────────────────────┘
```

After login:
```
┌─────────────────────────────────────────────────┐
│  Dashboard                                      │
│  ─────────────────────────────────────────────  │
│                                                 │
│  [Sidebar]  | Projects | Tasks | Teams | etc   │
│             |                                   │
│             | Welcome back! Your dashboard      │
│             | [Statistics & Cards]              │
│             |                                   │
│             | My Projects:                      │
│             | - Project 1                       │
│             | - Project 2                       │
│             | - Create New Project              │
│             |                                   │
└─────────────────────────────────────────────────┘
```

---

## What Each Terminal Shows

### Backend Terminal (Port 5000)

Shows API calls as you use the app:

```
Server running on port 5000
MongoDB Connected Successfully
GET /api/projects
GET /api/tasks
GET /api/notifications
POST /api/tasks
PUT /api/projects/123
[etc - shows every request]
```

This is normal! It means the backend is receiving requests from the frontend.

### Frontend Terminal (Port 5173)

Shows file changes and hot reload:

```
VITE v4.3.9 ready in 450 ms

➜ Local:   http://localhost:5173/
➜ press h to show help

[vite] hot update received.
[vite] hot update received.
[vite] hmr update /.../Component.jsx
[etc - shows hot reload activity]
```

This is normal! It means changes to files auto-reload in browser.

---

## Common Issues During Setup

### Issue: "MongoDB Connection Failed"

```
Backend Terminal shows:
MongoDB Connection Failed: connect ECONNREFUSED

FIX:
1. Open new terminal
2. Run: mongod
3. Wait for message: "Waiting for connections on port 27017"
4. Keep running
5. Restart backend: Ctrl+C then npm run dev
```

### Issue: "Port 5000 already in use"

```
Backend Terminal shows:
Error: listen EADDRINUSE: address already in use :::5000

FIX:
1. Edit backend/.env
2. Change PORT=5000 to PORT=5001 (or any free port)
3. Ctrl+C to stop
4. npm run dev again
5. Frontend still uses port 5173, so nothing changes there
```

### Issue: "npm: command not found"

```
FIX:
1. Node.js is not installed
2. Download from https://nodejs.org/
3. Install it
4. RESTART VS Code
5. Try again
```

### Issue: Page shows "Cannot connect to server"

```
FIX:
1. Check both terminals show success messages
2. Verify backend shows: "Server running on port 5000"
3. Verify frontend shows: "VITE ready on http://localhost:5173"
4. Refresh browser (Ctrl+R or Cmd+R)
5. Check browser console (F12) for errors
```

---

## Checking Console for Errors

Press F12 in browser:

```
┌──────────────────────────────────────────────┐
│ DevTools                                     │
│  Console  Network  Elements  Application     │
│ ─────────────────────────────────────────── │
│                                             │
│ Good: No red errors                        │
│ Look for warnings or red error messages    │
│                                             │
│ If you see errors:                         │
│ 1. Note the error message                  │
│ 2. Check INSTALLATION_STEPS.md for answer │
│ 3. Or check backend terminal for clues    │
│                                             │
└──────────────────────────────────────────────┘
```

---

## Testing the Connection

Once logged in, try these to verify everything works:

1. **Create a Project**
   - Click "New Project"
   - Fill in name and description
   - Click "Create"
   - Check: Does it appear in the list?

2. **Create a Task**
   - Click on a project
   - Click "New Task"
   - Add a task
   - Check: Does it appear in the task board?

3. **Check Backend Terminal**
   - Did you see POST requests for create?
   - Does it show success responses?

4. **Check Notifications**
   - Click bell icon in header
   - Do notifications appear?

If all of these work:
✅ **Everything is connected properly!**

---

## After Setup: Ongoing Development

### To make changes:

**Backend Code:**
```
1. Edit files in backend/
2. Nodemon auto-restarts
3. No need to restart, changes apply instantly
4. Check terminal for any errors
```

**Frontend Code:**
```
1. Edit files in frontend/src/
2. Vite hot-reloads
3. Page updates automatically
4. No refresh needed usually
```

### To stop the servers:

**In each terminal:**
```
Press: Ctrl+C

You'll see: ^C

Servers will stop.
```

### To restart the servers:

**In backend terminal:**
```
npm run dev
```

**In frontend terminal:**
```
npm run dev
```

---

## Next Steps After Running

1. **Explore the App**
   - Try all menu items
   - Create projects, tasks, teams
   - Invite members
   - Test notifications

2. **Review Documentation**
   - Open: QUICK_RUN_GUIDE.md
   - Read: API_DOCUMENTATION.md
   - Check: VERIFICATION_CHECKLIST.md

3. **Understand the Code**
   - Browse: backend/models
   - Review: frontend/src/pages
   - Check: frontend/src/services/api.js

4. **Start Customizing**
   - Change colors in CSS
   - Modify text in components
   - Add your own features
   - Deploy when ready!

---

## Quick Reference

### Key URLs
```
Frontend:     http://localhost:5173
Backend API:  http://localhost:5000
MongoDB:      localhost:27017
```

### Key Folders
```
Backend logic:    backend/controllers/
Database models:  backend/models/
API routes:       backend/routes/

Frontend pages:   frontend/src/pages/
Components:       frontend/src/components/
API calls:        frontend/src/services/
```

### Key Commands
```
npm install    - Install dependencies
npm run dev    - Start development server
Ctrl+C         - Stop running server
npm test       - Run tests (if available)
npm run build  - Build for production
```

---

## Success Checklist

After following all steps:

- [ ] Both terminals show success messages
- [ ] Browser shows login page
- [ ] Can login with demo account
- [ ] Dashboard loads without errors
- [ ] No red errors in browser console
- [ ] No errors in backend terminal
- [ ] Can create a project
- [ ] Can create a task
- [ ] Notification bell works

**If all checked → YOU'RE SET UP CORRECTLY!** 🎉

---

## Troubleshooting Quick Links

If something doesn't work:

| Issue | Solution |
|-------|----------|
| MongoDB error | See "Step 3" - Make sure mongod is running |
| Port already in use | See "Step 5" - Change PORT in .env |
| npm not found | Node.js not installed - Restart after install |
| Page won't load | Check both servers are running in terminals |
| Cannot connect | Check F12 console for specific errors |

---

## You're Officially Ready!

Congratulations! You now have:

✅ Complete SaaS project management tool
✅ Running on your local machine
✅ All features working
✅ Ready for development
✅ All code accessible
✅ Full documentation available

---

## Final Tips

1. **Keep both terminals open** while developing
2. **Monitor backend terminal** for errors
3. **Check F12 console** if frontend has issues
4. **Read the documentation** if unsure
5. **Save changes** - auto-reload handles the rest

---

## Need Help?

1. **Setup issues:** Read INSTALLATION_STEPS.md
2. **Connection issues:** Run VERIFICATION_CHECKLIST.md
3. **API questions:** Check API_DOCUMENTATION.md
4. **Feature questions:** Check DOCUMENTATION_INDEX.md
5. **Still stuck:** Check the troubleshooting sections

---

## READY? LET'S GO! 🚀

You have everything you need. Follow the steps above and you'll be running a production-ready SaaS application in about 15 minutes!

Happy coding! 💻✨
