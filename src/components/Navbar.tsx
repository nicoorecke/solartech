'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          <span className={styles.logoIcon}>
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <circle cx="14" cy="14" r="6" fill="var(--gold)" />
              {[0,45,90,135,180,225,270,315].map((deg, i) => (
                <line
                  key={i}
                  x1="14" y1="14"
                  x2={14 + 13 * Math.cos((deg * Math.PI) / 180)}
                  y2={14 + 13 * Math.sin((deg * Math.PI) / 180)}
                  stroke="var(--gold)"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              ))}
            </svg>
          </span>
          <span>HELIOS<strong>SOLAR</strong></span>
        </Link>

        <nav className={`${styles.nav} ${menuOpen ? styles.open : ''}`}>
          <Link href="/" className={styles.navLink} onClick={() => setMenuOpen(false)}>Inicio</Link>
          <Link href="/nosotros" className={styles.navLink} onClick={() => setMenuOpen(false)}>Nosotros</Link>
          <Link href="/servicios" className={styles.navLink} onClick={() => setMenuOpen(false)}>Servicios</Link>
          <Link href="/contacto" className={styles.navLink} onClick={() => setMenuOpen(false)}>Contacto</Link>
          <Link href="/contacto" className={styles.ctaBtn} onClick={() => setMenuOpen(false)}>
            Cotizar ahora →
          </Link>
        </nav>

        <button
          className={styles.hamburger}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={menuOpen ? styles.cross : ''} />
          <span className={menuOpen ? styles.cross : ''} />
          <span className={menuOpen ? styles.cross : ''} />
        </button>
      </div>
    </header>
  );
}