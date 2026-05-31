import { z } from 'zod'

export const orderSchema = z.object({
  userId: z.string().min(1, 'El userId es requerido'),
  items: z
    .array(
      z.object({
        id: z.string().min(1, 'El id del producto es requerido'),
        name: z.string().min(1, 'El nombre del producto es requerido'),
        quantity: z.number().int().min(1, 'La cantidad debe ser al menos 1'),
        unit_price: z.number().min(0, 'El precio debe ser mayor o igual a 0'),
        imageUrl: z.string().optional(),
      })
    )
    .min(1, 'Se requiere al menos un producto'),
  payer: z.object({
    email: z.email('Email inválido'),
  }),
  shippingInfo: z.object({
    firstName: z.string().min(1, 'El nombre es requerido'),
    lastName: z.string().optional(),
    phone: z.string().min(1, 'El teléfono es requerido'),
    address: z.object({
      street: z.string().min(1, 'La calle es requerida'),
      number: z.string().optional(),
      city: z.string().min(1, 'La ciudad es requerida'),
      state: z.string().optional(),
      zipCode: z.string().optional(),
    }),
  }),
})
