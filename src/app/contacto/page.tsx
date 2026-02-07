'use client'

import { useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Mail, Phone, MapPin, Send } from 'lucide-react'
import { mensajeContactoSchema, type MensajeContactoFormData } from '@/lib/validations/schemas'
import { Input, Textarea } from '@/components/ui/Input/Input'
import Button from '@/components/ui/Button/Button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card/Card'
import styles from './contacto.module.css'

export default function ContactoPage() {
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<MensajeContactoFormData>({
        resolver: zodResolver(mensajeContactoSchema),
    })

    const onSubmit = async (data: MensajeContactoFormData) => {
        setIsSubmitting(true)
        setSubmitStatus('idle')

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            })

            if (response.ok) {
                setSubmitStatus('success')
                reset()
            } else {
                setSubmitStatus('error')
            }
        } catch (error) {
            setSubmitStatus('error')
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <div className={styles.page}>
            <section className={styles.hero}>
                <div className={styles.heroContainer}>
                    <h1 className={styles.heroTitle}>Contáctanos</h1>
                    <p className={styles.heroSubtitle}>
                        Estamos aquí para ayudarte. Envíanos un mensaje y te responderemos pronto.
                    </p>
                </div>
            </section>

            <section className={styles.content}>
                <div className={styles.container}>
                    <div className={styles.grid}>
                        {/* Formulario */}
                        <div>
                            <Card>
                                <CardHeader>
                                    <CardTitle>Envíanos un mensaje</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
                                        <Input
                                            label="Nombre completo"
                                            {...register('nombre')}
                                            error={errors.nombre?.message}
                                            required
                                        />
                                        <Input
                                            label="Correo electrónico"
                                            type="email"
                                            {...register('email')}
                                            error={errors.email?.message}
                                            required
                                        />
                                        <Input
                                            label="Teléfono"
                                            type="tel"
                                            {...register('telefono')}
                                            error={errors.telefono?.message}
                                            helperText="Opcional"
                                        />
                                        <Textarea
                                            label="Mensaje"
                                            {...register('mensaje')}
                                            error={errors.mensaje?.message}
                                            required
                                            placeholder="Cuéntanos en qué podemos ayudarte..."
                                        />

                                        {submitStatus === 'success' && (
                                            <div className={styles.successMessage}>
                                                ✅ Mensaje enviado exitosamente. Te contactaremos pronto.
                                            </div>
                                        )}

                                        {submitStatus === 'error' && (
                                            <div className={styles.errorMessage}>
                                                ❌ Hubo un error al enviar el mensaje. Por favor, intenta nuevamente.
                                            </div>
                                        )}

                                        <Button
                                            type="submit"
                                            variant="primary"
                                            size="large"
                                            fullWidth
                                            loading={isSubmitting}
                                        >
                                            <Send size={20} />
                                            Enviar Mensaje
                                        </Button>
                                    </form>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Información de Contacto */}
                        <div className={styles.infoSection}>
                            <Card className={styles.infoCard}>
                                <CardContent className={styles.infoContent}>
                                    <div className={styles.infoIcon}>
                                        <Mail size={32} />
                                    </div>
                                    <h3 className={styles.infoTitle}>Correo Electrónico</h3>
                                    <p className={styles.infoText}>contacto@bultex.com.mx</p>
                                    <p className={styles.infoText}>ventas@bultex.com.mx</p>
                                </CardContent>
                            </Card>

                            <Card className={styles.infoCard}>
                                <CardContent className={styles.infoContent}>
                                    <div className={styles.infoIcon}>
                                        <Phone size={32} />
                                    </div>
                                    <h3 className={styles.infoTitle}>Teléfono</h3>
                                    <p className={styles.infoText}>+52 (XX) XXXX-XXXX</p>
                                    <p className={styles.infoText}>Lun - Vie: 9:00 AM - 6:00 PM</p>
                                </CardContent>
                            </Card>

                            <Card className={styles.infoCard}>
                                <CardContent className={styles.infoContent}>
                                    <div className={styles.infoIcon}>
                                        <MapPin size={32} />
                                    </div>
                                    <h3 className={styles.infoTitle}>Ubicación</h3>
                                    <p className={styles.infoText}>Ciudad de México, México</p>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
