import Link from 'next/link'
import { ExternalLink, MessageCircle } from 'lucide-react'
import { Card, CardContent, CardFooter } from '@/components/ui/Card/Card'
import Button from '@/components/ui/Button/Button'
import { formatPrice } from '@/lib/utils/format'
import { getWhatsAppLink, BULK_PURCHASE_MIN } from '@/lib/utils/constants'
import type { ProductoConCategoria } from '@/types/database.types'
import styles from './ProductCard.module.css'

interface ProductCardProps {
    producto: ProductoConCategoria
}

/**
 * Tarjeta de producto para el catálogo
 */
export default function ProductCard({ producto }: ProductCardProps) {
    const whatsAppLink = getWhatsAppLink(producto.nombre)

    return (
        <Card className={styles.card}>
            <div className={styles.imageContainer}>
                {producto.imagen_principal ? (
                    <img
                        src={producto.imagen_principal}
                        alt={producto.nombre}
                        className={styles.image}
                    />
                ) : (
                    <div className={styles.placeholderImage}>
                        {producto.nombre.slice(0, 2).toUpperCase()}
                    </div>
                )}
                {producto.destacado && (
                    <div className={styles.badge}>Destacado</div>
                )}
            </div>

            <CardContent className={styles.content}>
                <h3 className={styles.title}>{producto.nombre}</h3>
                {producto.categoria && (
                    <p className={styles.category}>{producto.categoria.nombre}</p>
                )}
                {producto.descripcion && (
                    <p className={styles.description}>{producto.descripcion}</p>
                )}
                <p className={styles.price}>{formatPrice(producto.precio)}</p>

                {producto.precio && (
                    <p className={styles.bulkInfo}>
                        💡 Compra {BULK_PURCHASE_MIN}+ piezas y obtén mejor precio
                    </p>
                )}
            </CardContent>

            <CardFooter className={styles.footer}>
                {producto.link_mercadolibre && (
                    <a
                        href={producto.link_mercadolibre}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ flex: 1 }}
                    >
                        <Button variant="primary" fullWidth>
                            <ExternalLink size={18} />
                            Mercado Libre
                        </Button>
                    </a>
                )}
                <a
                    href={whatsAppLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ flex: 1 }}
                >
                    <Button variant="secondary" fullWidth>
                        <MessageCircle size={18} />
                        WhatsApp
                    </Button>
                </a>
            </CardFooter>
        </Card>
    )
}
