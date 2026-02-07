import { z } from 'zod'

/**
 * Validación de formularios con Zod
 * Schemas reutilizables para frontend y backend
 */

// Producto Schema
export const productoSchema = z.object({
    nombre: z.string().min(3, 'El nombre debe tener al menos 3 caracteres').max(200, 'El nombre es muy largo'),
    slug: z.string().min(3, 'El slug debe tener al menos 3 caracteres').max(200, 'El slug es muy largo'),
    descripcion: z.string().optional().nullable(),
    precio: z.number().min(0, 'El precio no puede ser negativo').optional().nullable(),
    categoria_id: z.string().uuid('Categoría inválida').optional().nullable(),
    imagen_principal: z.string().url('URL de imagen inválida').optional().nullable(),
    link_mercadolibre: z.string().url('URL de Mercado Libre inválida').optional().nullable(),
    link_whatsapp: z.string().optional().nullable(),
    activo: z.boolean().default(true),
    destacado: z.boolean().default(false),
    orden: z.number().int().min(0).default(0),
})

export type ProductoFormData = z.infer<typeof productoSchema>

// Categoría Schema
export const categoriaSchema = z.object({
    nombre: z.string().min(3, 'El nombre debe tener al menos 3 caracteres').max(100, 'El nombre es muy largo'),
    slug: z.string().min(3, 'El slug debe tener al menos 3 caracteres').max(100, 'El slug es muy largo'),
    descripcion: z.string().optional().nullable(),
    imagen_url: z.string().url('URL de imagen inválida').optional().nullable(),
    orden: z.number().int().min(0).default(0),
    activo: z.boolean().default(true),
})

export type CategoriaFormData = z.infer<typeof categoriaSchema>

// Mensaje de Contacto Schema
export const mensajeContactoSchema = z.object({
    nombre: z.string().min(2, 'El nombre debe tener al menos 2 caracteres').max(100, 'El nombre es muy largo'),
    email: z.string().email('Email inválido').max(255, 'El email es muy largo'),
    telefono: z.string().max(20, 'El teléfono es muy largo').optional().nullable(),
    mensaje: z.string().min(10, 'El mensaje debe tener al menos 10 caracteres').max(1000, 'El mensaje es muy largo'),
})

export type MensajeContactoFormData = z.infer<typeof mensajeContactoSchema>

// Login Schema
export const loginSchema = z.object({
    email: z.string().email('Email inválido'),
    password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
})

export type LoginFormData = z.infer<typeof loginSchema>

// Configuración Schema
export const configuracionSchema = z.object({
    clave: z.string().min(1, 'La clave es requerida'),
    valor: z.string().optional().nullable(),
    tipo: z.enum(['text', 'number', 'boolean', 'json']).default('text'),
    descripcion: z.string().optional().nullable(),
})

export type ConfiguracionFormData = z.infer<typeof configuracionSchema>
