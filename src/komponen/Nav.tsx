'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { WA_UMUM } from '@/isi/situs';

const MENU = [
  ['Layanan', '/#layanan'],
  ['Karya', '/#karya'],
  ['Cara kerja', '/#alur'],
  ['Harga', '/#harga'],
  ['Tanya jawab', '/#tanya'],
];

export default function Nav() {
  const ref = useRef<HTMLElement>(null);
  const [buka, setBuka] = useState(false);

  useEffect(() => {
    let y = 0;
    const gulir = () => {
      const s = scrollY;
      const n = ref.current!;
      n.classList.toggle('isi', s > 24);
      if (Math.abs(s - y) > 6) {
        n.classList.toggle('pergi', s > y && s > 500);
        y = s;
      }
    };
    gulir();
    addEventListener('scroll', gulir, { passive: true });
    return () => removeEventListener('scroll', gulir);
  }, []);

  useEffect(() => {
    if (!buka) return;
    const tutup = (e: KeyboardEvent) => e.key === 'Escape' && setBuka(false);
    addEventListener('keydown', tutup);
    return () => removeEventListener('keydown', tutup);
  }, [buka]);

  return (
    <header ref={ref} className={`nav ${buka ? 'terbuka' : ''}`}>
      <Link href="/" className="merek" onClick={() => setBuka(false)}>
        <kbd aria-hidden="true">h</kbd>hamidiy.dev
      </Link>
      <nav id="menu" aria-label="Utama">
        {MENU.map(([t, h]) => (
          <Link key={h} href={h} onClick={() => setBuka(false)}>
            {t}
          </Link>
        ))}
      </nav>
      <a className="btn kecil" href={WA_UMUM} target="_blank" rel="noopener noreferrer">
        Konsultasi
      </a>
      <button type="button" className="buka-menu" aria-expanded={buka} aria-controls="menu" onClick={() => setBuka(!buka)}>
        {buka ? 'Tutup' : 'Menu'}
      </button>
    </header>
  );
}
