import { Users } from "@prisma/client"
import bcrypt from 'bcrypt'
import { ERROR_CODE, QueryParams } from '../../interface'
import * as userRepository from './users.repository'
import { AppError } from "../../middleware";
import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'

dotenv.config()

export const createUser = async (data: Users) => {
    const salt = await bcrypt.genSalt()
    const hashPassword = await bcrypt.hash(data.password, salt)
    const user = await userRepository.createUser(data, hashPassword)

    return {
        nama: user?.nama,
        email: user?.email
    }
}


export const loginUser = async (data: Users) => {
    const user = await userRepository.getUserByEmail(data.email)

    if (!user) {
        return new AppError(
            ERROR_CODE.NOT_FOUND.code,
            'User Not Found!',
        )
    }

    const match = await bcrypt.compare(data.password, user.password)

    if (!match) {
        return new AppError(
            ERROR_CODE.UNAUTHORIZED.code,
            'Wrong Password!',
        )
    }

    const accessToken = jwt.sign({
        email: data.email,
        id: user.id,
        nama: user?.nama
    }, process.env.ACCESS_TOKEN || '')

    await userRepository.updateTokenByEmail(data.email, accessToken)

    return {
        nama: user?.nama,
        email: user?.email,
        token: accessToken
    }
}

export const logoutUser = async (email: string) => {
    const checkUser = await userRepository.getUserByEmail(email)

    if (!checkUser?.token) {
        return new AppError(
            ERROR_CODE.UNAUTHORIZED.code,
            'Please login first!',
        )
    }

    const user = await userRepository.updateTokenByEmail(email, '')
    return user

}


export const checkEmailExist = async (body: { email: string }) => {
    return await userRepository.checkEmailExist(body.email)
}