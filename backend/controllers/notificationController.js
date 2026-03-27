const Notification = require("../models/Notification");
const User = require("../models/User");

// @desc Get all notifications for current user
// @route GET /api/notifications
// @access Protected
const getNotifications = async (req, res) => {
  try {
    const { unreadOnly } = req.query;
    const filter = { recipient: req.user._id };

    if (unreadOnly === "true") {
      filter.isRead = false;
    }

    const notifications = await Notification.find(filter)
      .populate("sender", "name email avatar")
      .sort({ createdAt: -1 })
      .limit(50);

    res.json(notifications);
  } catch (error) {
    console.error("Get notifications error:", error);
    res.status(500).json({ message: error.message || "Failed to get notifications" });
  }
};

// @desc Get unread notification count
// @route GET /api/notifications/unread/count
// @access Protected
const getUnreadCount = async (req, res) => {
  try {
    const count = await Notification.countDocuments({
      recipient: req.user._id,
      isRead: false,
    });

    res.json({ unreadCount: count });
  } catch (error) {
    console.error("Get unread count error:", error);
    res.status(500).json({ message: error.message || "Failed to get unread count" });
  }
};

// @desc Mark notification as read
// @route PUT /api/notifications/:id/read
// @access Protected
const markAsRead = async (req, res) => {
  try {
    const notification = await Notification.findById(req.params.id);

    if (!notification) {
      return res.status(404).json({ message: "Notification not found" });
    }

    if (notification.recipient.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "You don't have permission to update this notification" });
    }

    notification.isRead = true;
    notification.readAt = new Date();
    await notification.save();

    res.json(notification);
  } catch (error) {
    console.error("Mark as read error:", error);
    res.status(500).json({ message: error.message || "Failed to update notification" });
  }
};

// @desc Mark all notifications as read
// @route PUT /api/notifications/read/all
// @access Protected
const markAllAsRead = async (req, res) => {
  try {
    await Notification.updateMany(
      { recipient: req.user._id, isRead: false },
      { isRead: true, readAt: new Date() }
    );

    res.json({ message: "All notifications marked as read" });
  } catch (error) {
    console.error("Mark all as read error:", error);
    res.status(500).json({ message: error.message || "Failed to update notifications" });
  }
};

// @desc Delete notification
// @route DELETE /api/notifications/:id
// @access Protected
const deleteNotification = async (req, res) => {
  try {
    const notification = await Notification.findById(req.params.id);

    if (!notification) {
      return res.status(404).json({ message: "Notification not found" });
    }

    if (notification.recipient.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "You don't have permission to delete this notification" });
    }

    await notification.deleteOne();

    res.json({ message: "Notification deleted" });
  } catch (error) {
    console.error("Delete notification error:", error);
    res.status(500).json({ message: error.message || "Failed to delete notification" });
  }
};

// @desc Delete all notifications
// @route DELETE /api/notifications
// @access Protected
const deleteAllNotifications = async (req, res) => {
  try {
    await Notification.deleteMany({ recipient: req.user._id });

    res.json({ message: "All notifications deleted" });
  } catch (error) {
    console.error("Delete all notifications error:", error);
    res.status(500).json({ message: error.message || "Failed to delete notifications" });
  }
};

// @desc Update notification preferences
// @route PUT /api/notifications/preferences
// @access Protected
const updateNotificationPreferences = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    const { notificationPreferences } = req.body;

    if (notificationPreferences) {
      user.notificationPreferences = {
        ...user.notificationPreferences,
        ...notificationPreferences,
      };
    }

    await user.save();

    res.json({
      message: "Notification preferences updated",
      preferences: user.notificationPreferences,
    });
  } catch (error) {
    console.error("Update preferences error:", error);
    res.status(500).json({ message: error.message || "Failed to update preferences" });
  }
};

// @desc Get notification preferences
// @route GET /api/notifications/preferences
// @access Protected
const getNotificationPreferences = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    res.json(user.notificationPreferences);
  } catch (error) {
    console.error("Get preferences error:", error);
    res.status(500).json({ message: error.message || "Failed to get preferences" });
  }
};

module.exports = {
  getNotifications,
  getUnreadCount,
  markAsRead,
  markAllAsRead,
  deleteNotification,
  deleteAllNotifications,
  updateNotificationPreferences,
  getNotificationPreferences,
};
