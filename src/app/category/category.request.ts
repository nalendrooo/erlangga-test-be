import Joi from 'joi'

import { joiGeneralMessage } from '../../utils/joi'

export const categoryCreateSchema = Joi.object({
    nama: Joi.string().required().messages(joiGeneralMessage),
})

export const categoryUpdateSchema = Joi.object({
    nama: Joi.string().required().messages(joiGeneralMessage),
})