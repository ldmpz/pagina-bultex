'use client'

import { useState } from 'react'
import type { ProductoConCategoria } from '@/types/database.types'
import { formatPrice } from '@/lib/utils/format'
import styles from './ProductosTable.module.css'

interface ProductosTableProps {
    productos: ProductoConCategoria[]
}

export function ProductosTable({ productos }: ProductosTableProps) {
    const [filter, setFilter] = useState('')

    const filteredProductos = productos.filter(p =>
        p.nombre.toLowerCase().includes(filter.toLowerCase()) ||
        p.categoria?.nombre.toLowerCase().includes(filter.toLowerCase())
    )

    const handleDelete = async (id: string) => {
        if (!confirm('¿Estás seguro de eliminar este producto?')) return

        try {
            const response = await fetch(`/api/admin/productos/${id}`, {
                method: 'DELETE',
            })

            if (response.ok) {
                window.location.reload()
            } else {
                alert('Error al eliminar el producto')
            }
        } catch (error) {
            alert('Error al eliminar el producto')
        }
    }

    const toggleActive = async (id: string, currentStatus: boolean) => {
        try {
            const response = await fetch(`/api/admin/productos/${id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ activo: !currentStatus }),
            })

            if (response.ok) {
                window.location.reload()
            } else {
                alert('Error al actualizar el producto')
            }
        } catch (error) {
            alert('Error al actualizar el producto')
        }
    }

    return (
        <div className={styles.container}>
            <div className={styles.filterContainer}>
                <input
                    type="text"
                    placeholder="Buscar productos..."
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                    className={styles.filterInput}
                />
            </div>

            <div className={styles.tableWrapper}>
                <table className={styles.table}>
                    <thead>
                        <tr>
                            <th>Imagen</th>
                            <th>Nombre</th>
                            <th>Categoría</th>
                            <th>Precio</th>
                            <th>Estado</th>
                            <th>Destacado</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredProductos.length === 0 ? (
                            <tr>
                                <td colSpan={7} className={styles.empty}>
                                    No hay productos disponibles
                                </td>
                            </tr>
                        ) : (
                            filteredProductos.map((producto) => (
                                <tr key={producto.id}>
                                    <td>
                                        {producto.imagen_principal ? (
                                            <img
                                                src={producto.imagen_principal}
                                                alt={producto.nombre}
                                                className={styles.thumbnail}
                                            />
                                        ) : (
                                            <div className={styles.placeholder}>Sin imagen</div>
                                        )}
                                    </td>
                                    <td className={styles.nameCell}>{producto.nombre}</td>
                                    <td>{producto.categoria?.nombre || '-'}</td>
                                    <td>{formatPrice(producto.precio)}</td>
                                    <td>
                                        <button
                                            onClick={() => toggleActive(producto.id, producto.activo)}
                                            className={`${styles.statusBadge} ${producto.activo ? styles.statusActive : styles.statusInactive
                                                }`}
                                        >
                                            {producto.activo ? 'Activo' : 'Inactivo'}
                                        </button>
                                    </td>
                                    <td>
                                        {producto.destacado ? (
                                            <span className={styles.featuredBadge}>⭐</span>
                                        ) : (
                                            '-'
                                        )}
                                    </td>
                                    <td>
                                        <div className={styles.actions}>
                                            <a
                                                href={`/admin/productos/${producto.id}/editar`}
                                                className={styles.editButton}
                                            >
                                                Editar
                                            </a>
                                            <button
                                                onClick={() => handleDelete(producto.id)}
                                                className={styles.deleteButton}
                                            >
                                                Eliminar
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
