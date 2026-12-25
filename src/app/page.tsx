import Hero from '@/komponen/Hero';
import Layanan from '@/komponen/Layanan';
import DaftarKarya from '@/komponen/DaftarKarya';
import Brief from '@/komponen/Brief';
import { ALUR, TANYA } from '@/isi/situs';

export default function Beranda() {
  return (
    <>
      <Hero />
      <section className="pernyataan">
        <p data-kata>Bukan sekadar menerima berkas .zip. Kamu dapat kode yang sudah dicoba jalan, catatan cara kerjanya, dan orang yang bisa ditanya sebelum presentasi.</p>
      </section>
      <Layanan />
      <DaftarKarya />
      <section id="alur" className="alur" aria-labelledby="j-alur">
        <h2 id="j-alur" data-judul>Dari chat pertama sampai serah terima.</h2>
        <ol>
          {ALUR.map((a, i) => (
            <li key={a.judul} data-masuk="grup">
              <kbd aria-hidden="true">{i + 1}</kbd>
              <div>
                <h3>{a.judul}</h3>
                <p>{a.isi}</p>
              </div>
              <p className={`chat ${a.dari}`}><span className="sr">Contoh pesan dari {a.dari}: </span>{a.pesan}</p>
            </li>
          ))}
        </ol>
        <p className="catatan">Isi chat adalah contoh.</p>
      </section>
      <Brief />
      <section id="tanya" className="tanya" aria-labelledby="j-tanya">
        <h2 id="j-tanya" data-judul>Yang sering ditanyakan</h2>
        <div>
          {TANYA.map(([t, j]) => (
            <details key={t} name="tanya">
              <summary>{t}</summary>
              <p>{j}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
