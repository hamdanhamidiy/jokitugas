import Link from 'next/link';

export default function TidakAda() {
  return (
    <section className="hilang">
      <p aria-hidden="true"><kbd>4</kbd><kbd>0</kbd><kbd>4</kbd></p>
      <h1>Halaman ini tidak ada.</h1>
      <Link className="btn" href="/">Kembali ke beranda</Link>
    </section>
  );
}
