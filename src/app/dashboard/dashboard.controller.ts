import { NextFunction, Request, Response } from "express"
import { ResponseHandler } from "../../utils/response-handler"
import { AppError } from "../../middleware"
import * as dashboardServices from "./dashboard.services"
import { ERROR_CODE } from "../../interface"

export const getDashboard = async (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    const dashboard = await dashboardServices.getDashboard()

    if (dashboard instanceof AppError) {
        next(dashboard)
        return
    }

    ResponseHandler.ok(res, dashboard, 'Get dashboard successfully')
}

export const getDashboardProduct = async (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    const dashboard = await dashboardServices.getDashboardProduct()

    if (dashboard instanceof AppError) {
        next(dashboard)
        return
    }

    ResponseHandler.ok(res, dashboard, 'Get dashboard products successfully')
}

export const getDownloadProduct = async (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    const { query } = req
    await dashboardServices.getDownloadProduct(res, query)


    // if (dashboard instanceof AppError) {
    //     next(dashboard)
    //     return
    // }

    // ResponseHandler.ok(res, dashboard, 'Get download products successfully')
}

export const getDownloadReport = async (
    req: Request,
    res: Response,
    next: NextFunction,
) => {
    const { query } = req
    await dashboardServices.getDownloadReport(res, query)


    // if (dashboard instanceof AppError) {
    //     next(dashboard)
    //     return
    // }

    // ResponseHandler.ok(res, dashboard, 'Get download products successfully')
}

