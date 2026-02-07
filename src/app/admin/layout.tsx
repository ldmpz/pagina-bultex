export default function AdminLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div style={{ display: 'flex', minHeight: '100vh' }}>
            {/* Sidebar placeholder */}
            <aside style={{ width: '250px', backgroundColor: '#1f2937', color: 'white', padding: '1rem' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '2rem' }}>
                    BULTEX Admin
                </h2>
                <nav>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                        <li style={{ marginBottom: '0.5rem' }}>
                            <a href="/admin" style={{ color: 'white', textDecoration: 'none' }}>
                                Dashboard
                            </a>
                        </li>
                        <li style={{ marginBottom: '0.5rem' }}>
                            <a href="/admin/productos" style={{ color: 'white', textDecoration: 'none' }}>
                                Productos
                            </a>
                        </li>
                        <li style={{ marginBottom: '0.5rem' }}>
                            <a href="/admin/categorias" style={{ color: 'white', textDecoration: 'none' }}>
                                Categorías
                            </a>
                        </li>
                        <li style={{ marginBottom: '0.5rem' }}>
                            <a href="/admin/mensajes" style={{ color: 'white', textDecoration: 'none' }}>
                                Mensajes
                            </a>
                        </li>
                    </ul>
                </nav>
            </aside>

            {/* Main content */}
            <main style={{ flex: 1, backgroundColor: '#fff' }}>
                {children}
            </main>
        </div>
    )
}
