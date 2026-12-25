'use client';

import { useEffect, useState } from 'react';
import { LAYANAN, PAKET, linkWa } from '@/isi/situs';
import { PILIH } from './Hero';

/** Menyusun pesan WhatsApp dari pilihan pengunjung. Tidak ada data yang dikirim ke server. */
export default function Brief() {
  const [i, setI] = useState(0);
  const [cerita, setCerita] = useState('');
  const [tenggat, setTenggat] = useState('');
  const [jelas, setJelas] = useState(true);
  const l = LAYANAN[i];

  useEffect(() => {
    const pilih = (e: Event) => setI((e as CustomEvent<number>).detail);
    addEventListener(PILIH, pilih);
    return () => removeEventListener(PILIH, pilih);
  }, []);

  const tanggal = tenggat && new Date(tenggat + 'T00:00').toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const pesan = [
    'Halo hamidiy.dev, saya mau konsultasi.',
    `Kebutuhan: ${l.nama}`,
    cerita.trim() && `Detail: ${cerita.trim()}`,
    tanggal && `Tenggat: ${tanggal}`,
    jelas && 'Saya mau dijelaskan juga cara kerja kodenya.',
  ].filter(Boolean).join('\n');

  return (
    <section id="harga" className="harga" aria-labelledby="j-harga">
      <h2 id="j-harga" data-judul>Harga awalnya jelas, sisanya kita hitung bareng.</h2>
      <div className="paket" data-masuk="grup">
        {PAKET.map((p) => (
          <div key={p.nama}>
            <h3>{p.nama}</h3>
            <p>{p.untuk}</p>
            <p className="nominal"><b>{p.harga}</b><span>{p.per}</span></p>
            <ul className="centang">{p.isi.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        ))}
      </div>
      <p className="catatan">ML, IoT, dan backend skala tugas dimulai di bawah harga Project. Angka pastinya diberikan sebelum pengerjaan dimulai.</p>

      <div className="brief">
        <form onSubmit={(e) => { e.preventDefault(); open(linkWa(pesan), '_blank', 'noopener'); }}>
          <h3>Susun pesanmu</h3>
          <fieldset>
            <legend>Butuh apa?</legend>
            <div className="pilihan">
              {LAYANAN.map((x, n) => (
                <label key={x.id}><input type="radio" name="layanan" checked={n === i} onChange={() => setI(n)} /><span>{x.nama}</span></label>
              ))}
            </div>
          </fieldset>
          <label className="isian">Ceritakan singkat<textarea rows={3} maxLength={600} value={cerita} onChange={(e) => setCerita(e.target.value)} placeholder={`Misalnya: ${l.siapkan[0].toLowerCase()}`} /></label>
          <label className="isian">Tenggat, kalau ada<input type="date" value={tenggat} onChange={(e) => setTenggat(e.target.value)} /></label>
          <label className="saklar"><input type="checkbox" checked={jelas} onChange={(e) => setJelas(e.target.checked)} /><span>Jelaskan juga cara kerja kodenya</span></label>
          <button className="btn" type="submit">Kirim lewat WhatsApp</button>
        </form>
        <div className="pratinjau">
          <p className="gelembung">{pesan}</p>
          <dl>
            <div><dt>Mulai dari</dt><dd>{l.mulai}</dd></div>
            <div><dt>Lama pengerjaan</dt><dd>{l.lama}</dd></div>
          </dl>
        </div>
      </div>
    </section>
  );
}
