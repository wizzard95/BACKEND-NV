import express from 'express'
import {
    createProduct,
    updateProduct,
    getProductById,
    getAllProducts,
    deleteProduct,
} from '../controllers/productsControllers.js'
import { validate } from '../middleware/validate.js'
import { productSchema } from '../schemas/productSchema.js'

const router = express.Router()

router.get('/', getAllProducts)

router.get('/:id', getProductById)

router.post('/', validate(productSchema), createProduct)
router.put('/:id', validate(productSchema.partial()), updateProduct)
router.delete('/:id', deleteProduct)

export default router
