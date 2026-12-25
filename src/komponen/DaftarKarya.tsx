import Image from 'next/image';
import Link from 'next/link';
import { KARYA } from '@/isi/situs';
import DindingLayar from './DindingLayar';

export default function DaftarKarya() {
  return (
    <section id="karya" className="karya" aria-labelledby="j-karya">
      <div className="kepala">
        <h2 id="j-karya" data-judul>Pernah dikerjakan, bisa kamu buka sendiri.</h2>
        <p data-masuk>Setiap proyek punya tautan ke situs atau kodenya. Angkanya diambil dari repositori yang sama.</p>
      </div>
      <div className="dek">
        {KARYA.map((k, i) => (
          <article key={k.slug} className={k.utama ? '' : 'gelap'} style={{ '--latar': k.warna, '--i': i } as React.CSSProperties}>
            <div className="dek-teks">
              <p className="jenis">{k.jenis}</p>
              <h3><Link href={`/karya/${k.slug}`}>{k.nama}</Link></h3>
              <p>{k.lead}</p>
              <p className="angka"><b>{k.angka[0]}</b> {k.angka[1]}</p>
              <span className="baca" aria-hidden="true">Baca ceritanya</span>
            </div>
            <div className="dek-gambar">
              {k.utama ? <Image src={k.utama.src} alt={k.utama.alt} width={k.utama.w} height={k.utama.h} sizes="(max-width: 900px) 92vw, 60vw" /> : <DindingLayar />}
              {k.hp && <Image className="hp" src={k.hp.src} alt="" width={k.hp.w} height={k.hp.h} sizes="200px" />}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
