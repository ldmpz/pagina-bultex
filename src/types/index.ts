/**
 * Tipos TypeScript para BULTEX
 */

export interface Producto {
    id: string
    nombre: string
    slug: string
    descripcion: string | null
    precio: number | null
    categoria_id: string | null
    imagen_principal: string | null
    imagenes: string[]
    link_mercadolibre: string | null
    link_whatsapp: string | null
    atributos: Record<string, any>
    activo: boolean
    destacado: boolean
    orden: number
    created_at: string
    updated_at: string
}

export interface Categoria {
    id: string
    nombre: string
    slug: string
    descripcion: string | null
    imagen_url: string | null
    orden: number
    activo: boolean
    created_at: string
    updated_at: string
}

export interface MensajeContacto {
    id: string
    nombre: string
    email: string
    telefono: string | null
    mensaje: string
    leido: boolean
    created_at: string
}

export interface Configuracion {
    id: string
    clave: string
    valor: string | null
    tipo: string
    descripcion: string | null
    updated_at: string
}

export interface AdminUsuario {
    id: string
    nombre: string | null
    rol: string
    created_at: string
}
