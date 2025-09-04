import { Router } from 'express'
import { validateRequest } from '../../middleware/validate-request'
import { productCreateSchema, productUpdateStockSchema } from './product.request'
import { checkCodeProduct, createProduct, deleteProduct, getProduct, getProductById, updateProduct, updateStockProduct } from './product.controller'
import { verifyToken } from '../../middleware'

const route = Router()

route.get('/', verifyToken, getProduct)
route.post('/', validateRequest(productCreateSchema), createProduct)
route.get('/:id', getProductById)
route.patch('/:id', validateRequest(productCreateSchema), updateProduct)
route.patch('/:id/stock', validateRequest(productUpdateStockSchema), updateStockProduct)
route.delete('/:id', deleteProduct)
route.post('/code', checkCodeProduct)

export default route    