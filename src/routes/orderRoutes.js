import express from 'express'
import { createOrder } from '../controllers/orderControllers.js'
import { validate } from '../middleware/validate.js'
import { orderSchema } from '../schemas/orderSchema.js'

const router = express.Router()

router.post('/create', validate(orderSchema), createOrder)

export default router
