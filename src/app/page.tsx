import Link from 'next/link';
import styles from './page.module.css';

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroBg}>
          <div className={styles.sunGlow} />
          <div className={styles.grid} />
        </div>
        <div className={styles.heroContent}>
          <span className={styles.badge}>↯ Energía Renovable · Argentina</span>
          <h1 className={styles.heroTitle}>
            El Sol trabaja.<br />
            <em>Vos cobrás.</em>
          </h1>
          <p className={styles.heroSub}>
            Instalamos paneles solares para hogares e industrias. Recuperá tu inversión en 3 años y generá energía limpia por décadas.
          </p>
          <div className={styles.heroCtas}>
            <Link href="/contacto" className={styles.btnPrimary}>
              Conseguir cotización gratis
            </Link>
            <Link href="/servicios" className={styles.btnGhost}>
              Ver servicios →
            </Link>
          </div>
        </div>

        <div className={styles.statsBar}>
          <div className={styles.stat}>
            <span className={styles.statNum}>+500</span>
            <span className={styles.statLabel}>Instalaciones</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={styles.statNum}>90%</span>
            <span className={styles.statLabel}>Ahorro promedio</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={styles.statNum}>25</span>
            <span className={styles.statLabel}>Años de garantía</span>
          </div>
          <div className={styles.statDivider} />
          <div className={styles.stat}>
            <span className={styles.statNum}>3</span>
            <span className={styles.statLabel}>Años recupero</span>
          </div>
        </div>
      </section>

      {/* WHY */}
      <section className={styles.why}>
        <div className={styles.container}>
          <div className={styles.sectionHead}>
            <span className={styles.sectionTag}>Por qué elegirnos</span>
            <h2 className={styles.sectionTitle}>La energía solar más eficiente del mercado</h2>
          </div>
          <div className={styles.whyGrid}>
            {[
              { icon: '◈', title: 'Paneles Premium', desc: 'Trabajamos con las marcas líderes del mercado: Longi, JinkoSolar y Canadian Solar. Solo tecnología de primera.' },
              { icon: '⬡', title: 'Instalación Certificada', desc: 'Ingenieros matriculados y técnicos especializados. Habilitaciones ante ENRE y distribuidoras incluidas.' },
              { icon: '◎', title: 'Monitoreo 24/7', desc: 'App propia con monitoreo en tiempo real de tu generación. Alertas automáticas y soporte técnico incluido.' },
              { icon: '◇', title: 'Financiación', desc: 'Planes en hasta 60 cuotas. Líneas de crédito verde con tasas preferenciales. El ahorro paga las cuotas.' },
            ].map((item) => (
              <div key={item.title} className={styles.whyCard}>
                <span className={styles.whyIcon}>{item.icon}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className={styles.how}>
        <div className={styles.container}>
          <div className={styles.sectionHead}>
            <span className={styles.sectionTag}>El proceso</span>
            <h2 className={styles.sectionTitle}>De la consulta a la generación en 4 pasos</h2>
          </div>
          <div className={styles.steps}>
            {[
              { num: '01', title: 'Consulta gratuita', desc: 'Analizamos tu factura eléctrica y el potencial solar de tu techo.' },
              { num: '02', title: 'Diseño del sistema', desc: 'Ingenieros diseñan el sistema óptimo para tu consumo y espacio.' },
              { num: '03', title: 'Instalación', desc: 'Nuestro equipo instala en 1-2 días con mínima interrupción.' },
              { num: '04', title: 'Activación y monitoreo', desc: 'Habilitamos el sistema y lo monitoreamos en tiempo real.' },
            ].map((step, i) => (
              <div key={step.num} className={styles.step}>
                <div className={styles.stepNum}>{step.num}</div>
                {i < 3 && <div className={styles.stepLine} />}
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className={styles.testimonials}>
        <div className={styles.container}>
          <div className={styles.sectionHead}>
            <span className={styles.sectionTag}>Testimonios</span>
            <h2 className={styles.sectionTitle}>Lo que dicen nuestros clientes</h2>
          </div>
          <div className={styles.testGrid}>
            {[
              { name: 'Marcelo R.', role: 'Hogar familiar, Mendoza', text: 'La factura bajó un 85% desde el primer mes. La instalación fue impecable y el equipo muy profesional. Lo mejor que hice.' },
              { name: 'Industrias Acero S.A.', role: 'Planta industrial, Córdoba', text: 'Instalaron 400 paneles en nuestra planta. Recuperamos la inversión en 2.5 años. Hoy tenemos energía a costo casi cero.' },
              { name: 'Laura G.', role: 'Negocio gastronómico, CABA', text: 'Con la energía solar bajé los costos fijos del local un 70%. El monitoreo desde la app es increíble.' },
            ].map((t) => (
              <div key={t.name} className={styles.testCard}>
                <p className={styles.testText}>"{t.text}"</p>
                <div className={styles.testAuthor}>
                  <div className={styles.testAvatar}>{t.name[0]}</div>
                  <div>
                    <strong>{t.name}</strong>
                    <span>{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className={styles.ctaSection}>
        <div className={styles.container}>
          <div className={styles.ctaBox}>
            <div className={styles.ctaSun} />
            <h2>¿Listo para dejar de pagarle a la distribuidora?</h2>
            <p>Cotización gratuita y sin compromiso. Respondemos en menos de 24 hs.</p>
            <Link href="/contacto" className={styles.btnPrimary}>
              Quiero mi cotización →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}