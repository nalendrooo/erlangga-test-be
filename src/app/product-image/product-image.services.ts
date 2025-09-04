import * as productImageRepository from './product-image.repository'
import * as productRepository from '../product/product.repository'
import { ERROR_CODE } from '../../interface'
import { AppError } from '../../middleware'

export const uploadProductImage = async (image: string[], productId: number) => {

    const product = await productRepository.getProductById(productId)

    if (!product) {
        return new AppError(ERROR_CODE.NOT_FOUND.code, 'Product not found')
    }

    await productImageRepository.createProductImage(image, productId)

    return product
}

export const uploadProductImageUpdate = async (image: string[], id: number) => {

    // const product = await productRepository.getProductById(productId)

    // if (!product) {
    //     return new AppError(ERROR_CODE.NOT_FOUND.code, 'Product not found')
    // }

    const product = await productImageRepository.updateProductImage(image[0], id)

    // await productImageRepository.deleteProductImage(productId)
    // await productImageRepository.createProductImage(image, productId)

    return product
}