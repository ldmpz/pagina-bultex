import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

/**
 * Dashboard del Panel Administrativo
 * Requiere autenticación
 */
export default async function AdminDashboardPage() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        redirect('/admin/login')
    }

    // Obtener estadísticas
    const [
        { count: productosCount },
        { count: categoriasCount },
        { count: mensajesCount },
    ] = await Promise.all([
        supabase.from('productos').select('*', { count: 'exact', head: true }),
        supabase.from('categorias').select('*', { count: 'exact', head: true }),
        supabase.from('mensajes_contacto').select('*', { count: 'exact', head: true }).eq('leido', false),
    ])

    return (
        <div style={{ padding: '2rem' }}>
            <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '2rem' }}>
                Dashboard Administrativo
            </h1>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
                <div style={{ padding: '1.5rem', backgroundColor: '#f3f4f6', borderRadius: '0.5rem' }}>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '0.5rem' }}>
                        Productos
                    </h2>
                    <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#3b82f6' }}>
                        {productosCount || 0}
                    </p>
                </div>

                <div style={{ padding: '1.5rem', backgroundColor: '#f3f4f6', borderRadius: '0.5rem' }}>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '0.5rem' }}>
                        Categorías
                    </h2>
                    <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#10b981' }}>
                        {categoriasCount || 0}
                    </p>
                </div>

                <div style={{ padding: '1.5rem', backgroundColor: '#f3f4f6', borderRadius: '0.5rem' }}>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '0.5rem' }}>
                        Mensajes sin leer
                    </h2>
                    <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#f59e0b' }}>
                        {mensajesCount || 0}
                    </p>
                </div>
            </div>

            <div style={{ marginTop: '2rem' }}>
                <p>Panel administrativo en construcción. Aquí podrás gestionar productos, categorías y mensajes.</p>
            </div>
        </div>
    )
}
