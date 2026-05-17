CREATE TABLE `users` (
	`id` text PRIMARY KEY NOT NULL,
	`email` text NOT NULL,
	`hashedPassword` text NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `users_email_unique` ON `users` (`email`);--> statement-breakpoint
ALTER TABLE `booksellers` ADD `user_id` text NOT NULL REFERENCES users(id);--> statement-breakpoint
PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_accountants` (
	`id` text PRIMARY KEY NOT NULL,
	FOREIGN KEY (`id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
INSERT INTO `__new_accountants`("id") SELECT "id" FROM `accountants`;--> statement-breakpoint
DROP TABLE `accountants`;--> statement-breakpoint
ALTER TABLE `__new_accountants` RENAME TO `accountants`;--> statement-breakpoint
PRAGMA foreign_keys=ON;