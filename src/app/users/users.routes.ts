import { Router } from 'express'
import { checkEmailExist, createUser, loginUser, logoutUser } from './users.controller'
import { validateRequest } from '../../middleware/validate-request'
import { createUserSchema, loginUserSchema } from './users.request'
import { verifyToken } from '../../middleware/verify-token'

const route = Router()

route.post('/', validateRequest(createUserSchema), createUser)
route.post('/login', validateRequest(loginUserSchema), loginUser)
route.delete('/logout', verifyToken, logoutUser)
route.post('/check-email', checkEmailExist)

export default route    