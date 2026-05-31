import express from 'express'
import {
    registerUser,
    profile,
    loginUser,
    logout,
} from '../controllers/authControllers.js'
import { validate } from '../middleware/validate.js'
import { registerSchema, loginSchema } from '../schemas/authSchema.js'

const router = express.Router()

router.post('/register', validate(registerSchema), registerUser)

router.get('/profile', profile)

router.post('/login', validate(loginSchema), loginUser)

router.post('/logout', logout)

export default router
