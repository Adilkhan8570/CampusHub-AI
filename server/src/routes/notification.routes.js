import { Router } from "express";

import {
  getNotifications,
  getUnreadCount,
  markAsRead,
  markAllAsRead,
  deleteNotification,
  deleteAllNotifications,
} from "../controllers/notification.controller.js";

import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = Router();

router.use(verifyJWT);

/* ==========================================
            Notification Routes
========================================== */

router.get(
  "/",
  getNotifications
);

router.get(
  "/unread-count",
  getUnreadCount
);

router.patch(
  "/:id/read",
  markAsRead
);

router.patch(
  "/read-all",
  markAllAsRead
);

router.delete(
  "/:id",
  deleteNotification
);

router.delete(
  "/",
  deleteAllNotifications
);

export default router;