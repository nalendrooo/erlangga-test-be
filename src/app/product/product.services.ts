import { Produk } from '@prisma/client'
import * as productRepository from './product.repository'
import * as stockRepository from '../stock/stock.repository'
import * as productImageRepository from '../product-image/product-image.repository'
import { AppError } from '../../middleware'
import { ERROR_CODE, QueryParams } from '../../interface'
import { IBodyProduct } from './product.model'

export const createProduct = async (data: IBodyProduct) => {

    const checkCodeProduct = await productRepository.checkCodeProduct(data.kode)

    if (!!checkCodeProduct) {
        return new AppError(ERROR_CODE.BAD_REQUEST.code, 'Product code already exists')
    }

    const product = await productRepository.createProduct(data)

    await stockRepository.createStock(product.id, data.stok || 0)

    return product
}

export const updateProduct = async (id: number, data: Produk) => {

    const checkProduct = await productRepository.getProductById(id)

    if (!checkProduct) {
        return new AppError(ERROR_CODE.NOT_FOUND.code, 'Product not found')
    }

    const checkCodeProduct = await productRepository.checkCodeProduct(data.kode)

    if (checkProduct?.kode !== data.kode && !!checkCodeProduct) {
        return new AppError(ERROR_CODE.BAD_REQUEST.code, 'Product code already exists')
    }


    const product = await productRepository.updateProductById(id, data)

    return product
}


export const deleteProduct = async (id: number) => {
    const checkProduct = await productRepository.getProductById(id)

    if (!checkProduct) {
        return new AppError(ERROR_CODE.NOT_FOUND.code, 'Product not found')
    }

    await productImageRepository.deleteProductImage(id)

    await stockRepository.deleteStockProduct(id)

    return await productRepository.deleteProductById(id)
}

export const updateStockProduct = async (
    id: number,
    qty: number
) => {
    const checkProduct = await productRepository.getProductById(id)

    if (!checkProduct) {
        return new AppError(ERROR_CODE.NOT_FOUND.code, 'Product not found')
    }

    await stockRepository.updateStock(id, qty)

    return checkProduct
}

export const getProduct = async (query: QueryParams) => {
    return await productRepository.getProduct(query)
}
export const getProductById = async (id: number) => {

    const product = await productRepository.getProductById(id)
    if (!product) {
        return new AppError(ERROR_CODE.NOT_FOUND.code, 'Product not found')
    }
    return product
}

export const checkCodeProduct = async (kode: string, id?: number) => {

    let result = 0

    //Jika id ada (update) 
    if (id) {
        const product = await productRepository.getProductById(id)

        //Jika kode sama tidak apa apa
        if (product && product.kode === kode) {
            result = 0
        } else {

            //Jika kode beda
            const checkCodeProduct = await productRepository.checkCodeProduct(kode)

            //Jika koode beda dan sudah dipakai
            if (checkCodeProduct) {
                return 1
            } else {
                //Jika koode beda dan belum dipakai
                result = 0
            }
        }
    } else {

        //Jika id null (create)
        const checkCodeProduct = await productRepository.checkCodeProduct(kode)

        //Jika dan sudah dipakai
        if (checkCodeProduct) {
            return 1
        }
    }

    return result
}