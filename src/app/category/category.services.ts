import { Kategori } from '@prisma/client'
import * as categoryRepository from './category.repository'
import * as productRepository from '../product/product.repository'
import { AppError } from '../../middleware'
import { ERROR_CODE, QueryParams } from '../../interface'

export const createCategory = async (nama: string) => {

    const category = await categoryRepository.createCategory(nama)

    return category
}

export const getCategory = async (query: QueryParams) => {

    const category = await categoryRepository.getCategory(query)

    return category
}

export const updateCategory = async (id: number, data: Kategori) => {

    const checkCategory = await categoryRepository.getCategoryById(id)

    if (!checkCategory) {
        return new AppError(ERROR_CODE.NOT_FOUND.code, 'Category not found!')
    }

    const category = await categoryRepository.updateCategory(id, data)

    return category
}

export const deleteCategory = async (id: number) => {

    const checkCategoryOnProduct = await productRepository.checkCategoryOnProduct(id)

    if (checkCategoryOnProduct > 0) {
        return new AppError(ERROR_CODE.BAD_REQUEST.code, 'Category has several products!')
    }

    const category = await categoryRepository.deleteCategory(id)

    return category
}