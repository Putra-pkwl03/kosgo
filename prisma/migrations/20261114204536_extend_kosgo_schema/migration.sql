/*
  Warnings:

  - A unique constraint covering the columns `[cloudinaryPublicId]` on the table `PropertyImage` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[propertyId,roomNumber]` on the table `Room` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `startDate` to the `Booking` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `booking` ADD COLUMN `endDate` DATE NULL,
    ADD COLUMN `priceAtBooking` DECIMAL(12, 2) NULL,
    ADD COLUMN `startDate` DATE NOT NULL;

-- AlterTable
ALTER TABLE `property` ADD COLUMN `type` ENUM('PUTRA', 'PUTRI', 'CAMPUR', 'APARTEMEN') NOT NULL DEFAULT 'CAMPUR';

-- AlterTable
ALTER TABLE `propertyimage` ADD COLUMN `cloudinaryPublicId` VARCHAR(191) NULL,
    ADD COLUMN `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    ADD COLUMN `sortOrder` INTEGER NOT NULL DEFAULT 0,
    MODIFY `url` TEXT NOT NULL;

-- AlterTable
ALTER TABLE `room` ADD COLUMN `capacity` INTEGER NOT NULL DEFAULT 1,
    ADD COLUMN `description` TEXT NULL,
    ADD COLUMN `facilities` JSON NULL,
    MODIFY `price` DECIMAL(12, 2) NOT NULL;

-- CreateTable
CREATE TABLE `SeekerProfile` (
    `id` VARCHAR(191) NOT NULL,
    `userId` VARCHAR(191) NOT NULL,
    `preferredCity` VARCHAR(191) NULL,
    `minimumBudget` DECIMAL(12, 2) NULL,
    `maximumBudget` DECIMAL(12, 2) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `SeekerProfile_userId_key`(`userId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `OwnerProfile` (
    `id` VARCHAR(191) NOT NULL,
    `userId` VARCHAR(191) NOT NULL,
    `businessName` VARCHAR(191) NULL,
    `identityNumber` VARCHAR(191) NULL,
    `verificationStatus` ENUM('PENDING', 'APPROVED', 'REJECTED') NOT NULL DEFAULT 'PENDING',
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `OwnerProfile_userId_key`(`userId`),
    UNIQUE INDEX `OwnerProfile_identityNumber_key`(`identityNumber`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `PasswordResetToken` (
    `id` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NOT NULL,
    `token` VARCHAR(191) NOT NULL,
    `expiresAt` DATETIME(3) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `PasswordResetToken_token_key`(`token`),
    INDEX `PasswordResetToken_email_idx`(`email`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateIndex
CREATE INDEX `Booking_userId_status_idx` ON `Booking`(`userId`, `status`);

-- CreateIndex
CREATE INDEX `Booking_roomId_status_idx` ON `Booking`(`roomId`, `status`);

-- CreateIndex
CREATE INDEX `Booking_startDate_idx` ON `Booking`(`startDate`);

-- CreateIndex
CREATE INDEX `Booking_status_expiresAt_idx` ON `Booking`(`status`, `expiresAt`);

-- CreateIndex
CREATE INDEX `Property_ownerId_verificationStatus_idx` ON `Property`(`ownerId`, `verificationStatus`);

-- CreateIndex
CREATE INDEX `Property_type_idx` ON `Property`(`type`);

-- CreateIndex
CREATE UNIQUE INDEX `PropertyImage_cloudinaryPublicId_key` ON `PropertyImage`(`cloudinaryPublicId`);

-- CreateIndex
CREATE INDEX `PropertyImage_propertyId_sortOrder_idx` ON `PropertyImage`(`propertyId`, `sortOrder`);

-- CreateIndex
CREATE INDEX `Report_reporterId_status_idx` ON `Report`(`reporterId`, `status`);

-- CreateIndex
CREATE INDEX `Report_propertyId_status_idx` ON `Report`(`propertyId`, `status`);

-- CreateIndex
CREATE INDEX `Room_status_price_idx` ON `Room`(`status`, `price`);

-- CreateIndex
CREATE UNIQUE INDEX `Room_propertyId_roomNumber_key` ON `Room`(`propertyId`, `roomNumber`);

-- CreateIndex
CREATE INDEX `User_role_isBlocked_idx` ON `User`(`role`, `isBlocked`);

-- AddForeignKey
ALTER TABLE `SeekerProfile` ADD CONSTRAINT `SeekerProfile_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `OwnerProfile` ADD CONSTRAINT `OwnerProfile_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
