import crypto from "crypto";
import fs from "fs";

import User from "../models/User.model.js";

import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import asyncHandler from "../utils/asyncHandler.js";
import { sendEmail } from "../utils/mailer.js";

import {
  uploadOnCloudinary,
  deleteFromCloudinary,
} from "../utils/cloudinary.js";
const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict",
  path: "/",
};
//
const generateTokens = async (userId) => {
  const user = await User.findById(userId);

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  const accessToken = user.generateAccessToken();
  const refreshToken = user.generateRefreshToken();

  user.refreshToken = refreshToken;

  await user.save({ validateBeforeSave: false });

  return {
    accessToken,
    refreshToken,
  };
};
//

export const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password, department, rollNumber } = req.body;

  const existingUser = await User.findOne({ email });
  if (existingUser) throw new ApiError(409, "An account with this email already exists");

  // const emailVerificationToken = crypto.randomBytes(32).toString("hex");
  // const emailVerificationExpiry = Date.now() + 24 * 60 * 60 * 1000;

  const user = await User.create({
    name,
    email,
    password,
    department,
    rollNumber,
    isEmailVerified: true,
    // emailVerificationToken,
    // emailVerificationExpiry
  });

  // const verifyUrl = `${process.env.CLIENT_URL}/verify-email/${emailVerificationToken}`;
  // await sendEmail({
  //   to: user.email,
  //   subject: "Verify your CampusHub AI account",
  //   html: `<p>Hi ${user.name},</p><p>Click <a href="${verifyUrl}">here</a> to verify your email. This link expires in 24 hours.</p>`
  // });
return res.status(201).json(
  new ApiResponse(
    201,
    {
      id: user._id,
      email: user.email,
    },
    "Registration successful"
  )
);
});

export const verifyEmail = asyncHandler(async (req, res) => {
  const { token } = req.params;
  const user = await User.findOne({
    emailVerificationToken: token,
    emailVerificationExpiry: { $gt: Date.now() }
  }).select("+emailVerificationToken +emailVerificationExpiry");

  if (!user) throw new ApiError(400, "Verification link is invalid or has expired");

  user.isEmailVerified = true;
  user.emailVerificationToken = undefined;
  user.emailVerificationExpiry = undefined;
  await user.save({ validateBeforeSave: false });

  return res.status(200).json(new ApiResponse(200, {}, "Email verified successfully"));
});

export const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select("+password");

if (!user) {
  throw new ApiError(401, "Invalid email or password");
}

if (!user.isActive) {
  throw new ApiError(403, "Account has been deactivated. Contact admin.");
}

// if (!user.isEmailVerified) {
//   throw new ApiError(
//     403,
//     "Please verify your email before logging in."
//   );
// }

const isPasswordValid = await user.isPasswordCorrect(password);

if (!isPasswordValid) {
  throw new ApiError(401, "Invalid email or password");
}     
  const { accessToken, refreshToken } = await generateTokens(user._id);

const loggedInUser = await User.findById(user._id).select(
  "-password -refreshToken"
);
  return res
    .status(200)
    .cookie("accessToken", accessToken, { ...cookieOptions, maxAge: 15 * 60 * 1000 })
    .cookie("refreshToken", refreshToken, { ...cookieOptions, maxAge: 7 * 24 * 60 * 60 * 1000 })
    .json(new ApiResponse(200, { user: loggedInUser, accessToken }, "Logged in successfully"));
});

export const logoutUser = asyncHandler(async (req, res) => {
  await User.findByIdAndUpdate(req.user._id, { $unset: { refreshToken: 1 } });

  return res
    .status(200)
    .clearCookie("accessToken", cookieOptions)
    .clearCookie("refreshToken", cookieOptions)
    .json(new ApiResponse(200, {}, "Logged out successfully"));
});

export const refreshAccessToken = asyncHandler(async (req, res) => {
  const incomingRefreshToken = req.cookies.refreshToken || req.body.refreshToken;
  if (!incomingRefreshToken) throw new ApiError(401, "Refresh token missing");

  const jwt = (await import("jsonwebtoken")).default;
  let decoded;
  try {
    decoded = jwt.verify(incomingRefreshToken, process.env.REFRESH_TOKEN_SECRET);
  } catch (error) {
    throw new ApiError(401, "Invalid or expired refresh token");
  }

  const user = await User.findById(decoded._id).select("+refreshToken");
  if (!user || user.refreshToken !== incomingRefreshToken) {
    throw new ApiError(401, "Refresh token is invalid or has been used");
  }

  const { accessToken, refreshToken } = await generateTokens(user._id);

  return res
    .status(200)
    .cookie("accessToken", accessToken, { ...cookieOptions, maxAge: 15 * 60 * 1000 })
    .cookie("refreshToken", refreshToken, { ...cookieOptions, maxAge: 7 * 24 * 60 * 60 * 1000 })
    .json(new ApiResponse(200, { accessToken }, "Access token refreshed"));
});

export const forgotPassword = asyncHandler(async (req, res) => {
  const { email } = req.body;
  const user = await User.findOne({ email });

  if (user) {
    const resetToken = crypto.randomBytes(32).toString("hex");
    user.passwordResetToken = crypto.createHash("sha256").update(resetToken).digest("hex");
    user.passwordResetExpiry = Date.now() + 60 * 60 * 1000;
    await user.save({ validateBeforeSave: false });

    const resetUrl = `${process.env.CLIENT_URL}/reset-password/${resetToken}`;
    await sendEmail({
      to: user.email,
      subject: "Reset your CampusHub AI password",
      html: `<p>Click <a href="${resetUrl}">here</a> to reset your password. This link expires in 1 hour. If you didn't request this, ignore this email.</p>`
    });
  }

  return res
    .status(200)
    .json(new ApiResponse(200, {}, "If an account with that email exists, a reset link has been sent"));
});

export const resetPassword = asyncHandler(async (req, res) => {
  const { token, password } = req.body;
  const hashedToken = crypto.createHash("sha256").update(token).digest("hex");

  const user = await User.findOne({
    passwordResetToken: hashedToken,
    passwordResetExpiry: { $gt: Date.now() }
  }).select("+passwordResetToken +passwordResetExpiry");

  if (!user) throw new ApiError(400, "Reset link is invalid or has expired");

  user.password = password;
  user.passwordResetToken = undefined;
  user.passwordResetExpiry = undefined;
  user.refreshToken = undefined;
  await user.save();

  return res.status(200).json(new ApiResponse(200, {}, "Password reset successful. Please log in."));
});

export const getCurrentUser = asyncHandler(async (req, res) => {
  return res.status(200).json(new ApiResponse(200, { user: req.user, profileCompletion: req.user.profileCompletion() }, "Current user fetched"));
});

export const uploadProfilePicture = asyncHandler(async (req, res) => {
  if (!req.file) {
    throw new ApiError(400, "Please upload an image");
  }

  const uploadResult = await uploadOnCloudinary(req.file.path);

  if (!uploadResult) {
    throw new ApiError(500, "Image upload failed");
  }

  const user = await User.findById(req.user._id);

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  // Delete old avatar
  if (user.avatarPublicId) {
    try {
      await deleteFromCloudinary(user.avatarPublicId);
    } 
    catch (error) {
  console.error("Old avatar delete failed:", error.message);
}
  }

  user.avatarUrl = uploadResult.secure_url;
  user.avatarPublicId = uploadResult.public_id;

  await user.save({
    validateBeforeSave: false,
  });

  if (fs.existsSync(req.file.path)) {
    fs.unlinkSync(req.file.path);
  }

  return res.status(200).json(
    new ApiResponse(
      200,
      {
        avatarUrl: user.avatarUrl,
      },
      "Profile picture updated successfully"
    )
  );
});
