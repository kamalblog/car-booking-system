CREATE TABLE `Users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(255),
  `email` varchar(255) UNIQUE,
  `password` varchar(255),
  `role` enum('admin','user') DEFAULT 'user',
  `failedAttempts` int DEFAULT 0,
  `lockUntil` datetime DEFAULT NULL,
  PRIMARY KEY (`id`)
);

CREATE TABLE `Cars` (
  `id` int NOT NULL AUTO_INCREMENT,
  `plateNumber` varchar(255) UNIQUE,
  `make` varchar(255),
  `model` varchar(255),
  `type` varchar(255),
  `city` varchar(255),
  `pricePerDay` float,
  PRIMARY KEY (`id`)
);

CREATE TABLE `Bookings` (
  `id` int NOT NULL AUTO_INCREMENT,
  `userId` int,
  `carId` int,
  `startDate` datetime,
  `endDate` datetime,
  `status` enum('confirmed','cancelled') DEFAULT 'confirmed',
  PRIMARY KEY (`id`),
  FOREIGN KEY (`userId`) REFERENCES `Users`(`id`),
  FOREIGN KEY (`carId`) REFERENCES `Cars`(`id`)
);

CREATE TABLE `AuditLogs` (
  `id` int NOT NULL AUTO_INCREMENT,
  `userId` int,
  `action` varchar(255),
  `entity` varchar(255),
  `entityId` int,
  `timestamp` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  FOREIGN KEY (`userId`) REFERENCES `Users`(`id`)
);
