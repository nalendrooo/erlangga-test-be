import { Router } from 'express'
import { getDashboard, getDashboardProduct, getDownloadProduct, getDownloadReport } from './dashboard.controller'
import { getCategory } from '../category/category.controller'
import { verifyToken } from '../../middleware'

const route = Router()

route.get('/', verifyToken, getDashboard)
route.get('/category', getCategory)
route.get('/product', getDashboardProduct)
route.get('/download-product', getDownloadProduct)
route.get('/download-report', getDownloadReport)

export default route    