import { z } from 'zod'

export const addToCartSchema = z.object({
  userId: z.string().min(1, 'El usuario es requerido'),
  productId: z.string().min(1, 'El producto es requerido'),
  quantity: z
    .number()
    .int('La cantidad debe ser un número entero')
    .min(1, 'La cantidad debe ser al menos 1')
    .default(1),
})

export const updateCartBodySchema = z.object({
  productId: z.string().min(1, 'El producto es requerido'),
  quantity: z
    .number()
    .int('La cantidad debe ser un número entero')
    .min(1, 'La cantidad debe ser al menos 1'),
})

export const removeFromCartBodySchema = z.object({
  productId: z.string().min(1, 'El producto es requerido'),
})
