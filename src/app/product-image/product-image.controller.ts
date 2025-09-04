import { NextFunction, Request, Response } from "express"
import { ResponseHandler } from "../../utils/response-handler"
import { AppError } from "../../middleware"
import { ERROR_CODE } from "../../interface"
import * as productImageServices from "./product-image.services"

export const uploadImageProduct = async (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    const { params, body } = req

    if (!params.id) {
        const error = new AppError(ERROR_CODE.BAD_REQUEST.code, 'Id product not found')
        next(error)
        return
    }

    const product = await productImageServices.uploadProductImage(body.namaFile, Number(params.id))

    if (product instanceof AppError) {
        next(product)
        return
    }

    ResponseHandler.ok(res, product, 'Image product has added successfully')
}

export const uploadImageProductUpdate = async (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    const { params, body } = req

    if (!params.id) {
        const error = new AppError(ERROR_CODE.BAD_REQUEST.code, 'Id product not found')
        next(error)
        return
    }

    const product = await productImageServices.uploadProductImageUpdate(body.namaFile, Number(params.id))

    if (product instanceof AppError) {
        next(product)
        return
    }

    ResponseHandler.ok(res, product, 'Image product has updated successfully')
}