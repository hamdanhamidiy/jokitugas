import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import DindingLayar from '@/komponen/DindingLayar';
import { KARYA, linkWa } from '@/isi/situs';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => KARYA.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const k = KARYA.find((x) => x.slug === slug);
  return k ? { title: k.nama, description: k.lead } : {};
}

export default async function HalamanKarya({ params }: Props) {
  const { slug } = await params;
  const i = KARYA.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const k = KARYA[i];
  const lanjut = KARYA[(i + 1) % KARYA.length];

  return (
    <article className="kasus" style={{ '--latar': k.warna } as React.CSSProperties}>
      <header>
        <Link className="kembali" href="/#karya">Semua karya</Link>
        <h1 data-judul>{k.nama}</h1>
        <p className="lead">{k.lead}</p>
        <div className="aksi">
          {k.tautan.map(([t, h], n) => (
            <a key={h} className={n ? 'btn sisi' : 'btn'} href={h} target="_blank" rel="noopener noreferrer">{t}</a>
          ))}
        </div>
      </header>
      <div className={`bingkai ${k.utama ? '' : 'gelap'}`} data-masuk>
        {k.utama ? <Image src={k.utama.src} alt={k.utama.alt} width={k.utama.w} height={k.utama.h} sizes="92vw" loading="eager" /> : <DindingLayar />}
      </div>
      <div className="kasus-isi">
        <dl className="fakta">
          {[...k.fakta, ['Teknologi', k.teknologi.join(', ')]].map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}
        </dl>
        <div>
          <p className="pengantar">{k.pengantar}</p>
          <p className="angka-besar"><b>{k.angka[0]}</b><span>{k.angka[1]}</span></p>
          {k.bahasan.map(([a, b]) => <section key={a} data-masuk><h2>{a}</h2><p>{b}</p></section>)}
        </div>
      </div>
      {k.lain && k.hp && (
        <div className="galeri" data-masuk="grup">
          <Image src={k.lain.src} alt={k.lain.alt} width={k.lain.w} height={k.lain.h} sizes="(max-width: 900px) 92vw, 66vw" />
          <Image src={k.hp.src} alt={k.hp.alt} width={k.hp.w} height={k.hp.h} sizes="(max-width: 900px) 60vw, 24vw" />
        </div>
      )}
      <div className="lanjut">
        <a href={linkWa(`Halo hamidiy.dev, saya tertarik membuat yang mirip ${k.nama}.`)} target="_blank" rel="noopener noreferrer"><span>Mau yang seperti ini?</span><b>Diskusikan proyekmu</b></a>
        <Link href={`/karya/${lanjut.slug}`}><span>Karya berikutnya</span><b>{lanjut.nama}</b></Link>
      </div>
    </article>
  );
}
