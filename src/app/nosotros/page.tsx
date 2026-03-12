import Link from 'next/link';
import styles from './page.module.css';

export const metadata = {
  title: 'Nosotros — HeliosSolar',
  description: 'Somos líderes en instalación de paneles solares en Argentina desde 2012.',
};

export default function Nosotros() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.container}>
          <span className={styles.tag}>La empresa</span>
          <h1>Más de 10 años<br /><em>iluminando Argentina</em></h1>
          <p>Somos una empresa argentina especializada en energía solar fotovoltaica para el mercado residencial, comercial e industrial.</p>
        </div>
      </section>

      <section className={styles.story}>
        <div className={styles.container}>
          <div className={styles.storyGrid}>
            <div className={styles.storyText}>
              <span className={styles.tag}>Nuestra historia</span>
              <h2>Empezamos con una panel, hoy somos +80 personas</h2>
              <p>Fundada en 2012 en Buenos Aires, HeliosSolar nació con la convicción de que la energía solar era el futuro. En un mercado que recién comenzaba, apostamos por la tecnología y la calidad de instalación.</p>
              <p>Hoy tenemos presencia en 12 provincias, más de 500 instalaciones en operación y un equipo de 80 profesionales comprometidos con la transición energética.</p>
            </div>
            <div className={styles.storyStats}>
              {[
                { num: '2012', label: 'Año de fundación' },
                { num: '80+', label: 'Personas en el equipo' },
                { num: '500+', label: 'Instalaciones activas' },
                { num: '12', label: 'Provincias con cobertura' },
              ].map((s) => (
                <div key={s.label} className={styles.storyStatItem}>
                  <span>{s.num}</span>
                  <p>{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.values}>
        <div className={styles.container}>
          <div className={styles.sectionHead}>
            <span className={styles.tag}>Valores</span>
            <h2>Lo que nos mueve</h2>
          </div>
          <div className={styles.valuesGrid}>
            {[
              { title: 'Calidad sin compromiso', desc: 'Solo trabajamos con equipos certificados IEC y marcas con trayectoria comprobada.' },
              { title: 'Transparencia total', desc: 'Presupuestos detallados, plazos reales y comunicación directa en todo momento.' },
              { title: 'Impacto ambiental', desc: 'Cada instalación nuestra evita toneladas de CO₂ anuales. Lo medimos y lo mostramos.' },
              { title: 'Servicio postventa', desc: 'El trabajo no termina con la instalación. Monitoreamos y mantenemos por décadas.' },
              { title: 'Innovación constante', desc: 'Incorporamos las últimas tecnologías: inversores híbridos, baterías y gestión inteligente.' },
              { title: 'Compromiso local', desc: 'Empresa argentina que emplea talento local y reinvierte en el desarrollo del sector.' },
            ].map((v) => (
              <div key={v.title} className={styles.valueCard}>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.cta}>
        <div className={styles.container}>
          <h2>¿Querés conocernos mejor?</h2>
          <p>Contactanos y un asesor se comunica con vos en menos de 24 horas.</p>
          <Link href="/contacto" className={styles.btn}>Hablar con un asesor →</Link>
        </div>
      </section>
    </div>
  );
}