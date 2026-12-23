CREATE TABLE `enquiries` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`reference` text NOT NULL,
	`intent` text NOT NULL,
	`name` text NOT NULL,
	`email` text NOT NULL,
	`organisation` text,
	`message` text NOT NULL,
	`sender_hash` text NOT NULL,
	`idempotency_key` text,
	`payload_hash` text NOT NULL,
	`created_at` integer NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `enquiries_reference` ON `enquiries` (`reference`);--> statement-breakpoint
CREATE UNIQUE INDEX `enquiries_idempotency_key` ON `enquiries` (`idempotency_key`);--> statement-breakpoint
CREATE INDEX `enquiries_sender_created` ON `enquiries` (`sender_hash`,`created_at`);