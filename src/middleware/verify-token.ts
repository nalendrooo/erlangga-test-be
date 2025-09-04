import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'
import { type NextFunction, type Request, type Response } from 'express'
import { ERROR_CODE } from '../interface'

dotenv.config()

export const verifyToken = (req: Request,
    res: Response,
    next: NextFunction,) => {
    const authHeader = req.headers['authorization']
    const token = authHeader && authHeader.split(' ')[1]
    if (token == null) {
        return res
            .status(401)
            .json({
                status: 'error', error: {
                    code: ERROR_CODE.UNAUTHORIZED.code,
                    message: 'Unauthorized',
                }
            })
    }

    const secret = process.env.ACCESS_TOKEN || ''


    jwt.verify(token, secret, (err, decoded) => {
        if (err) {
            return res
                .status(403)
                .json({
                    status: 'error', error: {
                        code: ERROR_CODE.FORBIDDEN.code,
                        message: 'Forbidden',
                    }
                })
        }
        req.body = decoded
        next()
    })
}
