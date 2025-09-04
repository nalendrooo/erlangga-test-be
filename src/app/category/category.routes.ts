import { Router } from 'express'
import { validateRequest } from '../../middleware/validate-request'
import { categoryCreateSchema, categoryUpdateSchema } from './category.request'
import { createCategory, deleteCategory, getCategory, updateCategory } from './category.controller'
import { verifyToken } from '../../middleware'

const route = Router()

route.get('/', verifyToken, getCategory)
route.post('/', validateRequest(categoryCreateSchema), createCategory)
route.patch('/:id', validateRequest(categoryUpdateSchema), updateCategory)
route.delete('/:id', deleteCategory)

export default route    