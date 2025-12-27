import Notification from "../models/notification.model.js";

const fetchNotifications = async (req, res) => {
  try {
    const _id = req.user._id;
    if (!_id) res.status(401).json({ error: "Unauthorized" });
    const notifications = await Notification.find({ to: _id }).sort({ createdAt: -1 }).populate("from", "username profileImg -_id");
    res.status(200).json(notifications);
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
};

const deleteNotification = async (req, res) => {
  try {
    const _id = req.user._id;
    if (!_id) res.status(401).json({ error: "Unauthorized" });
    const { notificationId } = req.body;
    const result = await Notification.findByIdAndDelete(notificationId);
    if (!result) res.status(404).json({ error: "Unable to delete notification" });
    res.status(200).json({ message: "Notification deleted" });
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
};

export { fetchNotifications, deleteNotification };
