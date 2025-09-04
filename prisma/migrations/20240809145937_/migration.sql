-- CreateTable
CREATE TABLE `tbl_users` (
    `id_user` INTEGER NOT NULL AUTO_INCREMENT,
    `nama_user` VARCHAR(100) NOT NULL,
    `email_user` VARCHAR(100) NOT NULL,
    `password_user` VARCHAR(255) NOT NULL,
    `token_user` VARCHAR(255) NULL,

    UNIQUE INDEX `tbl_users_email_user_key`(`email_user`),
    PRIMARY KEY (`id_user`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `tbl_produk` (
    `id_produk` INTEGER NOT NULL AUTO_INCREMENT,
    `id_kategori` INTEGER NOT NULL,
    `nama_produk` VARCHAR(191) NOT NULL,
    `kode_produk` VARCHAR(191) NOT NULL,
    `tgl_register` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `tbl_produk_kode_produk_key`(`kode_produk`),
    PRIMARY KEY (`id_produk`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `tbl_stok` (
    `id_stok` INTEGER NOT NULL AUTO_INCREMENT,
    `id_produk` INTEGER NOT NULL,
    `jumlah_barang` INTEGER NOT NULL,
    `tgl_update` DATETIME(3) NOT NULL,
    `tgl_register` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `tbl_stok_id_produk_key`(`id_produk`),
    PRIMARY KEY (`id_stok`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `tbl_produk_foto` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `id_produk` INTEGER NOT NULL,
    `url_foto` VARCHAR(191) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `tbl_kategori` (
    `id_kategori` INTEGER NOT NULL AUTO_INCREMENT,
    `nama_kategori` VARCHAR(191) NOT NULL,

    PRIMARY KEY (`id_kategori`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `tbl_produk` ADD CONSTRAINT `tbl_produk_id_kategori_fkey` FOREIGN KEY (`id_kategori`) REFERENCES `tbl_kategori`(`id_kategori`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `tbl_stok` ADD CONSTRAINT `tbl_stok_id_produk_fkey` FOREIGN KEY (`id_produk`) REFERENCES `tbl_produk`(`id_produk`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `tbl_produk_foto` ADD CONSTRAINT `tbl_produk_foto_id_produk_fkey` FOREIGN KEY (`id_produk`) REFERENCES `tbl_produk`(`id_produk`) ON DELETE RESTRICT ON UPDATE CASCADE;
