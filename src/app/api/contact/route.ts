import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { mensajeContactoSchema } from '@/lib/validations/schemas'
import type { Database } from '@/types/database.types'

type MensajeContactoInsert = Database['public']['Tables']['mensajes_contacto']['Insert']

/**
 * API Route para manejar envío de mensajes de contacto
 * POST /api/contact
 */
export async function POST(request: Request) {
    try {
        const body = await request.json()

        // Validar datos con Zod
        const validatedData = mensajeContactoSchema.parse(body)

        // Insertar en Supabase
        const supabase = await createClient()
        const { data, error } = await supabase
            .from('mensajes_contacto')
            .insert(validatedData as MensajeContactoInsert)
            .select()
            .single()

        if (error) {
            console.error('Supabase error:', error)
            return NextResponse.json(
                { error: 'Error al guardar el mensaje' },
                { status: 500 }
            )
        }

        return NextResponse.json({ success: true, data }, { status: 201 })
    } catch (error) {
        console.error('API error:', error)
        return NextResponse.json(
            { error: 'Error en la solicitud' },
            { status: 400 }
        )
    }
}
