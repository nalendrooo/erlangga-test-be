import { NextFunction, Request, Response } from "express"
import { ResponseHandler } from "../../utils/response-handler"
import { AppError } from "../../middleware"
import * as categoryService from "./category.services"
import { ERROR_CODE } from "../../interface"


export const createCategory = async (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    const { nama } = req.body
    const category = await categoryService.createCategory(nama)

    if (category instanceof AppError) {
        next(category)
        return
    }
    ResponseHandler.ok(res, category, 'Category created successfully')
}
export const updateCategory = async (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    const { body, params } = req

    if (!params.id) {
        const error = new AppError(ERROR_CODE.BAD_REQUEST.code, 'Id category not found')
        next(error)
        return
    }

    const category = await categoryService.updateCategory(Number(params.id), body)

    if (category instanceof AppError) {
        next(category)
        return
    }
    ResponseHandler.ok(res, category, 'Category has update successfully')
}

export const deleteCategory = async (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    const { id } = req.params
    const category = await categoryService.deleteCategory(Number(id))

    if (category instanceof AppError) {
        next(category)
        return
    }
    ResponseHandler.ok(res, null, 'Category has deleted successfully')
}

export const getCategory = async (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    const { query } = req
    const category = await categoryService.getCategory(query)

    if (category instanceof AppError) {
        next(category)
        return
    }
    ResponseHandler.ok(res, category, 'Get category successfully')
}