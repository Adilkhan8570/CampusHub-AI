import { Router } from "express";
import {
  registerUser,
  loginUser,
  logoutUser,
  refreshAccessToken,
  forgotPassword,
  resetPassword,
  verifyEmail,
  getCurrentUser,
  uploadProfilePicture,
} from "../controllers/auth.controller.js";

import { verifyJWT } from "../middlewares/auth.middleware.js";
import { uploadAvatar } from "../middlewares/upload.middleware.js";

import {
  validate,
  registerSchema,
  loginSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
} from "../validators/auth.validator.js";

const router = Router();

/* =========================
        Public Routes
========================= */

router.post(
  "/register",
  validate(registerSchema),
  registerUser
);

router.post(
  "/login",
  validate(loginSchema),
  loginUser
);

router.post(
  "/refresh-token",
  refreshAccessToken
);

router.post(
  "/forgot-password",
  validate(forgotPasswordSchema),
  forgotPassword
);

router.post(
  "/reset-password",
  validate(resetPasswordSchema),
  resetPassword
);

router.get(
  "/verify-email/:token",
  verifyEmail
);

/* =========================
       Protected Routes
========================= */

router.get(
  "/me",
  verifyJWT,
  getCurrentUser
);

router.post(
  "/logout",
  verifyJWT,
  logoutUser
);

/* =========================
     Profile Picture Upload
========================= */

router.patch(
  "/upload-avatar",
  verifyJWT,
  uploadAvatar,
  uploadProfilePicture
);

export default router;