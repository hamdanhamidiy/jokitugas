import Link from 'next/link';
import { SITUS, WA_UMUM } from '@/isi/situs';

export default function Kaki() {
  const luar = { target: '_blank', rel: 'noopener noreferrer' };
  return (
    <footer className="kaki">
      <div className="kaki-ajakan">
        <h2 data-judul>Tenggatnya kapan?</h2>
        <p data-masuk>Kirim soal atau idemu sekarang. Pesan dibalas kurang dari 24 jam, dan konsultasinya gratis.</p>
        <a className="btn" href={WA_UMUM} {...luar}>Konsultasi lewat WhatsApp</a>
      </div>
      <div className="wordmark" aria-hidden="true">
        {[...'hamidiy'].map((h, i) => <kbd key={i} className={i === 6 ? 'aksen' : ''}>{h}</kbd>)}
      </div>
      <div className="kaki-bawah">
        <p>© 2026 hamidiy.dev</p>
        <nav aria-label="Kontak dan tautan">
          <a href={`mailto:${SITUS.email}`}>{SITUS.email}</a>
          <a href={SITUS.instagram} {...luar}>Instagram</a>
          <a href={SITUS.github} {...luar}>GitHub</a>
          <Link href="/#karya">Karya</Link>
        </nav>
      </div>
    </footer>
  );
}
