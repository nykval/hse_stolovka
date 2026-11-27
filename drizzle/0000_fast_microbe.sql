CREATE TABLE `orders` (
	`number` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`owner` text NOT NULL,
	`request_id` text NOT NULL,
	`menu_date` text NOT NULL,
	`pickup_slot` text NOT NULL,
	`lines` text NOT NULL,
	`total` integer NOT NULL,
	`status` text DEFAULT 'received' NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `owner_request` ON `orders` (`owner`,`request_id`);