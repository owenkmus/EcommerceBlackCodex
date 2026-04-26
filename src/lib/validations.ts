import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
});

export const registerSchema = z.object({
  name: z.string().min(2, 'Nombre demasiado corto'),
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Las contraseñas no coinciden",
  path: ["confirmPassword"],
});

export const productSchema = z.object({
  name: z.string().min(3, 'Nombre requerido'),
  description: z.string().min(10, 'Descripción más detallada requerida'),
  price: z.number().min(0, 'Precio inválido'),
  category: z.string().min(1, 'Categoría requerida'),
  stock: z.number().min(0, 'Stock no puede ser negativo'),
  image: z.string().url('URL de imagen inválida'),
});

export const checkoutSchema = z.object({
  address: z.string().min(5, 'Dirección requerida'),
  city: z.string().min(2, 'Ciudad requerida'),
  zipCode: z.string().min(3, 'Código postal requerido'),
  country: z.string().min(2, 'País requerido'),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type ProductInput = z.infer<typeof productSchema>;
export type CheckoutInput = z.infer<typeof checkoutSchema>;
