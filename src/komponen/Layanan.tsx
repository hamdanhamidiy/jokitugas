'use client';

import { useEffect, useRef, useState } from 'react';
import { LAYANAN } from '@/isi/situs';
import { PILIH } from './Hero';

export default function Layanan() {
  const [aktif, setAktif] = useState(0);
  const tab = useRef<(HTMLButtonElement | null)[]>([]);
  const l = LAYANAN[aktif];

  useEffect(() => {
    const pilih = (e: Event) => setAktif((e as CustomEvent<number>).detail);
    addEventListener(PILIH, pilih);
    return () => removeEventListener(PILIH, pilih);
  }, []);

  const tombol = (e: React.KeyboardEvent) => {
    const n = LAYANAN.length;
    const ke = { ArrowRight: (aktif + 1) % n, ArrowDown: (aktif + 1) % n, ArrowLeft: (aktif + n - 1) % n, ArrowUp: (aktif + n - 1) % n, Home: 0, End: n - 1 }[e.key];
    if (ke === undefined) return;
    e.preventDefault();
    setAktif(ke);
    tab.current[ke]?.focus();
  };

  return (
    <section id="layanan" className="layanan" aria-labelledby="j-layanan">
      <h2 id="j-layanan" data-judul>Pilih satu tuts, lihat apa yang kamu dapat.</h2>
      <div className="tuts-baris" role="tablist" aria-label="Layanan" onKeyDown={tombol}>
        {LAYANAN.map((x, i) => (
          <button key={x.id} ref={(el) => { tab.current[i] = el; }} type="button" role="tab" id={`tab-${x.id}`} aria-selected={i === aktif} aria-controls="panel-layanan" tabIndex={i === aktif ? 0 : -1} onClick={() => setAktif(i)}>
            <span>{x.nama}</span>
          </button>
        ))}
      </div>
      <div id="panel-layanan" className="panel" role="tabpanel" aria-labelledby={`tab-${l.id}`} tabIndex={0} key={l.id}>
        <div className="panel-utama">
          <h3>{l.nama}</h3>
          <p>{l.ringkas}</p>
          <p className="teknologi">{l.teknologi.join('  /  ')}</p>
          <a className="btn" href="#harga" onClick={() => dispatchEvent(new CustomEvent(PILIH, { detail: aktif }))}>Susun kebutuhanmu</a>
        </div>
        <div className="panel-daftar">
          <h4>Yang kamu terima</h4>
          <ul className="centang">{l.dapat.map((d) => <li key={d}>{d}</li>)}</ul>
        </div>
        <div className="panel-daftar">
          <h4>Yang perlu disiapkan</h4>
          <ul>{l.siapkan.map((d) => <li key={d}>{d}</li>)}</ul>
        </div>
        <dl>
          <div><dt>Mulai dari</dt><dd>{l.mulai}</dd></div>
          <div><dt>Lama pengerjaan</dt><dd>{l.lama}</dd></div>
        </dl>
      </div>
    </section>
  );
}
