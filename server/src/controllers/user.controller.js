import User from "../models/User.model.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import asyncHandler from "../utils/asyncHandler.js";
import Note from "../models/Note.model.js";
import bcrypt from "bcryptjs";
import {
  uploadOnCloudinary,
  deleteFromCloudinary,
} from "../utils/cloudinary.js";

/* =====================================================
                GET MY PROFILE
===================================================== */

export const getMyProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id)
    .select("-password -refreshToken");
//

//
  if (!user) {
    throw new ApiError(404, "User not found");
  }
  const notesCount = await Note.countDocuments({
  uploadedBy: req.user._id,
});
//
return res.status(200).json(
  new ApiResponse(
    200,
    {
      ...user.toObject(),

      notesCount,

      profileCompletion:
        user.profileCompletion(),
    },
    "Profile fetched successfully"
  )
);
});

/* =====================================================
                UPDATE PROFILE
===================================================== */

export const updateProfile = asyncHandler(async (req, res) => {
  const {
    name,
    phone,
    department,
    semester,
    rollNumber,

    about,

    skills,
    interests,
    languages,

    github,
    linkedin,
    portfolio,
    leetcode,
    codeforces,
    codechef,
    hackerrank,

    projects,
  } = req.body;

  const user = await User.findById(req.user._id);

  if (!user) {
    throw new ApiError(
      404,
      "User not found"
    );
  }

  /* ===================================
            Basic Information
  =================================== */

  if (name !== undefined) {
    user.name = name.trim();
  }

  if (phone !== undefined) {
    user.phone = phone.trim();
  }

  if (department !== undefined) {
    user.department = department.trim();
  }

  if (semester !== undefined) {
    user.semester = semester;
  }

  if (rollNumber !== undefined) {
    user.rollNumber = rollNumber.trim();
  }

  if (about !== undefined) {
    user.about = about.trim();
  }

  /* ===================================
                Skills
  =================================== */

  if (skills !== undefined) {
    if (Array.isArray(skills)) {
      user.skills = skills
        .map((skill) => skill.trim())
        .filter(Boolean);
    } else {
      user.skills = skills
        .split(",")
        .map((skill) => skill.trim())
        .filter(Boolean);
    }
  }

  /* ===================================
              Interests
  =================================== */

  if (interests !== undefined) {
    if (Array.isArray(interests)) {
      user.interests = interests
        .map((item) => item.trim())
        .filter(Boolean);
    } else {
      user.interests = interests
        .split(",")
                .map((item) => item.trim())
        .filter(Boolean);
    }
  }

  /* ===================================
              Languages
  =================================== */

  if (languages !== undefined) {
    if (Array.isArray(languages)) {
      user.languages = languages
        .map((item) => item.trim())
        .filter(Boolean);
    } else {
      user.languages = languages
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);
    }
  }

  /* ===================================
              Social Links
  =================================== */

  if (github !== undefined) {
    user.socialLinks.github = github.trim();
  }

  if (linkedin !== undefined) {
    user.socialLinks.linkedin =
      linkedin.trim();
  }

  if (portfolio !== undefined) {
    user.socialLinks.portfolio =
      portfolio.trim();
  }

  if (leetcode !== undefined) {
    user.socialLinks.leetcode =
      leetcode.trim();
  }

  if (codeforces !== undefined) {
    user.socialLinks.codeforces =
      codeforces.trim();
  }

  if (codechef !== undefined) {
    user.socialLinks.codechef =
      codechef.trim();
  }

  if (hackerrank !== undefined) {
    user.socialLinks.hackerrank =
      hackerrank.trim();
  }

  /* ===================================
                Projects
  =================================== */

  if (
    projects !== undefined &&
    Array.isArray(projects)
  ) {
    user.projects = projects.map(
      (project) => ({
        title:
          project.title?.trim() || "",

        description:
          project.description?.trim() ||
          "",

        github:
          project.github?.trim() || "",

        liveDemo:
          project.liveDemo?.trim() ||
          "",

        imageUrl:
          project.imageUrl || "",

        imagePublicId:
          project.imagePublicId || "",

        technologies: Array.isArray(
          project.technologies
        )
          ? project.technologies
              .map((tech) =>
                tech.trim()
              )
              .filter(Boolean)
          : [],
      })
    );
  }

  await user.save();

  return res.status(200).json(
    new ApiResponse(
      200,
      {
                ...user.toObject(),

        profileCompletion:
          user.profileCompletion(),
      },
      "Profile updated successfully"
    )
  );
});

/* =====================================================
            UPLOAD PROFILE PICTURE
===================================================== */

export const uploadProfilePicture =
  asyncHandler(async (req, res) => {
    if (!req.file) {
      throw new ApiError(
        400,
        "Profile image is required"
      );
    }

    const user = await User.findById(
      req.user._id
    );

    if (!user) {
      throw new ApiError(
        404,
        "User not found"
      );
    }

    /* ===================================
        Delete Old Avatar
    =================================== */

    if (user.avatarPublicId) {
      await deleteFromCloudinary(
        user.avatarPublicId,
        "image"
      );
    }

    /* ===================================
        Upload New Avatar
    =================================== */

    const uploadedImage =
      await uploadOnCloudinary(
        req.file.path,
        "CampusHubAI/Avatars"
      );

    if (!uploadedImage) {
      throw new ApiError(
        500,
        "Failed to upload image"
      );
    }

    user.avatarUrl =
      uploadedImage.secure_url;

    user.avatarPublicId =
      uploadedImage.public_id;

    await user.save({
      validateBeforeSave: false,
    });

    return res.status(200).json(
      new ApiResponse(
        200,
        {
          ...user.toObject(),

          profileCompletion:
            user.profileCompletion(),
        },
        "Profile picture updated successfully"
      )
    );
  });

/* =====================================================
              ADD PROJECT
===================================================== */

export const addProject =
  asyncHandler(async (req, res) => {
    const {
      title,
      description,
      github,
      liveDemo,
      technologies,
    } = req.body;

        const user = await User.findById(req.user._id);

    if (!user) {
      throw new ApiError(
        404,
        "User not found"
      );
    }

    const project = {
      title: title?.trim() || "",
      description:
        description?.trim() || "",
      github: github?.trim() || "",
      liveDemo:
        liveDemo?.trim() || "",
      imageUrl: "",
      imagePublicId: "",
      technologies: Array.isArray(
        technologies
      )
        ? technologies
            .map((tech) => tech.trim())
            .filter(Boolean)
        : [],
    };

    user.projects.push(project);

    await user.save();

    return res.status(201).json(
      new ApiResponse(
        201,
        {
          projects: user.projects,
          profileCompletion:
            user.profileCompletion(),
        },
        "Project added successfully"
      )
    );
  });

/* =====================================================
              UPDATE PROJECT
===================================================== */

export const updateProject =
  asyncHandler(async (req, res) => {
    const { projectId } = req.params;

    const user = await User.findById(
      req.user._id
    );

    if (!user) {
      throw new ApiError(
        404,
        "User not found"
      );
    }

    const project =
      user.projects.id(projectId);

    if (!project) {
      throw new ApiError(
        404,
        "Project not found"
      );
    }

    const {
      title,
      description,
      github,
      liveDemo,
      technologies,
    } = req.body;

    if (title !== undefined) {
      project.title = title.trim();
    }

    if (description !== undefined) {
      project.description =
        description.trim();
    }

    if (github !== undefined) {
      project.github =
        github.trim();
    }

    if (liveDemo !== undefined) {
      project.liveDemo =
        liveDemo.trim();
    }

    if (
      technologies !== undefined
    ) {
      project.technologies =
        Array.isArray(
          technologies
        )
          ? technologies
              .map((tech) =>
                tech.trim()
              )
              .filter(Boolean)
          : [];
    }

    await user.save();

    return res.status(200).json(
      new ApiResponse(
        200,
        {
          projects: user.projects,
          profileCompletion:
            user.profileCompletion(),
        },
        "Project updated successfully"
      )
    );
  });

/* =====================================================
            DELETE PROJECT
===================================================== */

export const deleteProject =
  asyncHandler(async (req, res) => {
        const { projectId } = req.params;

    const user = await User.findById(req.user._id);

    if (!user) {
      throw new ApiError(
        404,
        "User not found"
      );
    }

    const project = user.projects.id(projectId);

    if (!project) {
      throw new ApiError(
        404,
        "Project not found"
      );
    }

    if (project.imagePublicId) {
      await deleteFromCloudinary(
        project.imagePublicId,
        "image"
      );
    }

    project.deleteOne();

    await user.save();

    return res.status(200).json(
      new ApiResponse(
        200,
        {
          projects: user.projects,
          profileCompletion:
            user.profileCompletion(),
        },
        "Project deleted successfully"
      )
    );
  });

/* =====================================================
            UPLOAD PROJECT IMAGE
===================================================== */

export const uploadProjectImage =
  asyncHandler(async (req, res) => {
    const { projectId } = req.params;

    if (!req.file) {
      throw new ApiError(
        400,
        "Project image is required"
      );
    }

    const user = await User.findById(req.user._id);

    if (!user) {
      throw new ApiError(
        404,
        "User not found"
      );
    }

    const project = user.projects.id(projectId);

    if (!project) {
      throw new ApiError(
        404,
        "Project not found"
      );
    }

    if (project.imagePublicId) {
      await deleteFromCloudinary(
        project.imagePublicId,
        "image"
      );
    }

    const uploadedImage =
      await uploadOnCloudinary(
        req.file.path,
        "CampusHubAI/Projects"
      );

    if (!uploadedImage) {
      throw new ApiError(
        500,
        "Project image upload failed"
      );
    }

    project.imageUrl =
      uploadedImage.secure_url;

    project.imagePublicId =
      uploadedImage.public_id;

    await user.save({
      validateBeforeSave: false,
    });

    return res.status(200).json(
      new ApiResponse(
        200,
        {
          project,
          profileCompletion:
            user.profileCompletion(),
        },
        "Project image uploaded successfully"
      )
    );
  });
  export const changePassword = asyncHandler(async (req, res) => {
  const { oldPassword, newPassword } = req.body;

  if (!oldPassword || !newPassword) {
    throw new ApiError(400, "Both passwords are required");
  }

  const user = await User.findById(req.user._id).select("+password");

  const isMatch = await user.isPasswordCorrect(oldPassword);

  if (!isMatch) {
    throw new ApiError(400, "Current password is incorrect");
  }

  user.password = newPassword;

  await user.save();

  return res.status(200).json(
    new ApiResponse(
      200,
      {},
      "Password updated successfully"
    )
  );
});