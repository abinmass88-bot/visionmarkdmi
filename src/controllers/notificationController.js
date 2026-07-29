const Notification = require("../models/Notification");
const ApiError = require("../utils/apiError");
const ApiResponse = require("../utils/apiResponse");
const asyncHandler = require("../utils/asyncHandler");

const getUserNotifications = asyncHandler(async (req, res) => {
  const notifications = await Notification.find({ user: req.user._id })
    .sort({ createdAt: -1 })
    .limit(50);

  const unreadCount = await Notification.countDocuments({ user: req.user._id, read: false });

  return res.status(200).json(
    new ApiResponse(200, { notifications, unreadCount }, "Notifications fetched")
  );
});

const markAsRead = asyncHandler(async (req, res) => {
  const notification = await Notification.findById(req.params.id);
  if (!notification) {
    throw new ApiError(404, "Notification not found");
  }

  if (notification.user.toString() !== req.user._id.toString()) {
    throw new ApiError(403, "Not authorized to update this notification");
  }

  notification.read = true;
  await notification.save();

  return res.status(200).json(
    new ApiResponse(200, notification, "Notification marked as read")
  );
});

const markAllAsRead = asyncHandler(async (req, res) => {
  await Notification.updateMany({ user: req.user._id, read: false }, { read: true });

  return res.status(200).json(
    new ApiResponse(200, null, "All notifications marked as read")
  );
});

const deleteNotification = asyncHandler(async (req, res) => {
  const notification = await Notification.findById(req.params.id);
  if (!notification) {
    throw new ApiError(404, "Notification not found");
  }

  if (notification.user.toString() !== req.user._id.toString()) {
    throw new ApiError(403, "Not authorized");
  }

  await Notification.findByIdAndDelete(req.params.id);

  return res.status(200).json(
    new ApiResponse(200, null, "Notification deleted")
  );
});

module.exports = {
  getUserNotifications,
  markAsRead,
  markAllAsRead,
  deleteNotification
};
