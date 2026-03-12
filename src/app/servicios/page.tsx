import Link from 'next/link';
import styles from './page.module.css';

export const metadata = {
  title: 'Servicios — HeliosSolar',
  description: 'Instalación de paneles solares residenciales, comerciales e industriales.',
};

const servicios = [
  {
    id: '01',
    title: 'Instalaciones Residenciales',
    desc: 'Sistemas fotovoltaicos para hogares de 3 a 20 kW. Diseño personalizado según consumo, techo y presupuesto. Incluye habilitación ante la distribuidora y gestión del medidor bidireccional.',
    features: ['Análisis de consumo gratuito', 'Diseño 3D del sistema', 'Paneles monocristalinos premium', 'Garantía 25 años en paneles', 'Habilitación ante distribuidora'],
  },
  {
    id: '02',
    title: 'Sistemas Comerciales',
    desc: 'Para comercios, PyMEs y edificios. Sistemas de 20 a 200 kW que reducen drásticamente los costos operativos. ROI típico entre 2 y 4 años.',
    features: ['Estudio de viabilidad técnico-económica', 'Financiación hasta 60 cuotas', 'Optimizadores de string', 'Monitoreo en tiempo real', 'Gestión de habilitaciones municipales'],
  },
  {
    id: '03',
    title: 'Plantas Industriales',
    desc: 'Desde 200 kW hasta varios MW. Cobertura total de techos industriales, estructuras de suelo y agrovoltaica. Ingeniería especializada y experiencia en grandes proyectos.',
    features: ['Ingeniería eléctrica certificada', 'Conexión en MT/AT', 'Monitoreo SCADA', 'Gestión ENRE y CAMMESA', 'Créditos verdes e incentivos fiscales'],
  },
  {
    id: '04',
    title: 'Mantenimiento Preventivo',
    desc: 'Planes de mantenimiento para sistemas instalados por cualquier empresa. Limpieza, revisión eléctrica, termografía y reemplazo de componentes.',
    features: ['Inspección anual completa', 'Limpieza profesional de paneles', 'Termografía infrarroja', 'Revisión de inversores', 'Reporte técnico detallado'],
  },
  {
    id: '05',
    title: 'Baterías de Almacenamiento',
    desc: 'Sistemas de almacenamiento con baterías LFP (litio ferrofosfato). Autonomía nocturna, respaldo ante cortes y optimización del autoconsumo.',
    features: ['Baterías LFP de ciclo profundo', 'Autonomía de 8 a 48 hs', 'Respaldo ante cortes', 'Gestión inteligente de carga', 'Integración con sistemas existentes'],
  },
  {
    id: '06',
    title: 'Monitoreo y Telemetría',
    desc: 'Plataforma propia de monitoreo con app móvil. Alertas en tiempo real, reporte de generación, consumo y estado de cada componente.',
    features: ['App iOS y Android', 'Dashboard web en tiempo real', 'Alertas por WhatsApp/email', 'Histórico de generación', 'Soporte técnico remoto 24/7'],
  },
];

export default function Servicios() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.container}>
          <span className={styles.tag}>Qué hacemos</span>
          <h1>Soluciones solares<br /><em>para cada escala</em></h1>
          <p>Desde un hogar familiar hasta una planta industrial de varios MW. Diseñamos, instalamos y mantenemos tu sistema solar.</p>
        </div>
      </section>

      <section className={styles.list}>
        <div className={styles.container}>
          {servicios.map((s, i) => (
            <div key={s.id} className={`${styles.serviceRow} ${i % 2 === 1 ? styles.alt : ''}`}>
              <div className={styles.serviceInfo}>
                <span className={styles.serviceNum}>{s.id}</span>
                <h2>{s.title}</h2>
                <p>{s.desc}</p>
                <Link href="/contacto" className={styles.btn}>Cotizar este servicio →</Link>
              </div>
              <div className={styles.serviceFeatures}>
                <h4>Incluye:</h4>
                <ul>
                  {s.features.map((f) => (
                    <li key={f}>
                      <span className={styles.check}>✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.cta}>
        <div className={styles.container}>
          <h2>¿No sabés qué sistema necesitás?</h2>
          <p>Contanos tu caso y nuestros asesores te recomiendan la solución ideal sin compromiso.</p>
          <Link href="/contacto" className={styles.btnLarge}>Consulta gratuita →</Link>
        </div>
      </section>
    </div>
  );
}