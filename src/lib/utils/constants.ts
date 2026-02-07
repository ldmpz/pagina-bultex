/**
 * Constantes de la aplicación
 */

// WhatsApp
export const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '52XXXXXXXXXX'
export const WHATSAPP_BASE_MESSAGE = process.env.NEXT_PUBLIC_WHATSAPP_MESSAGE || 'Hola, estoy interesado en comprar uniformes BULTEX'

/**
 * Genera un enlace de WhatsApp con mensaje personalizado
 */
export function getWhatsAppLink(productName?: string): string {
    const message = productName
        ? `Hola, estoy interesado en el producto: ${productName}`
        : WHATSAPP_BASE_MESSAGE

    const encodedMessage = encodeURIComponent(message)
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`
}

// Site Info
export const SITE_NAME = process.env.NEXT_PUBLIC_SITE_NAME || 'BULTEX - Uniformes Industriales'
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://bultex.com'
export const SITE_DESCRIPTION = 'Especialistas en uniformes industriales de alta calidad. Amplio catálogo de productos para todas las industrias.'

// Bulk Purchase Threshold
export const BULK_PURCHASE_MIN = 3

// Pagination
export const PRODUCTS_PER_PAGE = 12
export const MESSAGES_PER_PAGE = 20

// Image Upload
export const MAX_IMAGE_SIZE = 5 * 1024 * 1024 // 5MB
export const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp']

// Navigation
export const NAV_LINKS = [
    { href: '/', label: 'Inicio' },
    { href: '/nosotros', label: 'Nosotros' },
    { href: '/catalogo', label: 'Catálogo' },
    { href: '/contacto', label: 'Contacto' },
] as const

// Admin Navigation
export const ADMIN_NAV_LINKS = [
    { href: '/admin', label: 'Dashboard', icon: 'LayoutDashboard' },
    { href: '/admin/productos', label: 'Productos', icon: 'Package' },
    { href: '/admin/categorias', label: 'Categorías', icon: 'FolderTree' },
    { href: '/admin/mensajes', label: 'Mensajes', icon: 'Mail' },
    { href: '/admin/configuracion', label: 'Configuración', icon: 'Settings' },
] as const
