import type { Metadata } from 'next'
import { createClient } from '@/lib/supabase/server'
import ProductCard from '@/components/sections/ProductCard/ProductCard'
import { Loading } from '@/components/ui/Loading/Loading'
import styles from './catalogo.module.css'

export const metadata: Metadata = {
    title: 'Catálogo de Productos',
    description: 'Explora nuestro amplio catálogo de uniformes industriales de alta calidad.',
}

export default async function CatalogoPage() {
    const supabase = await createClient()

    // Obtener productos activos
    const { data: productos, error } = await supabase
        .from('productos')
        .select('*, categoria:categorias(*)')
        .eq('activo', true)
        .order('orden', { ascending: true })
        .order('created_at', { ascending: false })

    if (error) {
        console.error('Error fetching products:', error)
    }

    return (
        <div className={styles.page}>
            <section className={styles.hero}>
                <div className={styles.heroContainer}>
                    <h1 className={styles.heroTitle}>Nuestro Catálogo</h1>
                    <p className={styles.heroSubtitle}>
                        Uniformes industriales de alta calidad para todas las industrias
                    </p>
                </div>
            </section>

            <section className={styles.content}>
                <div className={styles.container}>
                    {productos && productos.length > 0 ? (
                        <div className={styles.grid}>
                            {productos.map((producto: any) => (
                                <ProductCard key={producto.id} producto={producto} />
                            ))}
                        </div>
                    ) : (
                        <div className={styles.empty}>
                            <p className={styles.emptyText}>
                                Por el momento no hay productos disponibles. Por favor, contáctanos
                                para más información.
                            </p>
                        </div>
                    )}
                </div>
            </section>
        </div>
    )
}
