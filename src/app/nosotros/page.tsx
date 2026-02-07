import type { Metadata } from 'next'
import styles from './nosotros.module.css'

export const metadata: Metadata = {
    title: 'Nosotros',
    description: 'Conoce más sobre BULTEX, líderes en uniformes industriales en México con más de 20 años de experiencia.',
}

export default function NosotrosPage() {
    return (
        <div className={styles.page}>
            <section className={styles.hero}>
                <div className={styles.heroContainer}>
                    <h1 className={styles.heroTitle}>Sobre BULTEX</h1>
                    <p className={styles.heroSubtitle}>
                        Líderes en uniformes industriales desde hace más de 20 años
                    </p>
                </div>
            </section>

            <section className={styles.content}>
                <div className={styles.container}>
                    <div className={styles.grid}>
                        <div className={styles.textContent}>
                            <h2 className={styles.sectionTitle}>Nuestra Historia</h2>
                            <p className={styles.paragraph}>
                                BULTEX nace en el año 2000 con la visión de ofrecer uniformes
                                industriales de la más alta calidad para empresas de todos los
                                sectores. Durante más de 20 años, hemos trabajado arduamente
                                para convertirnos en el proveedor de confianza de cientos de
                                empresas en todo México.
                            </p>
                            <p className={styles.paragraph}>
                                Nuestra experiencia nos ha permitido entender las necesidades
                                específicas de cada industria, ofreciendo soluciones
                                personalizadas que combinan seguridad, comodidad y
                                profesionalismo.
                            </p>
                        </div>
                        <div className={styles.imageBox}>
                            <div className={styles.placeholderImage}>Imagen Historia</div>
                        </div>
                    </div>

                    <div className={styles.grid}>
                        <div className={styles.imageBox}>
                            <div className={styles.placeholderImage}>Imagen Misión</div>
                        </div>
                        <div className={styles.textContent}>
                            <h2 className={styles.sectionTitle}>Nuestra Misión</h2>
                            <p className={styles.paragraph}>
                                Proporcionar uniformes industriales de excelente calidad que
                                garanticen la seguridad y comodidad de los trabajadores,
                                contribuyendo al profesionalismo y productividad de las empresas
                                mexicanas.
                            </p>
                        </div>
                    </div>

                    <div className={styles.grid}>
                        <div className={styles.textContent}>
                            <h2 className={styles.sectionTitle}>Nuestra Visión</h2>
                            <p className={styles.paragraph}>
                                Ser la empresa líder en uniformes industriales en México,
                                reconocida por la calidad de nuestros productos, la excelencia
                                en el servicio y nuestro compromiso con la satisfacción total de
                                nuestros clientes.
                            </p>
                        </div>
                        <div className={styles.imageBox}>
                            <div className={styles.placeholderImage}>Imagen Visión</div>
                        </div>
                    </div>

                    <div className={styles.valuesSection}>
                        <h2 className={styles.centerTitle}>Nuestros Valores</h2>
                        <div className={styles.valuesGrid}>
                            <div className={styles.valueCard}>
                                <h3 className={styles.valueTitle}>Calidad</h3>
                                <p className={styles.valueText}>
                                    Nos comprometemos a ofrecer productos de la más alta calidad
                                    que cumplan con los estándares más exigentes.
                                </p>
                            </div>
                            <div className={styles.valueCard}>
                                <h3 className={styles.valueTitle}>Integridad</h3>
                                <p className={styles.valueText}>
                                    Actuamos siempre con honestidad y transparencia en todas
                                    nuestras relaciones comerciales.
                                </p>
                            </div>
                            <div className={styles.valueCard}>
                                <h3 className={styles.valueTitle}>Servicio</h3>
                                <p className={styles.valueText}>
                                    La satisfacción de nuestros clientes es nuestra prioridad,
                                    ofreciendo atención personalizada.
                                </p>
                            </div>
                            <div className={styles.valueCard}>
                                <h3 className={styles.valueTitle}>Innovación</h3>
                                <p className={styles.valueText}>
                                    Buscamos constantemente nuevas formas de mejorar nuestros
                                    productos y servicios.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
