'use client';

import { useState } from 'react';
import styles from './page.module.css';

export default function Contacto() {
  const [form, setForm] = useState({
    nombre: '',
    email: '',
    telefono: '',
    tipo: '',
    mensaje: '',
  });
  const [sent, setSent] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.MouseEvent) => {
    e.preventDefault();
    // Simular envío
    setSent(true);
  };

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.container}>
          <span className={styles.tag}>Contacto</span>
          <h1>Hablemos de<br /><em>tu proyecto solar</em></h1>
          <p>Completá el formulario y un asesor se contacta con vos en menos de 24 horas. Sin compromiso.</p>
        </div>
      </section>

      <section className={styles.main}>
        <div className={styles.container}>
          <div className={styles.grid}>
            {/* FORM */}
            <div className={styles.formWrap}>
              {sent ? (
                <div className={styles.success}>
                  <span className={styles.successIcon}>✓</span>
                  <h3>¡Mensaje enviado!</h3>
                  <p>Recibimos tu consulta. Un asesor se contactará con vos en menos de 24 hs por email o teléfono.</p>
                  <button className={styles.btnReset} onClick={() => setSent(false)}>Enviar otra consulta</button>
                </div>
              ) : (
                <div className={styles.form}>
                  <div className={styles.row}>
                    <div className={styles.field}>
                      <label>Nombre completo *</label>
                      <input type="text" name="nombre" value={form.nombre} onChange={handleChange} placeholder="Juan Pérez" />
                    </div>
                    <div className={styles.field}>
                      <label>Email *</label>
                      <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="juan@email.com" />
                    </div>
                  </div>
                  <div className={styles.row}>
                    <div className={styles.field}>
                      <label>Teléfono</label>
                      <input type="tel" name="telefono" value={form.telefono} onChange={handleChange} placeholder="+54 11 ..." />
                    </div>
                    <div className={styles.field}>
                      <label>Tipo de instalación *</label>
                      <select name="tipo" value={form.tipo} onChange={handleChange}>
                        <option value="">Seleccioná una opción</option>
                        <option value="residencial">Residencial (hogar)</option>
                        <option value="comercial">Comercial / PyME</option>
                        <option value="industrial">Industrial</option>
                        <option value="bateria">Sistema de baterías</option>
                        <option value="mantenimiento">Mantenimiento</option>
                        <option value="otro">Otro</option>
                      </select>
                    </div>
                  </div>
                  <div className={styles.field}>
                    <label>Mensaje</label>
                    <textarea name="mensaje" value={form.mensaje} onChange={handleChange} placeholder="Contanos tu caso: superficie del techo, consumo mensual, localidad..." rows={5} />
                  </div>
                  <button className={styles.btnSubmit} onClick={handleSubmit}>
                    Enviar consulta →
                  </button>
                </div>
              )}
            </div>

            {/* INFO */}
            <div className={styles.info}>
              <div className={styles.infoCard}>
                <h3>Información de contacto</h3>
                <div className={styles.infoItems}>
                  <div className={styles.infoItem}>
                    <span className={styles.infoIcon}>☎</span>
                    <div>
                      <strong>Teléfono</strong>
                      <a href="tel:+541112345678">+54 11 1234-5678</a>
                    </div>
                  </div>
                  <div className={styles.infoItem}>
                    <span className={styles.infoIcon}>✉</span>
                    <div>
                      <strong>Email</strong>
                      <a href="mailto:info@heliossolar.com">info@heliossolar.com</a>
                    </div>
                  </div>
                  <div className={styles.infoItem}>
                    <span className={styles.infoIcon}>◎</span>
                    <div>
                      <strong>Ubicación</strong>
                      <span>Buenos Aires, Argentina</span>
                      <span>Cobertura nacional</span>
                    </div>
                  </div>
                  <div className={styles.infoItem}>
                    <span className={styles.infoIcon}>◷</span>
                    <div>
                      <strong>Horario</strong>
                      <span>Lun – Vie: 8:00 a 18:00</span>
                      <span>Sáb: 9:00 a 13:00</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className={styles.whatsapp}>
                <p>¿Preferís contactarnos por WhatsApp?</p>
                <a href="https://wa.me/5491112345678" target="_blank" rel="noopener noreferrer" className={styles.btnWA}>
                  Escribinos por WhatsApp →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}