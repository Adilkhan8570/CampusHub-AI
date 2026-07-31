import { Router } from "express";

import {
  uploadNote,
  getNotes,
  getNoteById,
  downloadNote,
  toggleLike,
  toggleBookmark,
  getMyBookmarks,
  addComment,
  deleteNote,
} from "../controllers/note.controller.js";

import { verifyJWT } from "../middlewares/auth.middleware.js";
import { uploadNoteFile } from "../middlewares/upload.middleware.js";

const router = Router();

/* ==========================================
                Public Routes
========================================== */

router.get("/", getNotes);

router.get("/:id", getNoteById);

router.get("/:id/download", downloadNote);

/* ==========================================
              Protected Routes
========================================== */

router.post(
  "/",
  verifyJWT,
  uploadNoteFile,
  uploadNote
);
router.get(
  "/bookmarks/me",
  verifyJWT,
  getMyBookmarks
);

router.post(
  "/:id/like",
  verifyJWT,
  toggleLike
);

router.post(
  "/:id/bookmark",
  verifyJWT,
  toggleBookmark
);

router.post(
  "/:id/comments",
  verifyJWT,
  addComment
);

router.delete(
  "/:id",
  verifyJWT,
  deleteNote
);

export default router;
