import Notification from "../models/notification.model.js";

const fetchNotifications = async (req, res) => {
  try {
    const _id = req.user._id;
    if (!_id) res.status(401).json({ error: "Unauthorized" });
    const notifications = await Notification.find({ to: _id, read: false }).sort({ createdAt: -1 }).populate("from", "username profileImg");
    res.status(200).json(notifications);
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
};

const deleteNotification = async (req, res) => {
  try {
    const _id = req.user._id;
    if (!_id) res.status(401).json({ error: "Unauthorized" });
    const notificationId = req.params.notificationId;
    await Notification.findByIdAndDelete(notificationId);
    res.status(200).json({ message: "Notification delleted" });
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
};

export { fetchNotifications, deleteNotification };
