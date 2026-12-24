ALTER TABLE `books` ADD `status` text NOT NULL DEFAULT 'REGISTERED';

UPDATE `books` SET `status` = 'AVAILABLEFORSALE' WHERE `isAvailableForSale` = true;
UPDATE `books` SET `status` = 'REGISTERED' WHERE `isAvailableForSale` ISNULL OR `isAvailableForSale` = false;

ALTER TABLE `books` DROP COLUMN `isAvailableForSale`;