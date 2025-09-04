import { type NextFunction, type Request, type Response } from 'express'
import { ResponseHandler } from '../../utils/response-handler'
import { AppError } from '../../middleware'
import * as userService from './users.services'

export const createUser = async (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    const { body } = req
    const user = await userService.createUser(body)
    if (user instanceof AppError) {
        next(user)
        return
    }
    ResponseHandler.ok(res, user, 'User created successfully')
}

export const loginUser = async (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    const { body } = req
    const user = await userService.loginUser(body)
    if (user instanceof AppError) {
        next(user)
        return
    }
    ResponseHandler.ok(res, user, 'User logged in successfully')
}

export const logoutUser = async (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    const user = await userService.logoutUser(req.body.email)
    if (user instanceof AppError) {
        next(user)
        return
    }
    ResponseHandler.ok(res, null, 'User logout in successfully')
}

export const checkEmailExist = async (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    const { body } = req
    const product = await userService.checkEmailExist(body)

    ResponseHandler.ok(res, product, 'Check email successfully')
}