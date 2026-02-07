import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import type { Database } from '@/types/database.types'

type ProductoUpdate = Database['public']['Tables']['productos']['Update']

/**
 * API Route para gestión de productos individuales
 * PATCH /api/admin/productos/[id] - Actualizar producto
 * DELETE /api/admin/productos/[id] - Eliminar producto
 */

export async function PATCH(
    request: Request,
    { params }: { params: { id: string } }
) {
    try {
        const supabase = await createClient()

        // Verificar autenticación
        const { data: { user } } = await supabase.auth.getUser()
        if (!user) {
            return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
        }

        const body = await request.json()
        const { id } = params

        // Actualizar producto
        const { data, error } = await supabase
            .from('productos')
            .update(body as ProductoUpdate)
            .eq('id', id)
            .select()
            .single()

        if (error) {
            console.error('Supabase error:', error)
            return NextResponse.json(
                { error: 'Error al actualizar el producto' },
                { status: 500 }
            )
        }

        return NextResponse.json({ success: true, data })
    } catch (error) {
        console.error('API error:', error)
        return NextResponse.json(
            { error: 'Error en la solicitud' },
            { status: 400 }
        )
    }
}

export async function DELETE(
    request: Request,
    { params }: { params: { id: string } }
) {
    try {
        const supabase = await createClient()

        // Verificar autenticación
        const { data: { user } } = await supabase.auth.getUser()
        if (!user) {
            return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
        }

        const { id } = params

        // Eliminar producto
        const { error } = await supabase
            .from('productos')
            .delete()
            .eq('id', id)

        if (error) {
            console.error('Supabase error:', error)
            return NextResponse.json(
                { error: 'Error al eliminar el producto' },
                { status: 500 }
            )
        }

        return NextResponse.json({ success: true })
    } catch (error) {
        console.error('API error:', error)
        return NextResponse.json(
            { error: 'Error en la solicitud' },
            { status: 400 }
        )
    }
}
