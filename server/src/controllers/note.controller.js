import fs from "fs";
import path from "path";

import Note from "../models/Note.model.js";

import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import asyncHandler from "../utils/asyncHandler.js";

import {
  uploadOnCloudinary,
  deleteFromCloudinary,
} from "../utils/cloudinary.js";

import {
  createNotification,
} from "./notification.controller.js";

/* =====================================================
                    File Types
===================================================== */

const extToType = {
  ".pdf": "pdf",
  ".doc": "docx",
  ".docx": "docx",
  ".ppt": "ppt",
  ".pptx": "pptx",
};

/* =====================================================
                    Upload Note
===================================================== */

export const uploadNote = asyncHandler(async (req, res) => {
  if (!req.file) {
    throw new ApiError(400, "A file is required");
  }

  console.log("========== MULTER FILE ==========");
  console.log(req.file);
  console.log("================================");

  console.log("Local File Path:", req.file.path);
  console.log(
    "Local File Exists:",
    fs.existsSync(req.file.path)
  );

  const {
    title,
    description,
    subject,
    department,
    semester,
    tags,
  } = req.body;

  const ext = path
    .extname(req.file.originalname)
    .toLowerCase();

  const uploadedFile = await uploadOnCloudinary(
    req.file.path
  );

  console.log("========== CLOUDINARY RESPONSE ==========");
  console.log(uploadedFile);
  console.log("=========================================");

  if (!uploadedFile) {
    throw new ApiError(500, "File upload failed");
  }

  const note = await Note.create({
    title,
    description,
    subject,
    department,
    semester,

    fileUrl: uploadedFile.secure_url,

    cloudinaryPublicId:
      uploadedFile.public_id,

    originalFileName:
      req.file.originalname,

    fileType: extToType[ext],

    fileSizeKB: Math.round(
      req.file.size / 1024
    ),

    uploadedBy: req.user._id,

    tags: tags
      ? tags
          .split(",")
          .map((tag) => tag.trim())
      : [],
  });

  return res.status(201).json(
    new ApiResponse(
      201,
      note,
      "Note uploaded successfully"
    )
  );
});

/* =====================================================
                    Get All Notes
===================================================== */

export const getNotes = asyncHandler(async (req, res) => {
  const {
    search,
    department,
    semester,
    subject,
    page = 1,
    limit = 12,
    sort = "-createdAt",
  } = req.query;

  const filter = {};

  if (department) {
    filter.department = department;
  }

  if (semester) {
    filter.semester = Number(semester);
  }

  if (subject) {
    filter.subject = subject;
  }

  if (search) {
    filter.$text = {
      $search: search,
    };
  }

  const skip =
    (Number(page) - 1) * Number(limit);

  const [notes, total] =
    await Promise.all([
      Note.find(filter)
        .populate(
          "uploadedBy",
          "name avatarUrl role"
        )
        .sort(sort)
        .skip(skip)
        .limit(Number(limit)),

      Note.countDocuments(filter),
    ]);
      return res.status(200).json(
    new ApiResponse(
      200,
      {
        notes,
        pagination: {
          total,
          page: Number(page),
          pages: Math.ceil(
            total / Number(limit)
          ),
        },
      },
      "Notes fetched successfully"
    )
  );
});

/* =====================================================
                  Get Single Note
===================================================== */

export const getNoteById = asyncHandler(async (req, res) => {
  const note = await Note.findById(req.params.id)
    .populate(
      "uploadedBy",
      "name avatarUrl role"
    )
    .populate(
      "comments.user",
      "name avatarUrl"
    );

  if (!note) {
    throw new ApiError(
      404,
      "Note not found"
    );
  }

  return res.status(200).json(
    new ApiResponse(
      200,
      note,
      "Note fetched successfully"
    )
  );
});

/* =====================================================
                  Download Note
===================================================== */

export const downloadNote = asyncHandler(async (req, res) => {
  const note = await Note.findById(req.params.id);

  if (!note) {
    throw new ApiError(
      404,
      "Note not found"
    );
  }

  note.downloads += 1;

  await note.save({
    validateBeforeSave: false,
  });
  if (
  index === -1 &&
  note.uploadedBy.toString() !==
    req.user._id.toString()
) {
  await createNotification(
    note.uploadedBy,
    req.user._id,
    "New Like ❤️",
    `${req.user.name} liked your note "${note.title}"`,
    "like",
    `/notes/${note._id}`
  );
}

  return res.redirect(note.fileUrl);
});

/* =====================================================
                    Toggle Like
===================================================== */

export const toggleLike = asyncHandler(async (req, res) => {
  const note = await Note.findById(req.params.id);

  if (!note) {
    throw new ApiError(
      404,
      "Note not found"
    );
  }

  const index = note.likes.findIndex(
    (userId) =>
      userId.toString() ===
      req.user._id.toString()
  );

  if (index === -1) {
    note.likes.push(req.user._id);
  } else {
    note.likes.splice(index, 1);
  }

  await note.save({
    validateBeforeSave: false,
  });

  return res.status(200).json(
    new ApiResponse(
      200,
      {
        liked: index === -1,
        likes: note.likes.length,
        noteId: note._id,
      },
      "Like updated successfully"
    )
  );
});
/* =====================================================
                Toggle Bookmark
===================================================== */

export const toggleBookmark = asyncHandler(async (req, res) => {
  const note = await Note.findById(req.params.id);

  if (!note) {
    throw new ApiError(
      404,
      "Note not found"
    );
  }

  const index = note.bookmarks.findIndex(
    (userId) =>
      userId.toString() ===
      req.user._id.toString()
  );

  if (index === -1) {
    note.bookmarks.push(req.user._id);
  } else {
    note.bookmarks.splice(index, 1);
  }

  await note.save({
    validateBeforeSave: false,
  });

  return res.status(200).json(
    new ApiResponse(
      200,
      {
        bookmarked: index === -1,
        bookmarks: note.bookmarks.length,
        noteId: note._id,
      },
      "Bookmark updated successfully"
    )
  );
});

/* =====================================================
                Get My Bookmarks
===================================================== */

export const getMyBookmarks = asyncHandler(async (req, res) => {
  const notes = await Note.find({
    bookmarks: req.user._id,
  })
    .populate(
      "uploadedBy",
      "name avatarUrl role"
    )
    .sort("-createdAt");

  return res.status(200).json(
    new ApiResponse(
      200,
      notes,
      "Bookmarks fetched successfully"
    )
  );
});

/* =====================================================
                    Add Comment
===================================================== */

export const addComment = asyncHandler(async (req, res) => {
  const { text } = req.body;

  if (!text || !text.trim()) {
    throw new ApiError(
      400,
      "Comment text is required"
    );
  }

  const note = await Note.findById(req.params.id);

  if (!note) {
    throw new ApiError(
      404,
      "Note not found"
    );
  }

  note.comments.push({
    user: req.user._id,
    text: text.trim(),
  });

  await note.save();

  await note.populate(
    "comments.user",
    "name avatarUrl"
  );

  return res.status(201).json(
    new ApiResponse(
      201,
      note.comments[note.comments.length - 1],
      "Comment added successfully"
    )
  );
});
/* =====================================================
                    Delete Note
===================================================== */

export const deleteNote = asyncHandler(async (req, res) => {
  const note = await Note.findById(req.params.id);

  if (!note) {
    throw new ApiError(
      404,
      "Note not found"
    );
  }

  const isOwner =
    note.uploadedBy.toString() ===
    req.user._id.toString();

  const isPrivileged = [
    "admin",
    "superadmin",
  ].includes(req.user.role);

  if (!isOwner && !isPrivileged) {
    throw new ApiError(
      403,
      "Not authorized to delete this note"
    );
  }

  if (note.cloudinaryPublicId) {
    await deleteFromCloudinary(
      note.cloudinaryPublicId
    );
  }

  await note.deleteOne();

  return res.status(200).json(
    new ApiResponse(
      200,
      {},
      "Note deleted successfully"
    )
  );
});