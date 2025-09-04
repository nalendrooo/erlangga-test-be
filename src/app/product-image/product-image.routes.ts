import { Router } from 'express'
import { upload } from '../../middleware'
import { uploadImageProduct, uploadImageProductUpdate } from './product-image.controller'

const route = Router()

route.post('/:id/upload', upload.array('image'), uploadImageProduct)
route.post('/:id/upload/update', upload.array('image'), uploadImageProductUpdate)

export default route    