import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { ProductosTable } from '@/components/admin/ProductosTable'
import styles from './productos.module.css'

/**
 * Página de gestión de productos del panel admin
 */
export default async function ProductosAdminPage() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        redirect('/admin/login')
    }

    // Obtener productos con sus categorías
    const { data: productos, error } = await supabase
        .from('productos')
        .select(`
      *,
      categoria:categorias(*)
    `)
        .order('orden', { ascending: true })
        .order('created_at', { ascending: false })

    if (error) {
        console.error('Error fetching products:', error)
    }

    return (
        <div className={styles.page}>
            <div className={styles.header}>
                <h1 className={styles.title}>Gestión de Productos</h1>
                <a href="/admin/productos/nuevo" className={styles.createButton}>
                    + Nuevo Producto
                </a>
            </div>

            <ProductosTable productos={productos || []} />
        </div>
    )
}
