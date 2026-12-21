-- AlterTable
ALTER TABLE `blogs` ADD COLUMN `allowFeedback` BOOLEAN NOT NULL DEFAULT true;

-- CreateTable
CREATE TABLE `blog_feedback` (
    `id` VARCHAR(191) NOT NULL,
    `blogId` VARCHAR(191) NOT NULL,
    `guestName` VARCHAR(80) NOT NULL,
    `comment` TEXT NOT NULL,
    `rating` INTEGER NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `blog_feedback_blogId_createdAt_id_idx`(`blogId`, `createdAt`, `id`),
    INDEX `blog_feedback_blogId_rating_idx`(`blogId`, `rating`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `blog_feedback` ADD CONSTRAINT `blog_feedback_blogId_fkey` FOREIGN KEY (`blogId`) REFERENCES `blogs`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
