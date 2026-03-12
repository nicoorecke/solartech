import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <div className={styles.logo}>HELIOS<span>SOLAR</span></div>
            <p>Transformando la energía del sol en el motor de tu futuro. Instalaciones residenciales e industriales en todo el país.</p>
          </div>

          <div className={styles.links}>
            <div className={styles.col}>
              <h4>Empresa</h4>
              <Link href="/nosotros">Nosotros</Link>
              <Link href="/servicios">Servicios</Link>
              <Link href="/contacto">Contacto</Link>
            </div>
            <div className={styles.col}>
              <h4>Servicios</h4>
              <a href="#">Paneles Residenciales</a>
              <a href="#">Instalaciones Industriales</a>
              <a href="#">Mantenimiento</a>
              <a href="#">Monitoreo 24/7</a>
            </div>
            <div className={styles.col}>
              <h4>Contacto</h4>
              <a href="tel:+541112345678">+54 11 1234-5678</a>
              <a href="mailto:info@heliossolar.com">info@heliossolar.com</a>
              <span>Buenos Aires, Argentina</span>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>© 2025 HeliosSolar. Todos los derechos reservados.</p>
          <div className={styles.socials}>
            <a href="#" aria-label="Instagram">IG</a>
            <a href="#" aria-label="LinkedIn">LI</a>
            <a href="#" aria-label="WhatsApp">WA</a>
          </div>
        </div>
      </div>
    </footer>
  );
}