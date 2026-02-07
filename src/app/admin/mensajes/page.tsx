import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import styles from './mensajes.module.css'

/**
 * Página de visualización de mensajes de contacto
 */
export default async function MensajesAdminPage() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        redirect('/admin/login')
    }

    // Obtener todos los mensajes
    const { data: mensajes, error } = await supabase
        .from('mensajes_contacto')
        .select('*')
        .order('created_at', { ascending: false })

    if (error) {
        console.error('Error fetching messages:', error)
    }

    const handleMarkAsRead = async (id: string) => {
        'use server'
        const supabase = await createClient()
        await supabase
            .from('mensajes_contacto')
            .update({ leido: true })
            .eq('id', id)
    }

    return (
        <div className={styles.page}>
            <div className={styles.header}>
                <h1 className={styles.title}>Mensajes de Contacto</h1>
                <div className={styles.stats}>
                    Total: {mensajes?.length || 0} |
                    Sin leer: {mensajes?.filter(m => !m.leido).length || 0}
                </div>
            </div>

            <div className={styles.messagesList}>
                {mensajes && mensajes.length > 0 ? (
                    mensajes.map((mensaje) => (
                        <div
                            key={mensaje.id}
                            className={`${styles.messageCard} ${!mensaje.leido ? styles.unread : ''
                                }`}
                        >
                            <div className={styles.messageHeader}>
                                <div className={styles.senderInfo}>
                                    <h3 className={styles.senderName}>{mensaje.nombre}</h3>
                                    <span className={styles.senderEmail}>{mensaje.email}</span>
                                    {mensaje.telefono && (
                                        <span className={styles.senderPhone}> • {mensaje.telefono}</span>
                                    )}
                                </div>
                                <div className={styles.messageDate}>
                                    {new Date(mensaje.created_at).toLocaleString('es-MX')}
                                </div>
                            </div>
                            <div className={styles.messageBody}>
                                {mensaje.mensaje}
                            </div>
                            <div className={styles.messageFooter}>
                                {!mensaje.leido && (
                                    <form action={handleMarkAsRead.bind(null, mensaje.id)}>
                                        <button type="submit" className={styles.markReadButton}>
                                            Marcar como leído
                                        </button>
                                    </form>
                                )}
                                <a
                                    href={`mailto:${mensaje.email}`}
                                    className={styles.replyButton}
                                >
                                    Responder por email
                                </a>
                                {mensaje.telefono && (
                                    <a
                                        href={`https://wa.me/${mensaje.telefono.replace(/\D/g, '')}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={styles.whatsappButton}
                                    >
                                        WhatsApp
                                    </a>
                                )}
                            </div>
                        </div>
                    ))
                ) : (
                    <div className={styles.empty}>
                        <p>No hay mensajes de contacto</p>
                    </div>
                )}
            </div>
        </div>
    )
}
