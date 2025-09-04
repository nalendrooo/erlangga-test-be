import { Produk } from "@prisma/client"

export interface IBodyProduct extends Produk {
    stok?: number
}