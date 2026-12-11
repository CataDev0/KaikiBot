-- AlterTable
ALTER TABLE `BotSettings` MODIFY `CurrencySymbol` VARCHAR(255) NOT NULL DEFAULT '💴';

-- CreateTable
CREATE TABLE `LinkFixes` (
    `Id` BIGINT NOT NULL AUTO_INCREMENT,
    `GuildId` BIGINT NOT NULL,
    `SourceUrl` VARCHAR(255) NOT NULL,
    `DestinationUrl` VARCHAR(255) NOT NULL,

    INDEX `LinkFixes_ibfk_1`(`GuildId`),
    PRIMARY KEY (`Id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `LinkFixes` ADD CONSTRAINT `LinkFixes_ibfk_1` FOREIGN KEY (`GuildId`) REFERENCES `Guilds`(`Id`) ON DELETE CASCADE ON UPDATE CASCADE;
