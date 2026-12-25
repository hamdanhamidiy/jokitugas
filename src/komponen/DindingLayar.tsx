const LAYAR: [string, string, string][] = [
  ['Lobi utama', 'Selamat datang', '#0b5d52'],
  ['Ruang tunggu', 'Jam layanan', '#f2efe6'],
  ['Pendaftaran', 'Alur daftar', '#1f5f86'],
  ['Kantin', 'Menu hari ini', '#ffd25a'],
  ['Koridor', '', ''],
  ['Apotek', 'Ambil obat', '#d9ecf2'],
];

/** Peraga CMS: enam layar yang berganti isi, satu di antaranya terputus. Ilustrasi, bukan data klien. */
export default function DindingLayar() {
  return (
    <div className="dinding" role="img" aria-label="Ilustrasi enam layar informasi yang berganti isi, satu layar terputus">
      {LAYAR.map(([tempat, isi, warna], i) => (
        <div key={tempat} className={warna ? '' : 'putus'} style={{ '--w': warna, '--w2': LAYAR[(i + 2) % 6][2] || '#b8361f', '--i': i } as React.CSSProperties}>
          <p><b>{isi || 'Terputus'}</b></p>
          <span>{tempat}</span>
        </div>
      ))}
    </div>
  );
}
