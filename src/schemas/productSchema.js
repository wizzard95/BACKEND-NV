import { z } from 'zod'

export const productSchema = z.object({
    name: z
        .string()
        .min(3, 'El nombre debe tener al menos 3 caracteres')
        .max(50, 'El nombre debe tener como máximo 50 caracteres'),
    description: z
        .string()
        .min(50, 'La descripción debe tener al menos 50 caracteres')
        .max(500, 'La descripción debe tener como máximo 500 caracteres'),
    price: z.number().min(0, 'El precio debe ser mayor o igual a 0'),
    stock: z
        .number()
        .min(0, 'El stock debe ser mayor o igual a 0')
        .int('El stock debe ser un número entero'),
    imageUrl: z.url('La URL de la imagen no es válida'),
})
