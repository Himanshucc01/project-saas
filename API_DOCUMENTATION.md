# Project Management Tool - API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer {token}
```

## Endpoints Overview

### Authentication (`/auth`)
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user
- `GET /auth/me` - Get current user (Protected)

### Projects (`/projects`)
- `POST /projects` - Create project (Protected)
- `GET /projects` - Get all projects (Protected)
- `GET /projects/:id` - Get project by ID (Protected)
- `PUT /projects/:id` - Update project (Protected)
- `DELETE /projects/:id` - Delete project (Protected)

### Project Members (`/projects/:projectId/members`)
- `GET /projects/:projectId/members` - Get project members (Protected)
- `POST /projects/:projectId/members` - Add member to project (Protected)
- `DELETE /projects/:projectId/members/:memberId` - Remove member (Protected)
- `PUT /projects/:projectId/members/:memberId` - Update member role (Protected)

### Tasks (`/tasks`)
- `POST /tasks` - Create task (Protected)
- `GET /tasks/project/:projectId` - Get tasks by project (Protected)
- `GET /tasks/:id` - Get task by ID (Protected)
- `PUT /tasks/:id` - Update task (Protected)
- `DELETE /tasks/:id` - Delete task (Protected)

### Teams (`/teams`)
- `POST /teams` - Create team (Protected)
- `GET /teams` - Get all teams (Protected)
- `GET /teams/:id` - Get team by ID (Protected)
- `PUT /teams/:id` - Update team (Protected)
- `DELETE /teams/:id` - Delete team (Protected)
- `POST /teams/:id/members` - Add team member (Protected)
- `DELETE /teams/:id/members/:memberId` - Remove member (Protected)
- `PUT /teams/:id/members/:memberId` - Update member role (Protected)

### Invites (`/invites`)
- `POST /invites/team/:teamId` - Send team invite (Protected)
- `GET /invites/team` - Get team invites (Protected)
- `POST /invites/team/:inviteId/accept` - Accept team invite (Protected)
- `POST /invites/team/:inviteId/reject` - Reject team invite (Protected)
- `POST /invites/project/:projectId` - Send project invite (Protected)
- `POST /invites/project/:inviteId/accept` - Accept project invite (Protected)

### Notifications (`/notifications`)
- `GET /notifications` - Get all notifications (Protected)
- `GET /notifications/unread/count` - Get unread count (Protected)
- `GET /notifications/preferences` - Get preferences (Protected)
- `PUT /notifications/:id/read` - Mark as read (Protected)
- `PUT /notifications/read/all` - Mark all as read (Protected)
- `PUT /notifications/preferences` - Update preferences (Protected)
- `DELETE /notifications/:id` - Delete notification (Protected)
- `DELETE /notifications` - Delete all notifications (Protected)

## Authentication Endpoints

### Register
```http
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}

Response:
{
  "_id": "user_id",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "member",
  "token": "jwt_token"
}
```

### Login
```http
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}

Response:
{
  "_id": "user_id",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "member",
  "token": "jwt_token"
}
```

### Get Current User
```http
GET /auth/me
Authorization: Bearer {token}

Response:
{
  "_id": "user_id",
  "name": "John Doe",
  "email": "john@example.com",
  "teams": ["team_id_1", "team_id_2"],
  "notificationPreferences": {
    "emailOnTaskAssigned": true,
    "emailOnCommentMention": true,
    "emailOnProjectUpdate": false,
    "emailDaily": false,
    "inAppNotifications": true
  }
}
```

## Teams Endpoints

### Create Team
```http
POST /teams
Authorization: Bearer {token}
Content-Type: application/json

{
  "name": "Development Team",
  "description": "Our dev team"
}

Response:
{
  "_id": "team_id",
  "name": "Development Team",
  "description": "Our dev team",
  "owner": { "_id": "user_id", "name": "John Doe", "email": "john@example.com" },
  "members": [
    {
      "user": { "_id": "user_id", "name": "John Doe" },
      "role": "owner",
      "joinedAt": "2024-01-01T00:00:00Z"
    }
  ],
  "projects": [],
  "settings": {
    "isPublic": false,
    "allowMemberInvites": true
  }
}
```

### Get All Teams
```http
GET /teams
Authorization: Bearer {token}

Response: Array of teams
```

### Get Team by ID
```http
GET /teams/:id
Authorization: Bearer {token}

Response: Team object with members and projects populated
```

### Update Team
```http
PUT /teams/:id
Authorization: Bearer {token}
Content-Type: application/json

{
  "name": "Updated Team Name",
  "description": "Updated description",
  "settings": {
    "isPublic": true
  }
}
```

### Delete Team
```http
DELETE /teams/:id
Authorization: Bearer {token}

Response: { "message": "Team deleted successfully" }
```

### Add Team Member
```http
POST /teams/:id/members
Authorization: Bearer {token}
Content-Type: application/json

{
  "userId": "user_id",
  "role": "member" // or "admin"
}

Response: Updated team object
```

### Remove Team Member
```http
DELETE /teams/:id/members/:memberId
Authorization: Bearer {token}

Response: Updated team object
```

### Update Member Role
```http
PUT /teams/:id/members/:memberId
Authorization: Bearer {token}
Content-Type: application/json

{
  "role": "admin" // or "member"
}

Response: Updated team object
```

## Invites Endpoints

### Send Team Invite
```http
POST /invites/team/:teamId
Authorization: Bearer {token}
Content-Type: application/json

{
  "email": "newuser@example.com",
  "role": "member" // or "admin"
}

Response:
{
  "message": "Invite sent successfully",
  "invite": {
    "_id": "invite_id",
    "team": "team_id",
    "email": "newuser@example.com",
    "role": "member",
    "status": "pending",
    "expiresAt": "2024-01-08T00:00:00Z",
    "inviteToken": "token_string"
  }
}
```

### Get Pending Team Invites
```http
GET /invites/team
Authorization: Bearer {token}

Response: Array of pending invites for current user's email
```

### Accept Team Invite
```http
POST /invites/team/:inviteId/accept
Authorization: Bearer {token}
Content-Type: application/json

{
  "token": "invite_token"
}

Response: { "message": "Invite accepted successfully", "team": {...} }
```

### Reject Team Invite
```http
POST /invites/team/:inviteId/reject
Authorization: Bearer {token}

Response: { "message": "Invite rejected" }
```

### Send Project Invite
```http
POST /invites/project/:projectId
Authorization: Bearer {token}
Content-Type: application/json

{
  "email": "newuser@example.com",
  "role": "member"
}

Response: Similar to team invite response
```

### Accept Project Invite
```http
POST /invites/project/:inviteId/accept
Authorization: Bearer {token}
Content-Type: application/json

{
  "token": "invite_token"
}

Response: { "message": "Invite accepted successfully", "project": {...} }
```

## Notifications Endpoints

### Get Notifications
```http
GET /notifications
Authorization: Bearer {token}

Query parameters:
- unreadOnly=true (optional) - Get only unread notifications

Response: Array of notifications
```

### Get Unread Count
```http
GET /notifications/unread/count
Authorization: Bearer {token}

Response: { "unreadCount": 5 }
```

### Mark as Read
```http
PUT /notifications/:id/read
Authorization: Bearer {token}

Response: Updated notification object
```

### Mark All as Read
```http
PUT /notifications/read/all
Authorization: Bearer {token}

Response: { "message": "All notifications marked as read" }
```

### Delete Notification
```http
DELETE /notifications/:id
Authorization: Bearer {token}

Response: { "message": "Notification deleted" }
```

### Delete All Notifications
```http
DELETE /notifications
Authorization: Bearer {token}

Response: { "message": "All notifications deleted" }
```

### Get Notification Preferences
```http
GET /notifications/preferences
Authorization: Bearer {token}

Response:
{
  "emailOnTaskAssigned": true,
  "emailOnCommentMention": true,
  "emailOnProjectUpdate": false,
  "emailDaily": false,
  "inAppNotifications": true
}
```

### Update Notification Preferences
```http
PUT /notifications/preferences
Authorization: Bearer {token}
Content-Type: application/json

{
  "notificationPreferences": {
    "emailOnTaskAssigned": false,
    "emailDaily": true
  }
}

Response:
{
  "message": "Notification preferences updated",
  "preferences": { ... }
}
```

## Error Responses

All error responses follow this format:
```json
{
  "message": "Error description"
}
```

Common HTTP status codes:
- `400` - Bad Request (missing required fields, invalid data)
- `401` - Unauthorized (invalid or missing token)
- `403` - Forbidden (permission denied)
- `404` - Not Found (resource doesn't exist)
- `500` - Server Error

## WebSocket Events (Socket.io)

Real-time events emitted from server:
- `taskCreated` - New task created
- `taskUpdated` - Task updated
- `taskDeleted` - Task deleted
- `projectUpdated` - Project updated
- `teamUpdated` - Team updated
- `notificationCreated` - New notification

## Environment Variables

Backend requires:
```
MONGODB_URI=mongodb://...
JWT_SECRET=your_jwt_secret
PORT=5000
EMAIL_SERVICE=gmail
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
```

Frontend uses:
```
API_BASE_URL=http://localhost:5000/api
```
