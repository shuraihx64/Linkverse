import express from "express";
import protectRoute from "../middleware/protectRoute.js";
import { deleteNotification, fetchNotifications } from "../controllers/notification.controller.js";

const notificationsRoutes = express.Router();

notificationsRoutes.get("/fetch", protectRoute, fetchNotifications);
notificationsRoutes.delete("/delete/:notificationId", protectRoute, deleteNotification);

export default notificationsRoutes;
