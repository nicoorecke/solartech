import type { Metadata } from 'next';
import '@/app/globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'HeliosSolar — Energía Solar para tu Hogar e Industria',
  description: 'Instalación de paneles solares residenciales e industriales. Ahorrá hasta un 90% en tu factura de luz con tecnología de primera.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}