import Joi from 'joi'

import { joiGeneralMessage } from '../../utils/joi'

export const createUserSchema = Joi.object({
    nama: Joi.string().required().messages(joiGeneralMessage),
    email: Joi.string().email().required().messages(joiGeneralMessage),
    password: Joi.string().required().min(8).max(12).messages(joiGeneralMessage),
})

export const loginUserSchema = Joi.object({
    email: Joi.string().email().required().messages(joiGeneralMessage),
    password: Joi.string().required().min(8).max(12).messages(joiGeneralMessage),
})

export const logoutUserSchema = Joi.object({
    token: Joi.string().required().messages(joiGeneralMessage),
})