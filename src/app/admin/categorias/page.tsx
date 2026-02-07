import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import styles from './categorias.module.css'

/**
 * Página de gestión de categorías
 */
export default async function CategoriasAdminPage() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        redirect('/admin/login')
    }

    // Obtener categorías
    const { data: categorias, error } = await supabase
        .from('categorias')
        .select('*')
        .order('orden', { ascending: true })

    if (error) {
        console.error('Error fetching categories:', error)
    }

    return (
        <div className={styles.page}>
            <div className={styles.header}>
                <h1 className={styles.title}>Gestión de Categorías</h1>
                <button className={styles.createButton}>
                    + Nueva Categoría
                </button>
            </div>

            <div className={styles.grid}>
                {categorias && categorias.length > 0 ? (
                    categorias.map((categoria) => (
                        <div key={categoria.id} className={styles.card}>
                            <div className={styles.cardHeader}>
                                <h3 className={styles.cardTitle}>{categoria.nombre}</h3>
                                <span className={`${styles.badge} ${categoria.activo ? styles.badgeActive : styles.badgeInactive}`}>
                                    {categoria.activo ? 'Activo' : 'Inactivo'}
                                </span>
                            </div>
                            {categoria.descripcion && (
                                <p className={styles.description}>{categoria.descripcion}</p>
                            )}
                            <div className={styles.cardFooter}>
                                <button className={styles.editButton}>Editar</button>
                                <button className={styles.deleteButton}>Eliminar</button>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className={styles.empty}>
                        <p>No hay categorías disponibles</p>
                    </div>
                )}
            </div>
        </div>
    )
}
