import { PrismaClient } from "@prisma/client"

const db = new PrismaClient()

export const createProductImage = async (image: string[], productId: number) => {
    const data = image.map((img) => ({
        url: img,
        produkId: productId
    }));

    return await db.produkFoto.createMany({
        data: data,
    });

}

export const deleteProductImage = async (productId: number) => {
    await db.produkFoto.deleteMany({
        where: {
            produkId: productId
        }
    });

}

export const updateProductImage = async (image: string, id: number) => {
    return await db.produkFoto.update({
        where: {
            id
        },
        data: {
            url: image
        }
    })
}