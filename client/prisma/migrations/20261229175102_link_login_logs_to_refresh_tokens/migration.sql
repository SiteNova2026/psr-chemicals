-- AlterTable
ALTER TABLE `login_logs` MODIFY `ip_address` VARCHAR(45) NULL;

-- AlterTable
ALTER TABLE `refresh_tokens` ADD COLUMN `login_log_id` BIGINT NULL;

-- CreateIndex
CREATE INDEX `refresh_tokens_login_log_id_idx` ON `refresh_tokens`(`login_log_id`);

-- AddForeignKey
ALTER TABLE `refresh_tokens` ADD CONSTRAINT `refresh_tokens_login_log_id_fkey` FOREIGN KEY (`login_log_id`) REFERENCES `login_logs`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
