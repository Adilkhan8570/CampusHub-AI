import { Router } from "express";

import {
  getMyProfile,
  updateProfile,
  uploadProfilePicture,
  changePassword,
} from "../controllers/user.controller.js";

import { verifyJWT } from "../middlewares/auth.middleware.js";
import { uploadAvatar } from "../middlewares/upload.middleware.js";

const router = Router();
router.put(
  "/change-password",
  verifyJWT,
  changePassword
);
/* ==========================
        Profile APIs
========================== */

// Get Logged In User Profile
router.get("/me", verifyJWT, getMyProfile);

// Update Profile
router.put("/update", verifyJWT, updateProfile);

// Upload Profile Picture
router.post(
  "/upload-avatar",
  verifyJWT,
  uploadAvatar,
  uploadProfilePicture
);
router.get("/me", verifyJWT, getMyProfile);
router.put("/update", verifyJWT, updateProfile);
router.post("/upload-avatar", verifyJWT, uploadAvatar, uploadProfilePicture);

export default router;