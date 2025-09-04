import { PrismaClient, Produk } from "@prisma/client"

const db = new PrismaClient()

export const createStock = async (id: number, qty: number) => {
    return await db.stok.create({
        data: {
            produkId: id,
            jumlah: qty,
            updatedAt: new Date()
        }
    })
}

export const updateStock = async (id: number, qty: number) => {
    return await db.stok.update({
        where: {
            produkId: id
        },
        data: {
            jumlah: qty,
            updatedAt: new Date()
        }
    })
}

export const deleteStockProduct = async (id: number) => {
    return await db.stok.delete({
        where: {
            produkId: id
        }
    })
}
