export type Json =
    | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[]

export interface Database {
    public: {
        Tables: {
            categorias: {
                Row: {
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
                Insert: {
                    id?: string
                    nombre: string
                    slug: string
                    descripcion?: string | null
                    imagen_url?: string | null
                    orden?: number
                    activo?: boolean
                    created_at?: string
                    updated_at?: string
                }
                Update: {
                    id?: string
                    nombre?: string
                    slug?: string
                    descripcion?: string | null
                    imagen_url?: string | null
                    orden?: number
                    activo?: boolean
                    created_at?: string
                    updated_at?: string
                }
            }
            productos: {
                Row: {
                    id: string
                    nombre: string
                    slug: string
                    descripcion: string | null
                    precio: number | null
                    categoria_id: string | null
                    imagen_principal: string | null
                    imagenes: Json
                    link_mercadolibre: string | null
                    link_whatsapp: string | null
                    atributos: Json
                    activo: boolean
                    destacado: boolean
                    orden: number
                    created_at: string
                    updated_at: string
                }
                Insert: {
                    id?: string
                    nombre: string
                    slug: string
                    descripcion?: string | null
                    precio?: number | null
                    categoria_id?: string | null
                    imagen_principal?: string | null
                    imagenes?: Json
                    link_mercadolibre?: string | null
                    link_whatsapp?: string | null
                    atributos?: Json
                    activo?: boolean
                    destacado?: boolean
                    orden?: number
                    created_at?: string
                    updated_at?: string
                }
                Update: {
                    id?: string
                    nombre?: string
                    slug?: string
                    descripcion?: string | null
                    precio?: number | null
                    categoria_id?: string | null
                    imagen_principal?: string | null
                    imagenes?: Json
                    link_mercadolibre?: string | null
                    link_whatsapp?: string | null
                    atributos?: Json
                    activo?: boolean
                    destacado?: boolean
                    orden?: number
                    created_at?: string
                    updated_at?: string
                }
            }
            mensajes_contacto: {
                Row: {
                    id: string
                    nombre: string
                    email: string
                    telefono: string | null
                    mensaje: string
                    leido: boolean
                    created_at: string
                }
                Insert: {
                    id?: string
                    nombre: string
                    email: string
                    telefono?: string | null
                    mensaje: string
                    leido?: boolean
                    created_at?: string
                }
                Update: {
                    id?: string
                    nombre?: string
                    email?: string
                    telefono?: string | null
                    mensaje?: string
                    leido?: boolean
                    created_at?: string
                }
            }
            configuracion: {
                Row: {
                    id: string
                    clave: string
                    valor: string | null
                    tipo: string
                    descripcion: string | null
                    updated_at: string
                }
                Insert: {
                    id?: string
                    clave: string
                    valor?: string | null
                    tipo?: string
                    descripcion?: string | null
                    updated_at?: string
                }
                Update: {
                    id?: string
                    clave?: string
                    valor?: string | null
                    tipo?: string
                    descripcion?: string | null
                    updated_at?: string
                }
            }
            admin_usuarios: {
                Row: {
                    id: string
                    nombre: string | null
                    rol: string
                    created_at: string
                }
                Insert: {
                    id: string
                    nombre?: string | null
                    rol?: string
                    created_at?: string
                }
                Update: {
                    id?: string
                    nombre?: string | null
                    rol?: string
                    created_at?: string
                }
            }
        }
    }
}

// Helper types
export type Categoria = Database['public']['Tables']['categorias']['Row']
export type Producto = Database['public']['Tables']['productos']['Row']
export type MensajeContacto = Database['public']['Tables']['mensajes_contacto']['Row']
export type Configuracion = Database['public']['Tables']['configuracion']['Row']
export type AdminUsuario = Database['public']['Tables']['admin_usuarios']['Row']

// Product with category populated
export type ProductoConCategoria = Producto & {
    categoria?: Categoria | null
}
