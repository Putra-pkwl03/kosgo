/*
  Warnings:

  - You are about to drop the column `endDate` on the `booking` table. All the data in the column will be lost.
  - You are about to drop the column `expiresAt` on the `booking` table. All the data in the column will be lost.
  - You are about to drop the column `priceAtBooking` on the `booking` table. All the data in the column will be lost.
  - You are about to drop the column `roomId` on the `booking` table. All the data in the column will be lost.
  - The values [CONFIRMED,EXPIRED] on the enum `Booking_status` will be removed. If these variants are still used in the database, this will fail.
  - You are about to drop the column `city` on the `property` table. All the data in the column will be lost.
  - You are about to drop the column `contactName` on the `property` table. All the data in the column will be lost.
  - You are about to drop the column `contactPhone` on the `property` table. All the data in the column will be lost.
  - You are about to drop the column `environmentInfo` on the `property` table. All the data in the column will be lost.
  - You are about to drop the column `facilities` on the `property` table. All the data in the column will be lost.
  - You are about to drop the column `rejectionReason` on the `property` table. All the data in the column will be lost.
  - You are about to drop the column `rules` on the `property` table. All the data in the column will be lost.
  - You are about to drop the column `title` on the `property` table. All the data in the column will be lost.
  - You are about to drop the column `reporterId` on the `report` table. All the data in the column will be lost.
  - You are about to drop the column `status` on the `report` table. All the data in the column will be lost.
  - You are about to drop the column `maximumBudget` on the `seekerprofile` table. All the data in the column will be lost.
  - You are about to drop the column `minimumBudget` on the `seekerprofile` table. All the data in the column will be lost.
  - You are about to drop the column `preferredCity` on the `seekerprofile` table. All the data in the column will be lost.
  - You are about to alter the column `role` on the `user` table. The data in that column could be lost. The data in that column will be cast from `Enum(EnumId(4))` to `Enum(EnumId(0))`.
  - You are about to drop the `passwordresettoken` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `propertyimage` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `room` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[phone]` on the table `User` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `propertyId` to the `Booking` table without a default value. This is not possible if the table is not empty.
  - Added the required column `name` to the `Property` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `Report` table without a default value. This is not possible if the table is not empty.
  - Added the required column `userId` to the `Report` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
-- DropForeignKey
ALTER TABLE `booking` DROP FOREIGN KEY `Booking_roomId_fkey`;

ALTER TABLE `propertyimage` DROP FOREIGN KEY `PropertyImage_propertyId_fkey`;

ALTER TABLE `report` DROP FOREIGN KEY `Report_reporterId_fkey`;

ALTER TABLE `report` DROP FOREIGN KEY `Report_propertyId_fkey`;

ALTER TABLE `room` DROP FOREIGN KEY `Room_propertyId_fkey`;

-- DropIndex
DROP INDEX `Booking_startDate_idx` ON `booking`;

-- DropIndex
DROP INDEX `Booking_status_expiresAt_idx` ON `booking`;

-- DropIndex
DROP INDEX `Report_propertyId_status_idx` ON `report`;

-- DropIndex
DROP INDEX `Report_reporterId_status_idx` ON `report`;

-- AlterTable
ALTER TABLE `booking` DROP COLUMN `endDate`,
    DROP COLUMN `expiresAt`,
    DROP COLUMN `priceAtBooking`,
    DROP COLUMN `roomId`,
    ADD COLUMN `propertyId` VARCHAR(191) NOT NULL,
    ADD COLUMN `rejectionReason` TEXT NULL,
    MODIFY `status` ENUM('PENDING', 'APPROVED', 'REJECTED', 'CANCELLED') NOT NULL DEFAULT 'PENDING',
    MODIFY `startDate` DATETIME(3) NOT NULL;

-- AlterTable
ALTER TABLE `ownerprofile` ADD COLUMN `frontBuildingPhotoUrl` TEXT NULL,
    ADD COLUMN `ktpPhotoUrl` TEXT NULL;

-- AlterTable
ALTER TABLE `property` DROP COLUMN `city`,
    DROP COLUMN `contactName`,
    DROP COLUMN `contactPhone`,
    DROP COLUMN `environmentInfo`,
    DROP COLUMN `facilities`,
    DROP COLUMN `rejectionReason`,
    DROP COLUMN `rules`,
    DROP COLUMN `title`,
    ADD COLUMN `availableRooms` INTEGER NOT NULL DEFAULT 0,
    ADD COLUMN `isVerified` BOOLEAN NOT NULL DEFAULT false,
    ADD COLUMN `mapsLink` TEXT NULL,
    ADD COLUMN `name` VARCHAR(191) NOT NULL,
    ADD COLUMN `price` INTEGER NOT NULL DEFAULT 0,
    MODIFY `description` TEXT NULL,
    MODIFY `address` TEXT NOT NULL,
    MODIFY `latitude` DOUBLE NULL,
    MODIFY `longitude` DOUBLE NULL;

-- AlterTable
ALTER TABLE `report` DROP COLUMN `reporterId`,
    DROP COLUMN `status`,
    ADD COLUMN `updatedAt` DATETIME(3) NOT NULL,
    ADD COLUMN `userId` VARCHAR(191) NOT NULL;

-- AlterTable
ALTER TABLE `seekerprofile` DROP COLUMN `maximumBudget`,
    DROP COLUMN `minimumBudget`,
    DROP COLUMN `preferredCity`;

-- AlterTable
ALTER TABLE `user` MODIFY `role` ENUM('PENGGUNA_UMUM', 'ADMIN_KOS') NOT NULL DEFAULT 'PENGGUNA_UMUM';

-- DropTable
DROP TABLE `passwordresettoken`;

-- DropTable
DROP TABLE `propertyimage`;

-- DropTable
DROP TABLE `room`;

-- CreateIndex
CREATE INDEX `Booking_userId_idx` ON `Booking`(`userId`);

-- CreateIndex
CREATE INDEX `Booking_propertyId_idx` ON `Booking`(`propertyId`);

-- CreateIndex
CREATE INDEX `Booking_status_idx` ON `Booking`(`status`);

-- CreateIndex
CREATE INDEX `Property_ownerId_idx` ON `Property`(`ownerId`);

-- CreateIndex
CREATE INDEX `Report_userId_idx` ON `Report`(`userId`);

-- CreateIndex
CREATE INDEX `Report_propertyId_idx` ON `Report`(`propertyId`);

-- CreateIndex
CREATE UNIQUE INDEX `User_phone_key` ON `User`(`phone`);

-- AddForeignKey
-- AddForeignKey
ALTER TABLE `Booking` ADD CONSTRAINT `Booking_propertyId_fkey` FOREIGN KEY (`propertyId`) REFERENCES `Property`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `Report` ADD CONSTRAINT `Report_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `Report` ADD CONSTRAINT `Report_propertyId_fkey` FOREIGN KEY (`propertyId`) REFERENCES `Property`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;