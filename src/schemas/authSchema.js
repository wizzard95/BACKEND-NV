import { z } from 'zod'

export const registerSchema = z.object({
    username: z
        .string()
        .min(1, 'El nombre de usuario es requerido')
        .min(3, 'El nombre de usuario debe tener al menos 3 caracteres')
        .max(20, 'El nombre de usuario debe tener como máximo 20 caracteres'),
    email: z
        .string()
        .min(1, 'El email es requerido')
        .min(6, 'El email debe tener al menos 6 caracteres')
        .max(254, 'El email debe tener como máximo 254 caracteres')
        .email('Debe ser un email válido'),
    password: z
        .string()
        .min(1, 'La contraseña es requerida')
        .min(6, 'La contraseña debe tener al menos 6 caracteres [6-254 caracteres de longitud]')
        .max(254, 'La contraseña debe tener como máximo 254 caracteres'),
})

export const loginSchema = z.object({
    email: z
        .string()
        .min(1, 'El email es requerido')
        .min(6, 'El email debe tener al menos 6 caracteres')
        .max(254, 'El email debe tener como máximo 254 caracteres')
        .email('Debe ser un email válido'),
    password: z
        .string()
        .min(1, 'La contraseña es requerida')
        .min(6, 'La contraseña debe tener al menos 6 caracteres [6-254 caracteres de longitud]')
        .max(254, 'La contraseña debe tener como máximo 254 caracteres'),
})
