import Link from 'next/link'
import Image from 'next/image'
import { ShieldCheck, Package, Users, Clock } from 'lucide-react'
import styles from './page.module.css'
import Button from '@/components/ui/Button/Button'
import { getWhatsAppLink } from '@/lib/utils/constants'

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroPattern} />
        <div className={styles.heroContainer}>
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>
              Uniformes Industriales de{' '}
              <span className={styles.heroHighlight}>Alta Calidad</span>
            </h1>
            <p className={styles.heroDescription}>
              Especialistas en uniformes para todas las industrias. Calidad,
              durabilidad y diseño profesional que tu empresa necesita.
            </p>
            <div className={styles.heroActions}>
              <Link href="/catalogo">
                <Button variant="primary" size="large">
                  Ver Catálogo
                </Button>
              </Link>
              <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer">
                <Button variant="outline" size="large">
                  Cotizar por WhatsApp
                </Button>
              </a>
            </div>
          </div>
          <div className={styles.heroImage}>
            {/* Placeholder - Reemplazar con imagen real */}
            <div
              style={{
                width: '100%',
                height: '100%',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '1.5rem',
                fontWeight: 'bold',
              }}
            >
              Imagen Hero
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className={styles.features}>
        <div className={styles.featuresContainer}>
          <h2 className={styles.sectionTitle}>¿Por qué elegir BULTEX?</h2>
          <p className={styles.sectionSubtitle}>
            Más de 20 años de experiencia en el mercado de uniformes industriales
          </p>
          <div className={styles.featuresGrid}>
            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>
                <ShieldCheck size={32} />
              </div>
              <h3 className={styles.featureTitle}>Calidad Garantizada</h3>
              <p className={styles.featureDescription}>
                Productos certificados con los más altos estándares de calidad y
                durabilidad para uso industrial.
              </p>
            </div>

            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>
                <Package size={32} />
              </div>
              <h3 className={styles.featureTitle}>Amplio Catálogo</h3>
              <p className={styles.featureDescription}>
                Contamos con una extensa variedad de uniformes para diferentes
                industrias y necesidades específicas.
              </p>
            </div>

            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>
                <Users size={32} />
              </div>
              <h3 className={styles.featureTitle}>Compras al Mayoreo</h3>
              <p className={styles.featureDescription}>
                Descuentos especiales para compras de 3 piezas o más. Contáctanos
                para precios preferenciales.
              </p>
            </div>

            <div className={styles.featureCard}>
              <div className={styles.featureIcon}>
                <Clock size={32} />
              </div>
              <h3 className={styles.featureTitle}>Entrega Rápida</h3>
              <p className={styles.featureDescription}>
                Tiempos de entrega competitivos para que tu equipo esté equipado
                cuando lo necesites.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.cta}>
        <div className={styles.ctaContainer}>
          <h2 className={styles.ctaTitle}>¿Necesitas equipar a tu equipo?</h2>
          <p className={styles.ctaDescription}>
            Contáctanos para cotizaciones especiales en compras al mayoreo.
            Nuestros asesores te ayudarán a encontrar el uniforme perfecto para
            tu empresa.
          </p>
          <div className={styles.ctaActions}>
            <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer">
              <Button variant="secondary" size="large">
                Contactar por WhatsApp
              </Button>
            </a>
            <Link href="/contacto">
              <Button variant="ghost" size="large">
                Formulario de Contacto
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
