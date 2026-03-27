const express = require("express");
const router = express.Router();

const {
  getNotifications,
  getUnreadCount,
  markAsRead,
  markAllAsRead,
  deleteNotification,
  deleteAllNotifications,
  updateNotificationPreferences,
  getNotificationPreferences,
} = require("../controllers/notificationController");

const { protect } = require("../middleware/authMiddleware");

// Get All Notifications
// GET /api/notifications
router.get("/", protect, getNotifications);

// Get Unread Count
// GET /api/notifications/unread/count
router.get("/unread/count", protect, getUnreadCount);

// Get Notification Preferences
// GET /api/notifications/preferences
router.get("/preferences", protect, getNotificationPreferences);

// Mark as Read
// PUT /api/notifications/:id/read
router.put("/:id/read", protect, markAsRead);

// Mark All as Read
// PUT /api/notifications/read/all
router.put("/read/all", protect, markAllAsRead);

// Update Preferences
// PUT /api/notifications/preferences
router.put("/preferences", protect, updateNotificationPreferences);

// Delete Notification
// DELETE /api/notifications/:id
router.delete("/:id", protect, deleteNotification);

// Delete All Notifications
// DELETE /api/notifications
router.delete("/", protect, deleteAllNotifications);

module.exports = router;
