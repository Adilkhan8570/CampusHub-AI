import { v2 as cloudinary } from "cloudinary";
import fs from "fs";
import ApiError from "./ApiError.js";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

/* ============================
        Upload File
============================ */

export const uploadOnCloudinary = async (
  localFilePath,
  folder = "CampusHubAI/Notes"
) => {
  try {
    if (!localFilePath) return null;

    const response = await cloudinary.uploader.upload(
      localFilePath,
      {
        resource_type: "auto",
        folder,
      }
    );

    if (fs.existsSync(localFilePath)) {
      fs.unlinkSync(localFilePath);
    }

    return response;
  } catch (error) {
    if (localFilePath && fs.existsSync(localFilePath)) {
      fs.unlinkSync(localFilePath);
    }

    throw new ApiError(
      500,
      "Cloudinary upload failed."
    );
  }
};

/* ============================
        Delete File
============================ */

export const deleteFromCloudinary = async (
  publicId,
  resourceType = "raw"
) => {
  try {
    if (!publicId) return null;

    return await cloudinary.uploader.destroy(publicId, {
      resource_type: resourceType,
    });
  } catch (error) {
    throw new ApiError(
      500,
      "Cloudinary delete failed."
    );
  }
};

export default cloudinary;