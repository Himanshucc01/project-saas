# SaaS Project Management Tool - Implementation Guide

## Overview
This guide walks through all the new features implemented for your SaaS project management tool, including team management, member invitations, permissions, and notifications.

## Architecture

### Backend Structure
```
backend/
├── models/
│   ├── User.js (Enhanced with teams & preferences)
│   ├── Team.js (NEW)
│   ├── TeamInvite.js (NEW)
│   ├── Project.js (Enhanced with team & member roles)
│   ├── ProjectInvite.js (NEW)
│   ├── Task.js (Enhanced)
│   ├── Notification.js (Enhanced)
│   └── Comment.js
├── controllers/
│   ├── authController.js
│   ├── teamController.js (NEW)
│   ├── projectMemberController.js (NEW)
│   ├── inviteController.js (NEW)
│   ├── notificationController.js (Enhanced)
│   ├── projectController.js
│   └── taskController.js
├── routes/
│   ├── authRoutes.js
│   ├── teamRoutes.js (NEW)
│   ├── inviteRoutes.js (NEW)
│   ├── notificationRoutes.js (Enhanced)
│   ├── projectRoutes.js
│   └── taskRoutes.js
├── middleware/
│   └── authMiddleware.js
├── utils/
│   └── emailService.js (NEW)
└── server.js (Updated with new routes)

frontend/
├── pages/
│   ├── Teams.jsx (NEW)
│   ├── TeamDetail.jsx (NEW)
│   ├── Dashboard.jsx
│   ├── Project.jsx
│   └── TaskBoard.jsx
├── components/
│   ├── TeamMembers.jsx (NEW)
│   ├── NotificationCenter.jsx (NEW)
│   ├── Navbar.jsx (Compatible with notifications)
│   ├── Sidebar.jsx (Updated with Teams link)
│   └── ... other components
└── App.jsx (Updated with new routes)
```

## New Features Implementation

### 1. Team Management

#### Database Models
- **Team Model**: Stores team info, members with roles, projects, and settings
- **TeamInvite Model**: Manages team invitations with expiry and tokens

#### API Endpoints
Team CRUD operations:
- `POST /teams` - Create team
- `GET /teams` - List user's teams
- `GET /teams/:id` - Get team details
- `PUT /teams/:id` - Update team
- `DELETE /teams/:id` - Delete team

Team member management:
- `POST /teams/:id/members` - Add member
- `DELETE /teams/:id/members/:memberId` - Remove member
- `PUT /teams/:id/members/:memberId` - Update member role

#### Frontend Components
- **Teams.jsx**: List all teams, create new team
- **TeamDetail.jsx**: View team info and manage members
- **TeamMembers.jsx**: Component for managing team members and sending invites

#### Key Features
- Multi-user teams with role-based access (owner, admin, member)
- Member invite system with email
- Automatic addition to team when accepting invite
- Team statistics (members count, projects count)

### 2. Member & Permission Management

#### Member Roles
Each team member can have roles:
- **Owner**: Can delete team, manage all members and settings
- **Admin**: Can add/remove members, update member roles
- **Member**: Can view and participate in team projects

#### Project Member Roles
- **Owner**: Full control of project
- **Admin**: Manage members and settings
- **Member**: Can create/edit tasks
- **Viewer**: Read-only access

#### Features
- Add members directly to projects
- Change member roles
- Remove members with authorization checks
- Role-based permission enforcement

### 3. Invitation System

#### Team Invites
- Send invitations to email addresses
- Token-based invitation links (7-day expiry)
- Accept/reject invitations
- Automatic user addition to team on acceptance
- Notification to team owner when invite accepted

#### Project Invites
- Similar to team invites
- Add members to specific projects
- Independent of team membership

#### Implementation
- `inviteController.js`: Handles invite logic
- Token generation using crypto
- Expiry validation
- Email notifications using nodemailer

### 4. Notification System

#### Database Schema
Enhanced Notification model with:
- Recipient and sender
- Multiple notification types (task_assigned, comment_mentioned, team_invited, etc.)
- Read/unread status with timestamps
- Email tracking
- Flexible metadata for custom data

#### Notification Types
- Task assigned
- Task completed
- Comment mentioned
- Project invited
- Team invited
- Member added
- Task commented
- Task updated
- Project updated

#### Features
- Get unread notifications count
- Mark notifications as read (single or all)
- Delete notifications
- Notification preferences per user
- Email notification support (with template system)

#### Frontend
- **NotificationCenter.jsx**: Sliding panel with all notifications
- Real-time updates every 30 seconds
- Quick actions (mark read, delete)
- Icons and colors for different notification types
- Click to navigate to related content

### 5. Email Notification Service

#### Email Service (`utils/emailService.js`)
- Uses nodemailer for email sending
- Pre-defined templates for common notifications
- Graceful failure handling
- Batch email support

#### Email Templates
1. Task Assignment
2. Team Invitation
3. Project Invitation
4. Comment Mention
5. Member Added to Team
6. Daily Digest

#### Configuration
Environment variables:
```
EMAIL_SERVICE=gmail
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
```

Gmail setup:
1. Enable 2-factor authentication
2. Generate app-specific password
3. Use app password in EMAIL_PASS

### 6. User Preferences

#### Notification Preferences
Each user can configure:
- Email on task assigned
- Email on comment mention
- Email on project update
- Daily email digest
- In-app notifications toggle

#### Storage
Stored in User model as `notificationPreferences` object

#### API
- `GET /notifications/preferences` - Get user preferences
- `PUT /notifications/preferences` - Update preferences

## Frontend Integration

### New Routes
```javascript
/teams                  // Team listing page
/team/:id              // Team detail page
```

### Updated Components
- **Navbar.jsx**: Notification bell already integrated, shows unread count
- **Sidebar.jsx**: Added Teams link to navigation

### New Components
1. **Teams.jsx**: Main teams management page
2. **TeamDetail.jsx**: Individual team page with members
3. **TeamMembers.jsx**: Reusable member management component
4. **NotificationCenter.jsx**: Global notification panel

### Integration Points
- Notification bell in navbar opens NotificationCenter
- Teams link in sidebar navigates to Teams page
- All API calls use existing token from localStorage
- Toast notifications for user feedback

## Data Flow Examples

### Creating a Team
```
1. User clicks "Create Team" button
2. Modal opens with form (Teams.jsx)
3. Form submission sends POST /teams
4. Server creates team with user as owner
5. Team added to user's teams array
6. Frontend updates team list
7. Toast notification shows success
```

### Inviting Member to Team
```
1. Click "Invite Member" in TeamMembers.jsx
2. Modal opens, user enters email
3. POST /invites/team/:teamId with email
4. Server generates invite token
5. If user exists, create notification
6. Invited user sees notification
7. User accepts invite (POST /invites/team/:inviteId/accept)
8. User added to team automatically
9. Team owner gets notification
```

### Managing Notifications
```
1. User clicks notification bell
2. NotificationCenter opens (GET /notifications)
3. Shows all notifications with unread count
4. User can:
   - Click to mark read and navigate
   - Delete individual notification
   - Mark all as read
   - Clear all notifications
5. Auto-refreshes every 30 seconds
```

## Security Features

### Authentication
- JWT token-based authentication
- Tokens required for all protected endpoints
- Token stored securely in localStorage

### Authorization
- User can only access teams they're member of
- User can only invite to projects they own/admin
- Cannot remove team owner
- Cannot delete project when removing owner
- Role-based permission checks on all operations

### Data Validation
- Email format validation
- Required field validation
- MongoDB ObjectID validation
- Input sanitization

### Token Security
- Invite tokens generated using crypto
- Tokens expire after 7 days
- One-time use tokens (status changes to accepted/expired)
- Secure transmission via HTTPS in production

## Testing the Features

### Test Case: Team Creation & Member Invitation
```bash
# 1. Register two users
POST /auth/register
{
  "name": "User 1",
  "email": "user1@example.com",
  "password": "pass123"
}

# 2. Create team (User 1)
POST /teams
Headers: Authorization: Bearer {token1}
{
  "name": "Dev Team",
  "description": "Development"
}

# 3. Send invite (User 1)
POST /invites/team/{teamId}
{
  "email": "user2@example.com",
  "role": "member"
}

# 4. Check invites (User 2)
GET /invites/team
Headers: Authorization: Bearer {token2}

# 5. Accept invite (User 2)
POST /invites/team/{inviteId}/accept
{
  "token": "invite_token"
}

# 6. Verify membership (User 1)
GET /teams/{teamId}
Headers: Authorization: Bearer {token1}
# Should show User 2 in members
```

### Test Case: Notifications
```bash
# 1. Assign task to user (User 1)
PUT /tasks/{taskId}
{
  "assignedTo": "{userId2}"
}

# 2. Check notifications (User 2)
GET /notifications
Headers: Authorization: Bearer {token2}
# Should show task_assigned notification

# 3. Mark as read
PUT /notifications/{notificationId}/read

# 4. Check unread count
GET /notifications/unread/count
# Should be 0
```

## Deployment Considerations

### Environment Setup
```bash
# .env file
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/dbname
JWT_SECRET=your-secure-secret-key
PORT=5000
EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
NODE_ENV=production
```

### Database Indexes
Create these indexes for performance:
```javascript
// User
db.users.createIndex({ email: 1 })

// Team
db.teams.createIndex({ owner: 1 })
db.teams.createIndex({ "members.user": 1 })

// TeamInvite
db.teaminvites.createIndex({ team: 1 })
db.teaminvites.createIndex({ email: 1 })
db.teaminvites.createIndex({ inviteToken: 1 })

// Project
db.projects.createIndex({ owner: 1 })
db.projects.createIndex({ "members.user": 1 })

// Notification
db.notifications.createIndex({ recipient: 1 })
db.notifications.createIndex({ recipient: 1, isRead: 1 })

// Task
db.tasks.createIndex({ project: 1 })
db.tasks.createIndex({ assignedTo: 1 })
```

### Scalability
- Use MongoDB Atlas for managed database
- Implement caching with Redis for frequently accessed data
- Use CDN for static frontend assets
- Consider queue system (Bull/BullMQ) for async email sending
- Implement rate limiting on invitation endpoints

## Troubleshooting

### Common Issues

**Issue**: Invite not received
- Check EMAIL_USER and EMAIL_PASS are correct
- Verify Gmail app password (if using Gmail)
- Check email is not spam folder
- Verify USER email in database

**Issue**: Member not added to team after accepting invite
- Check invite token is valid
- Verify invite hasn't expired (7 days)
- Check user exists in database
- Check authorization on endpoint

**Issue**: Notifications not showing
- Verify recipient field is correct ObjectID
- Check notification was created (check database)
- Verify user token is valid
- Check browser console for API errors

**Issue**: Can't access team page
- Verify user is team member
- Check team exists (MongoDB)
- Verify team ID is correct ObjectID format
- Check authorization in teamController.js

## Next Steps

### Future Enhancements
1. **Real-time Updates**: Implement Socket.io for instant notifications
2. **Advanced Analytics**: Add dashboard with team/project metrics
3. **Bulk Invites**: Import multiple emails for invitations
4. **Custom Roles**: Allow creating custom team roles
5. **Activity Log**: Track all team and project actions
6. **Audit Trail**: Compliance and security auditing
7. **Single Sign-On**: OAuth2 integration (Google, GitHub)
8. **Mobile App**: React Native mobile application
9. **Email Digests**: Scheduled daily/weekly summaries
10. **Webhooks**: Send events to external systems
