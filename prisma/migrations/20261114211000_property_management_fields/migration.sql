-- AlterTable
ALTER TABLE `Property`
    ADD COLUMN `city` VARCHAR(100) NULL,
    ADD COLUMN `contactName` VARCHAR(191) NULL,
    ADD COLUMN `contactPhone` VARCHAR(32) NULL;

-- AlterTable
ALTER TABLE `Room`
    ADD COLUMN `availableCount` INTEGER NOT NULL DEFAULT 1;

-- Preserve booking history when rooms are removed.
ALTER TABLE `Booking`
    DROP FOREIGN KEY `Booking_roomId_fkey`;

ALTER TABLE `Booking`
    ADD CONSTRAINT `Booking_roomId_fkey`
    FOREIGN KEY (`roomId`) REFERENCES `Room`(`id`)
    ON DELETE RESTRICT ON UPDATE CASCADE;
