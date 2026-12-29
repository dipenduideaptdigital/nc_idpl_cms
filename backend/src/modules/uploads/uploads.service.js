import crypto from "crypto";
import { prisma } from "../../config/db.js";
import { AppError } from "../../shared/errors/AppError.js";
import { StatusCodes } from "http-status-codes";
import { logger } from "../../config/logger.js";
import { uploadBufferToCloudinary, deleteFromCloudinary, getCloudinaryStorageUsage } from "../../shared/services/cloudinary.service.js";
import { processImageBuffer } from "../../shared/utils/imageProcessor.js";

const STORAGE_LIMIT_BYTES = 6_000_000_000;

let mediaMutationTail = Promise.resolve();
const withMediaMutation = (task) => {
  const result = mediaMutationTail.then(task);
  mediaMutationTail = result.catch(() => {});
  return result;
};

const getMediaStorage = async () => {
  const report = await getCloudinaryStorageUsage();
  const cutoff = new Date(`${report.reportDay}T00:00:00Z`);

  const [totals] = await prisma.$queryRaw`
    SELECT CAST(COALESCE(SUM(size), 0) AS UNSIGNED) AS totalBytes,
           CAST(COALESCE(SUM(CASE WHEN createdAt >= ${cutoff} THEN size ELSE 0 END), 0) AS UNSIGNED) AS recentBytes
    FROM media
  `;
  const cmsBytes = Number(totals?.totalBytes);
  const recentBytes = Number(totals?.recentBytes);
  if (!Number.isSafeInteger(cmsBytes) || cmsBytes < 0 ||
      !Number.isSafeInteger(recentBytes) || recentBytes < 0) {
    throw new AppError("Storage usage is unavailable. Uploads are temporarily paused.", 503);
  }

  const quotaUsedBytes = Math.max(cmsBytes, report.bytes + recentBytes);
  const remainingBytes = Math.max(0, STORAGE_LIMIT_BYTES - quotaUsedBytes);
  return {
    available: true,
    limitBytes: STORAGE_LIMIT_BYTES,
    reportedBytes: report.bytes,
    cmsBytes,
    quotaUsedBytes,
    remainingBytes,
    uploadBlocked: remainingBytes === 0,
    reportDate: report.reportDay,
    checkedAt: new Date(report.fetchedAt).toISOString(),
  };
};

const getMediaStorageForList = async () => {
  try {
    return await getMediaStorage();
  } catch (error) {
    
    logger.warn({ reason: error.message }, "Media storage report unavailable");
    return { available: false, limitBytes: STORAGE_LIMIT_BYTES, uploadBlocked: true };
  }
};

const assertFitsStorage = (size, storage) => {
  if (!Number.isSafeInteger(size) || size <= 0) {
    throw new AppError("Invalid image size.", 400);
  }
  if (size > storage.remainingBytes) {
    throw new AppError("Maximum 6 GB storage budget reached, or the selected image exceeds remaining storage. Delete unused images and wait for the usage report to refresh.", 507);
  }
};

export const saveUploadedFile = (file, userId) => withMediaMutation(async () => {
  if (!file || !file.buffer) {
    throw new AppError("No file buffer provided", StatusCodes.BAD_REQUEST);
  }

  const fileHash = crypto.createHash("sha256")
    .update("original-image-v1:")
    .update(file.buffer)
    .digest("hex");

  const existingMedia = await prisma.media.findUnique({
    where: { fileHash }
  });

  
if (existingMedia) {
  if (existingMedia.deletedAt) {
    return await prisma.media.update({
      where: { id: existingMedia.id },
      data: { deletedAt: null },
    });
  }

  return existingMedia;
}


  const processed = await processImageBuffer(file.buffer);
  const storage = await getMediaStorage();
  assertFitsStorage(processed.finalSize, storage);
  
  let mainUpload;

  try {
    mainUpload = await uploadBufferToCloudinary(processed.mainBuffer, "main");
    
    const storedBytes = Number.isInteger(mainUpload.bytes) ? mainUpload.bytes : processed.finalSize;
    assertFitsStorage(storedBytes, storage);

    const parts = mainUpload.secure_url.split('/upload/');
    const dynamicThumbUrl = `${parts[0]}/upload/c_fill,w_300,h_300,q_auto,f_auto/${parts[1]}`;

    // Save to Database
    const media = await prisma.media.create({
      data: {
        fileHash,
        filename: mainUpload.public_id,
        originalName: file.originalname,
        mimeType: processed.mimeType,
        size: storedBytes,
        url: mainUpload.secure_url,
        thumbnailUrl: dynamicThumbUrl,
        uploadedById: userId,
      },
    });

    return media;
  } catch (error) {
    const providerStatus = Number(error.http_code ?? error.statusCode ?? error.status);
    logger.error({
      phase: mainUpload ? "database" : "cloudinary",
      originalName: file.originalname,
      uploadBytes: processed.finalSize,
      providerStatus: Number.isFinite(providerStatus) ? providerStatus : undefined,
      reason: error.message,
    }, "Media upload failed");

    if (mainUpload?.public_id) {
      try {
        await deleteFromCloudinary(mainUpload.public_id);
      } catch (cleanupError) {
        logger.error({ publicId: mainUpload.public_id, reason: cleanupError.message }, "Upload cleanup failed");
      }
    }
    if (error instanceof AppError) throw error;

    if (!mainUpload) {
      const tooLarge = providerStatus === 413 ||
        /file size too large|image size too large|maximum file size|file size exceeds|payload too large/i.test(error.message || "");
      if (tooLarge) {
        throw new AppError("Cloudinary rejected the image size. Check your account upload limits.", 413);
      }
      throw new AppError("Image reached the backend, but Cloudinary upload failed. Check server logs.", 502);
    }

    throw new AppError("Failed to save media metadata to the database.", StatusCodes.INTERNAL_SERVER_ERROR);
  }
});

export const saveMultipleFiles = async (files, userId) => {
  if (!files || files.length === 0) {
    throw new AppError("No files provided", StatusCodes.BAD_REQUEST);
  }

  const savedMedia = [];
  let firstFailure;
  for (const file of files) {
    try {
      savedMedia.push(await saveUploadedFile(file, userId));
    } catch (error) {
      firstFailure ??= error;
      logger.error({
        originalName: file.originalname,
        statusCode: error.statusCode,
        reason: error.message,
      }, "Bulk image upload: file failed");
    }
  }
  if (!savedMedia.length && firstFailure) throw firstFailure;
  return savedMedia;
  };

  export const getMediaList = async (query) => {
    
  const { page = 1, limit = 20, search } = query;

  const pageNumber = Number(page);
  const limitNumber = Number(limit);

  if (!Number.isInteger(pageNumber) || pageNumber < 1) {
    throw new AppError(
      "Page must be a positive integer",
      StatusCodes.BAD_REQUEST
    );
  }

  if (
    !Number.isInteger(limitNumber) ||
    limitNumber < 1 ||
    limitNumber > 100
  ) {
    throw new AppError(
      "Limit must be between 1 and 100",
      StatusCodes.BAD_REQUEST
    );
  }

  const skip = (pageNumber - 1) * limitNumber;


  const where = { deletedAt: null };

  if (search && search.trim() !== "") {
    where.originalName = { 
      contains: search.trim() 
    };
  }

  const [media, total, storage] = await Promise.all([
    prisma.media.findMany({
      where,
      skip,
      take: limitNumber,
      orderBy: { createdAt: "desc" },
      include: {
        uploadedBy: { select: { name: true, email: true } }
      }
    }),
    prisma.media.count({ where }),
    getMediaStorageForList()
  ]);

  return {
    media,
    meta: {
      total,
      page: pageNumber,
      limit: limitNumber,
      totalPages: Math.ceil(total / limitNumber),
      storage
    }
  };
};

export const getMediaById = async (id) => {
  const media = await prisma.media.findUnique({
    where: { id, deletedAt: null },
    include: { uploadedBy: { select: { name: true, email: true } } }
  });

  if (!media) throw new AppError("Media not found", StatusCodes.NOT_FOUND);
  return media;
};

export const deleteMediaItem = (id) => withMediaMutation(async () => {
  const media = await prisma.media.findFirst({
    where: { id, deletedAt: null },
    include: {
      _count: {
        select: {
          featuredInPages: true,
          featuredInBlogs: true,
          featuredInProjects: true,
          heroInProjects: true,
          ogImageForPages: true,
          ogImageForBlogs: true,
        },
      },
    },
  });
  if (!media) throw new AppError("Media not found", StatusCodes.NOT_FOUND);
  if (Object.values(media._count).some(count => count > 0)) {
    throw new AppError("This image is linked to a page, blog or project. Remove those references before deleting it.", 409);
  }

  // Only delete the database row after Cloudinary confirms deletion.
  await deleteFromCloudinary(media.filename);
  await prisma.media.delete({ where: { id: media.id } });
  return { message: "Media deleted successfully" };
});