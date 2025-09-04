import * as stockRepository from './stock.repository'
import * as productRepository from '../product/product.repository'
import { AppError } from '../../middleware'
import { ERROR_CODE } from '../../interface'

export const updateStock = async (id: number, qty: number) => {

    const checkProduct = await productRepository.getProductById(id)

    if (!checkProduct) {
        return new AppError(ERROR_CODE.NOT_FOUND.code, 'Product not found')
    }

    await stockRepository.updateStock(id, qty)

    return checkProduct
}