import Joi from 'joi'

import { joiGeneralMessage } from '../../utils/joi'

export const productCreateSchema = Joi.object({
    nama: Joi.string().required().messages(joiGeneralMessage),
    kategoriId: Joi.number().required().messages(joiGeneralMessage),
    kode: Joi.string().required().messages(joiGeneralMessage),
    stok: Joi.number().messages(joiGeneralMessage),
})

export const productUpdateStockSchema = Joi.object({
    jumlah: Joi.number().required().messages(joiGeneralMessage),
})
