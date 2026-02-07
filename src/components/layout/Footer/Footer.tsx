import React from 'react'
import Link from 'next/link'
import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react'
import styles from './Footer.module.css'
import { NAV_LINKS, SITE_NAME } from '@/lib/utils/constants'

/**
 * Footer corporativo del sitio
 */
export default function Footer() {
    const currentYear = new Date().getFullYear()

    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.grid}>
                    {/* Información de la Empresa */}
                    <div className={styles.section}>
                        <h3 className={styles.sectionTitle}>BULTEX</h3>
                        <p className={styles.sectionText}>
                            Especialistas en uniformes industriales de alta calidad.
                            Amplio catálogo de productos para todas las industrias.
                        </p>
                        <div className={styles.socialLinks}>
                            <a
                                href="https://facebook.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.socialLink}
                                aria-label="Facebook"
                            >
                                <Facebook size={20} />
                            </a>
                            <a
                                href="https://instagram.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.socialLink}
                                aria-label="Instagram"
                            >
                                <Instagram size={20} />
                            </a>
                            <a
                                href="https://linkedin.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.socialLink}
                                aria-label="LinkedIn"
                            >
                                <Linkedin size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Enlaces Rápidos */}
                    <div className={styles.section}>
                        <h3 className={styles.sectionTitle}>Enlaces Rápidos</h3>
                        <ul className={styles.linkList}>
                            {NAV_LINKS.map((link) => (
                                <li key={link.href}>
                                    <Link href={link.href} className={styles.link}>
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contacto */}
                    <div className={styles.section}>
                        <h3 className={styles.sectionTitle}>Contacto</h3>
                        <ul className={styles.linkList}>
                            <li className={styles.sectionText}>
                                <Mail size={16} style={{ display: 'inline-block', marginRight: '8px' }} />
                                contacto@bultex.com.mx
                            </li>
                            <li className={styles.sectionText}>
                                <Phone size={16} style={{ display: 'inline-block', marginRight: '8px' }} />
                                +52 (XX) XXXX-XXXX
                            </li>
                            <li className={styles.sectionText}>
                                <MapPin size={16} style={{ display: 'inline-block', marginRight: '8px' }} />
                                Ciudad de México, México
                            </li>
                        </ul>
                    </div>

                    {/* Horario */}
                    <div className={styles.section}>
                        <h3 className={styles.sectionTitle}>Horario de Atención</h3>
                        <p className={styles.sectionText}>
                            Lunes a Viernes<br />
                            9:00 AM - 6:00 PM
                        </p>
                        <p className={styles.sectionText}>
                            Sábado<br />
                            9:00 AM - 2:00 PM
                        </p>
                    </div>
                </div>

                <div className={styles.divider} />

                <div className={styles.bottom}>
                    <p className={styles.copyright}>
                        © {currentYear} {SITE_NAME}. Todos los derechos reservados.
                    </p>
                    <ul className={styles.bottomLinks}>
                        <li>
                            <Link href="/privacidad" className={styles.link}>
                                Privacidad
                            </Link>
                        </li>
                        <li>
                            <Link href="/terminos" className={styles.link}>
                                Términos
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>
        </footer>
    )
}
