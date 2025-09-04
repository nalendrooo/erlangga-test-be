import { NextFunction, Request, Response } from "express"
import { ResponseHandler } from "../../utils/response-handler"
import { AppError } from "../../middleware"
import * as productServices from "./product.services"
import { ERROR_CODE } from "../../interface"
import { mapperProductData } from "./product.mapper"

export const createProduct = async (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    const { body } = req

    const product = await productServices.createProduct(body)
    if (product instanceof AppError) {
        next(product)
        return
    }

    ResponseHandler.ok(res, product, 'Product created successfully')
}

export const updateProduct = async (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    const { body, params } = req

    if (!params.id) {
        const error = new AppError(ERROR_CODE.BAD_REQUEST.code, 'Id product not found')
        next(error)
        return
    }

    const product = await productServices.updateProduct(Number(params.id), body)

    if (product instanceof AppError) {
        next(product)
        return
    }

    ResponseHandler.ok(res, product, 'Product updated successfully')
}

export const getProduct = async (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    const { query } = req
    const product = await productServices.getProduct(query)

    if (product instanceof AppError) {
        next(product)
        return
    }
    ResponseHandler.ok(res, mapperProductData(product), 'Get products successfully')
}
export const getProductById = async (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    const { params } = req

    if (!params.id) {
        const error = new AppError(ERROR_CODE.BAD_REQUEST.code, 'Id product not found')
        next(error)
        return
    }
    const product = await productServices.getProductById(Number(params.id))

    if (product instanceof AppError) {
        next(product)
        return
    }
    ResponseHandler.ok(res, product, 'Get products successfully')
}

export const checkCodeProduct = async (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    const { body } = req
    const product = await productServices.checkCodeProduct(body.kode, body.id)

    ResponseHandler.ok(res, product, 'Check code products successfully')
}

export const deleteProduct = async (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    const { params } = req

    if (!params.id) {
        const error = new AppError(ERROR_CODE.BAD_REQUEST.code, 'Id product not found')
        next(error)
        return
    }

    const product = await productServices.deleteProduct(Number(params.id))

    if (product instanceof AppError) {
        next(product)
        return
    }

    ResponseHandler.ok(res, null, 'Delete products successfully')
}

export const updateStockProduct = async (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    const { body, params } = req

    if (!params.id) {
        const error = new AppError(ERROR_CODE.BAD_REQUEST.code, 'Id product not found')
        next(error)
        return
    }

    const product = await productServices.updateStockProduct(Number(params.id), body.jumlah)

    if (product instanceof AppError) {
        next(product)
        return
    }

    ResponseHandler.ok(res, product, 'Stock product has updated successfully')
}

