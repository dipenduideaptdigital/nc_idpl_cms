import { v2 as cloudinary } from "cloudinary";
import { env } from "../../config/env.js";
import { logger } from "../../config/logger.js";
import { AppError } from "../errors/AppError.js";

cloudinary.config({
  cloud_name: env.CLOUDINARY_CLOUD_NAME,
  api_key: env.CLOUDINARY_API_KEY,
  api_secret: env.CLOUDINARY_API_SECRET,
});

export const uploadBufferToCloudinary = (buffer, folderName) => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: `subhaakritee/${folderName}`,
        resource_type: "image",
      },
      (error, result) => {
        if (error) {
          logger.error("Cloudinary upload failed", error);
          return reject(error);
        }
        resolve(result);
      }
    );
    uploadStream.end(buffer);
  });
};

const USAGE_CACHE_MS = 60_000;
let usageCache = null;
let pendingUsageRequest = null;

export const getCloudinaryStorageUsage = async () => {
  if (usageCache && Date.now() - usageCache.fetchedAt < USAGE_CACHE_MS) {
    return usageCache;
  }
  if (pendingUsageRequest) return pendingUsageRequest;

  pendingUsageRequest = Promise.resolve().then(async () => {
    try {
      const report = await cloudinary.api.usage();
      const bytes = report?.storage?.usage;
      const reportDay = typeof report?.last_updated === "string"
        ? report.last_updated.slice(0, 10) : "";
      const cutoff = new Date(`${reportDay}T00:00:00Z`);
      if (!Number.isSafeInteger(bytes) || bytes < 0 ||
          !/^\d{4}-\d{2}-\d{2}$/.test(reportDay) ||
          !Number.isFinite(cutoff.getTime()) ||
          cutoff.toISOString().slice(0, 10) !== reportDay ||
          cutoff.getTime() > Date.now()) {
        throw new Error("Invalid cloud storage usage report");
      }
      usageCache = { bytes, reportDay, fetchedAt: Date.now() };
      return usageCache;
    } catch (error) {
      logger.warn({ reason: error.message }, "Cloudinary usage unavailable");
      throw new AppError("Storage usage is unavailable. Uploads are temporarily paused.", 503);
    } finally {
      pendingUsageRequest = null;
    }
  });

  return pendingUsageRequest;
};

export const deleteFromCloudinary = async (publicId) => {
  if (typeof publicId !== "string" || !publicId.trim()) {
    throw new AppError("Missing Cloudinary public ID.", 409);
  }

  try {
    const response = await cloudinary.uploader.destroy(publicId, {
      resource_type: "image",
      type: "upload",
      invalidate: true,
    });
    if (response?.result !== "ok" && response?.result !== "not found") {
      throw new Error("Cloudinary did not confirm deletion");
    }
    usageCache = null;
    logger.info({ publicId, result: response.result }, "Cloudinary asset deletion confirmed");
    return response;
  } catch (error) {
    logger.error({ publicId, reason: error.message }, "Cloudinary delete failed");
    throw new AppError("Cloudinary deletion could not be confirmed. Please retry.", 502);
  }
};