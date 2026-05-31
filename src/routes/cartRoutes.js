import express from 'express'
import {
    addToCart,
    getCart,
    updateCart,
    removeProductFromCart,
    clearCart,
    getCartTotal,
} from '../controllers/cartControllers.js'
import { validate } from '../middleware/validate.js'
import {
    addToCartSchema,
    updateCartBodySchema,
    removeFromCartBodySchema,
} from '../schemas/cartSchema.js'

const router = express.Router()

router.get('/get/:userId', getCart)

router.get('/total/:userId', getCartTotal)

router.put('/update/:userId', validate(updateCartBodySchema), updateCart)

router.delete(
    '/removeProduct/:userId',
    validate(removeFromCartBodySchema),
    removeProductFromCart
)

router.delete('/clear/:userId', clearCart)

router.post('/add', validate(addToCartSchema), addToCart)

export default router
