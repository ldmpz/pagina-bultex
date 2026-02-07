import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

/**
 * Middleware de Supabase para manejar autenticación
 * Protege rutas administrativas
 */
export async function updateSession(request: NextRequest) {
    let response = NextResponse.next({
        request: {
            headers: request.headers,
        },
    })

    const supabase = createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        {
            cookies: {
                getAll() {
                    return request.cookies.getAll()
                },
                setAll(cookiesToSet) {
                    cookiesToSet.forEach(({ name, value, options }) =>
                        request.cookies.set(name, value)
                    )
                    response = NextResponse.next({
                        request,
                    })
                    cookiesToSet.forEach(({ name, value, options }) =>
                        response.cookies.set(name, value, options)
                    )
                },
            },
        }
    )

    // Actualizar sesión
    await supabase.auth.getUser()

    // Proteger rutas /admin
    if (request.nextUrl.pathname.startsWith('/admin')) {
        const { data: { user } } = await supabase.auth.getUser()

        if (!user) {
            // Redirigir a login si no está autenticado
            return NextResponse.redirect(new URL('/admin/login', request.url))
        }
    }

    return response
}
