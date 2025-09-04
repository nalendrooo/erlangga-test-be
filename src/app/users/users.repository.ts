import { PrismaClient, Users } from "@prisma/client"

const db = new PrismaClient()

export const createUser = async (data: Users, hashedPassword: string) => {
    return await db.users.create({
        data: {
            nama: data.nama,
            email: data.email,
            password: hashedPassword,
        },
    })
}


export const getUserByEmail = async (email: string) => {
    return await db.users.findUnique({
        where: {
            email
        }
    })
}

export const updateTokenByEmail = async (email: string, token?: string) => {
    return await db.users.update({
        where: {
            email
        },
        data: {
            token: token
        }
    })
}

export const checkEmailExist = async (email: string) => {
    return await db.users.count({
        where: {
            email
        }
    })
}

export const _countUsers = async () => {
    return await db.users.count()
}