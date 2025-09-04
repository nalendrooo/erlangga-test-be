import { Kategori, PrismaClient } from "@prisma/client"
import { QueryParams } from "../../interface"

const db = new PrismaClient()

export const createCategory = async (nama: string) => {
    return await db.kategori.create({
        data: {
            nama,
        },
    })
}

export const updateCategory = async (id: number, data: Kategori) => {
    return await db.kategori.update({
        where: {
            id
        },
        data: {
            nama: data.nama
        }
    })
}

export const getCategory = async (query: QueryParams) => {
    return await db.kategori.findMany({
        where: {
            nama: {
                contains: query.search
            }
        },
        orderBy: {
            produk: {
                _count: 'desc'
            }
        },
        select: {
            id: true,
            nama: true,
            _count: true
        }
    })
}

export const getCategoryById = async (id: number) => {
    return await db.kategori.findUnique({
        where: {
            id
        }
    })
}

export const deleteCategory = async (id: number) => {
    return await db.kategori.delete({
        where: {
            id
        }
    })
}

export const _countCategory = async () => {
    return await db.kategori.count()
}