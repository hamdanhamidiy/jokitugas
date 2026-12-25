import type { Metadata, Viewport } from 'next';
import { Archivo, JetBrains_Mono } from 'next/font/google';
import Gerak from '@/komponen/Gerak';
import Nav from '@/komponen/Nav';
import Kaki from '@/komponen/Kaki';
import { SITUS } from '@/isi/situs';
import './globals.css';

const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--f' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--fm' });

const judul = 'hamidiy.dev | Jasa tugas coding, website, aplikasi, ML, dan IoT';
const isi = 'Jasa pengerjaan tugas coding, website, aplikasi, machine learning, dan IoT. Setiap hasil disertai penjelasan kode. Mulai Rp50 ribu, konsultasi gratis.';

export const metadata: Metadata = {
  metadataBase: new URL(SITUS.url),
  title: { default: judul, template: '%s | hamidiy.dev' },
  description: isi,
  openGraph: { title: judul, description: isi, locale: 'id_ID', type: 'website', siteName: SITUS.nama, images: ['/og.jpg'] },
};
export const viewport: Viewport = { themeColor: '#e6e9ee' };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${archivo.variable} ${mono.variable}`}>
      <body>
        <a className="lompat" href="#isi">Langsung ke isi</a>
        <Gerak>
          <Nav />
          <main id="isi">{children}</main>
          <Kaki />
        </Gerak>
      </body>
    </html>
  );
}
