CREATE TABLE `accountants` (
	`id` text PRIMARY KEY NOT NULL
);
--> statement-breakpoint
CREATE TABLE `books` (
	`id` text PRIMARY KEY NOT NULL,
	`isAvailableForSale` integer DEFAULT false
);
--> statement-breakpoint
CREATE TABLE `booksellers` (
	`id` text PRIMARY KEY NOT NULL
);
