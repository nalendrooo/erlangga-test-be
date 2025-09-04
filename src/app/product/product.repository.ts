import { PrismaClient, Produk } from "@prisma/client"
import { QueryParams } from "../../interface"

const db = new PrismaClient()

export const getProduct = async (query: QueryParams) => {
    const { search = '' } = query
    return await db.produk.findMany({
        where: {
            OR: [
                {
                    nama: {
                        contains: search
                    }
                },
                {
                    kode: {
                        contains: search
                    }
                }
            ]
        },
        orderBy: {
            createdAt: 'desc'
        },
        include: {
            kategori: true,
            stok: {
                select: {
                    jumlah: true
                }
            },
            foto: {
                select: {
                    url: true,
                    id: true
                }
            }
        }
    })
}

export const getProductById = async (id: number) => {
    return await db.produk.findUnique({
        where: {
            id
        },
        include: {
            kategori: true,
            stok: {
                select: {
                    jumlah: true
                }
            },
            foto: {
                select: {
                    url: true,
                    id: true
                }
            }
        }
    })
}

export const checkCodeProduct = async (code: string) => {
    // return await db.produk.count({
    //     where: {
    //         kode: code
    //     }
    // })
    return await db.produk.findFirst({
        where: {
            kode: code
        }
    })
}

export const updateProductById = async (id: number, data: Produk) => {
    return await db.produk.update({
        where: {
            id
        },
        data
    })
}

export const createProduct = async (data: Produk) => {

    return await db.produk.create({
        data: {
            kode: data.kode,
            kategoriId: data.kategoriId,
            nama: data.nama
        }
    })
}

export const deleteProductById = async (id: number) => {
    return await db.produk.delete({
        where: {
            id
        }
    })
}


export const checkCategoryOnProduct = async (id: number) => {
    return await db.produk.count({
        where: {
            kategoriId: id
        }
    })
}

export const _countProduct = async () => {
    return await db.produk.count()
}


export const getDashboardProduct = async () => {
    const totalProducts = await db.produk.groupBy({
        by: ['createdAt'],
        _count: {
            id: true,
        },
        orderBy: {
            createdAt: 'asc',
        },
    });

    return totalProducts
}