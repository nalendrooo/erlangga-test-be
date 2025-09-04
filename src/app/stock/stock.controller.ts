import { NextFunction, Request, Response } from "express"
import { ResponseHandler } from "../../utils/response-handler"
import { AppError } from "../../middleware"
import * as stockService from "./stock.services"
import { ERROR_CODE } from "../../interface"


export const updateStock = async (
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

    const stock = await stockService.updateStock(Number(params.id), body)

    if (stock instanceof AppError) {
        next(stock)
        return
    }
    ResponseHandler.ok(res, stock, 'Stock has update successfully')
}