-- CreateTable
CREATE TABLE `user` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `email` VARCHAR(191) NOT NULL,
    `password` VARCHAR(191) NULL,
    `name` VARCHAR(191) NULL,
    `role` VARCHAR(191) NOT NULL DEFAULT 'admin',
    `enabled` BOOLEAN NOT NULL DEFAULT true,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `user_email_key`(`email`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `goods_name` (
    `goods_id` VARCHAR(10) NOT NULL,
    `goods_name` VARCHAR(30) NOT NULL,
    `cost_unit` DECIMAL(8, 2) NOT NULL DEFAULT 0.00,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`goods_id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `cus_name` (
    `cus_id` VARCHAR(5) NOT NULL,
    `cus_name` VARCHAR(30) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`cus_id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `h_order` (
    `order_no` INTEGER NOT NULL AUTO_INCREMENT,
    `cus_id` VARCHAR(5) NOT NULL,
    `order_date` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`order_no`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `d_order` (
    `order_no` INTEGER NOT NULL,
    `goods_id` VARCHAR(10) NOT NULL,
    `ord_date` DATETIME(3) NOT NULL,
    `fin_date` DATETIME(3) NOT NULL,
    `amount` DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    `cost_unit` DECIMAL(8, 2) NOT NULL DEFAULT 0.00,
    `tot_prc` DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`order_no`, `goods_id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `m_order` (
    `cus_id` VARCHAR(5) NOT NULL,
    `goods_id` VARCHAR(10) NOT NULL,
    `doc_date` DATETIME(3) NOT NULL,
    `ord_date` DATETIME(3) NOT NULL,
    `fin_date` DATETIME(3) NOT NULL,
    `sys_date` DATETIME(3) NOT NULL,
    `amount` DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    `cost_tot` DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`cus_id`, `goods_id`, `doc_date`, `ord_date`, `fin_date`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `h_order` ADD CONSTRAINT `h_order_cus_id_fkey` FOREIGN KEY (`cus_id`) REFERENCES `cus_name`(`cus_id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `d_order` ADD CONSTRAINT `d_order_order_no_fkey` FOREIGN KEY (`order_no`) REFERENCES `h_order`(`order_no`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `d_order` ADD CONSTRAINT `d_order_goods_id_fkey` FOREIGN KEY (`goods_id`) REFERENCES `goods_name`(`goods_id`) ON DELETE CASCADE ON UPDATE CASCADE;
