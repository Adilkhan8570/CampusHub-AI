import multer from "multer";
import path from "path";
import fs from "fs";
import ApiError from "../utils/ApiError.js";

/* =========================
      Upload Folders
========================= */

const notesDir = "uploads/notes";
const avatarsDir = "uploads/avatars";

if (!fs.existsSync(notesDir)) {
  fs.mkdirSync(notesDir, { recursive: true });
}

if (!fs.existsSync(avatarsDir)) {
  fs.mkdirSync(avatarsDir, { recursive: true });
}

/* =========================
      Storage
========================= */

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    if (file.fieldname === "avatar") {
      cb(null, avatarsDir);
    } else {
      cb(null, notesDir);
    }
  },

  filename: (req, file, cb) => {
    const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;

    cb(
      null,
      `${unique}${path.extname(file.originalname)}`
    );
  },
});

/* =========================
      File Filter
========================= */

const noteTypes = [
  ".pdf",
  ".doc",
  ".docx",
  ".ppt",
  ".pptx",
];

const imageTypes = [
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
];

const fileFilter = (req, file, cb) => {
  const ext = path.extname(file.originalname).toLowerCase();

  if (file.fieldname === "file") {
    if (noteTypes.includes(ext)) {
      return cb(null, true);
    }

    return cb(
      new ApiError(
        400,
        "Only PDF, DOC, DOCX, PPT and PPTX files are allowed."
      )
    );
  }

  if (file.fieldname === "avatar") {
    if (imageTypes.includes(ext)) {
      return cb(null, true);
    }

    return cb(
      new ApiError(
        400,
        "Only JPG, JPEG, PNG and WEBP images are allowed."
      )
    );
  }

  return cb(new ApiError(400, "Invalid file type."));
};

/* =========================
      Multer Upload
========================= */

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 20 * 1024 * 1024, // 20 MB
  },
});

/* =========================
      Note Upload
========================= */

export const uploadNoteFile = upload.single("file");

/* =========================
      Avatar Upload
========================= */

export const uploadAvatar = upload.single("avatar");