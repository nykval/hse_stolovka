ALTER TABLE `orders` ADD `pickup_code` text;--> statement-breakpoint
CREATE UNIQUE INDEX `campus_day_pickup_code` ON `orders` (`campus_id`,`menu_date`,`pickup_code`);