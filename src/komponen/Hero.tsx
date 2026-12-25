'use client';

import { useEffect, useRef, useState } from 'react';
import { LAYANAN, WA_UMUM } from '@/isi/situs';

export const PILIH = 'pilih-layanan';

export default function Hero() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [siap, setSiap] = useState(false);

  useEffect(() => {
    let bersih: (() => void) | undefined;
    let batal = false;
    // Three.js dimuat setelah teks tampil, jadi judul tidak menunggu 3D.
    (async () => {
      const [{ buatPapan }] = await Promise.all([import('./papan'), document.fonts?.ready]);
      if (batal || !ref.current) return;
      try {
        bersih = buatPapan(ref.current, {
          layanan: LAYANAN.map((l) => l.tuts),
          huruf: getComputedStyle(document.body).fontFamily,
          siap: () => setSiap(true),
          pilih: (i) => {
            dispatchEvent(new CustomEvent(PILIH, { detail: i }));
            document.querySelector<HTMLAnchorElement>('[data-ke-layanan]')?.click();
          },
        });
      } catch {
        // Perangkat tanpa WebGL tetap mendapat judul, tombol, dan daftar layanan.
      }
    })();
    return () => {
      batal = true;
      bersih?.();
    };
  }, []);

  return (
    <section className="hero" aria-labelledby="judul">
      <canvas ref={ref} className={siap ? 'siap' : ''} aria-hidden="true" />
      <div className="hero-teks">
        <h1 id="judul">
          <span className="naik"><span>Tugas coding beres,</span></span>
          <span className="naik"><span>kamu paham isinya.</span></span>
        </h1>
        <p>Jasa pengerjaan tugas coding, website, aplikasi, machine learning, dan IoT. Setiap hasil datang dengan penjelasan kodenya.</p>
        <div className="aksi">
          <a className="btn" href={WA_UMUM} target="_blank" rel="noopener noreferrer">Konsultasi lewat WhatsApp</a>
          <a className="btn sisi" href="#layanan" data-ke-layanan>Lihat layanan</a>
        </div>
      </div>
      <p className="hero-petunjuk"><span className="tetikus">Coba ketik sesuatu di keyboardmu</span><span className="sentuh">Sentuh tuts koral untuk membuka layanan</span></p>
    </section>
  );
}
