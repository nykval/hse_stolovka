ALTER TABLE `orders` ADD `pickup_cell` integer;--> statement-breakpoint
ALTER TABLE `orders` ADD `created_at` integer DEFAULT 0 NOT NULL;--> statement-breakpoint
CREATE UNIQUE INDEX `campus_pickup_cell` ON `orders` (`campus_id`,`pickup_cell`);