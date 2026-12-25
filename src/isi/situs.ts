/**
 * Semua teks, harga, kontak, dan proyek ada di berkas ini.
 * Ubah di sini saja; tampilannya menyesuaikan.
 */

export const SITUS = {
  nama: 'hamidiy.dev',
  url: 'https://jokitugas-tau.vercel.app',
  wa: '6281352085633',
  email: 'hello@hamidiy.dev',
  instagram: 'https://instagram.com/hamidiy.dev',
  github: 'https://github.com/hamdanhamidiy',
};

export const linkWa = (pesan: string) => `https://wa.me/${SITUS.wa}?text=${encodeURIComponent(pesan)}`;
export const WA_UMUM = linkWa('Halo hamidiy.dev, saya mau konsultasi.');

export interface Layanan {
  id: string;
  /** Tulisan pendek di atas tuts. */
  tuts: string;
  nama: string;
  ringkas: string;
  dapat: string[];
  siapkan: string[];
  mulai: string;
  lama: string;
  teknologi: string[];
}

export const LAYANAN: Layanan[] = [
  {
    id: 'tugas',
    tuts: 'Tugas',
    nama: 'Tugas coding',
    ringkas: 'Tugas pemrograman kampus dan sekolah, dari soal algoritma sampai program kecil. Kodenya dijelaskan bagian demi bagian supaya kamu bisa menerangkannya sendiri.',
    dapat: ['Kode rapi yang sudah dicoba jalan', 'Penjelasan alur dan bagian pentingnya', 'Cara menjalankan di laptopmu', '1x revisi gratis'],
    siapkan: ['Soal atau modul lengkap', 'Bahasa dan versi yang diminta', 'Tenggat pengumpulan'],
    mulai: 'Rp50 ribu',
    lama: '1–3 hari',
    teknologi: ['Python', 'Java', 'C++', 'JavaScript', 'PHP', 'Go'],
  },
  {
    id: 'website',
    tuts: 'Web',
    nama: 'Website',
    ringkas: 'Landing page, profil usaha, toko online, sampai dashboard. Nyaman dibuka di HP dan bisa dikembangkan lagi nanti.',
    dapat: ['Desain tampilan desktop dan HP', 'Source code dan dokumentasi', 'Bantuan memasang sampai online', '3x revisi gratis'],
    siapkan: ['Tujuan web dan siapa pengunjungnya', 'Teks, logo, dan foto yang ada', 'Contoh web yang kamu suka'],
    mulai: 'Rp500 ribu',
    lama: '5–14 hari',
    teknologi: ['Next.js', 'React', 'Laravel', 'Vue', 'Tailwind CSS'],
  },
  {
    id: 'aplikasi',
    tuts: 'App',
    nama: 'Aplikasi mobile',
    ringkas: 'Aplikasi Android dan iOS dari satu basis kode, mulai dari rancangan layar sampai tersambung ke backend.',
    dapat: ['Rancangan layar dan alurnya', 'Aplikasi yang bisa dipasang di HP', 'Source code dan dokumentasi', '3x revisi gratis'],
    siapkan: ['Daftar fitur, urut dari yang wajib', 'Perangkat yang dituju', 'Data atau API yang sudah ada'],
    mulai: 'Rp750 ribu',
    lama: '5–14 hari',
    teknologi: ['Flutter', 'React Native', 'Kotlin', 'Swift'],
  },
  {
    id: 'ml',
    tuts: 'ML',
    nama: 'Machine learning',
    ringkas: 'Klasifikasi, prediksi, pengolahan teks, dan pengenalan gambar. Hasil ujinya dilaporkan apa adanya, termasuk di mana modelnya masih keliru.',
    dapat: ['Notebook yang bisa dijalankan ulang', 'Model beserta hasil ujinya', 'Penjelasan metode dan batasannya', 'Demo web bila dibutuhkan'],
    siapkan: ['Dataset atau topiknya', 'Metode yang diwajibkan, kalau ada', 'Format laporan yang diminta'],
    mulai: 'Rp150 ribu',
    lama: 'Sesuai data dan metode',
    teknologi: ['PyTorch', 'TensorFlow', 'scikit-learn', 'Pandas', 'Hugging Face'],
  },
  {
    id: 'iot',
    tuts: 'IoT',
    nama: 'Project IoT',
    ringkas: 'Dari program mikrokontroler dan pembacaan sensor sampai datanya tampil di dashboard web atau aplikasi.',
    dapat: ['Program mikrokontroler', 'Skema rangkaian dan daftar komponen', 'Dashboard pemantauan', 'Panduan merakit dan menguji'],
    siapkan: ['Komponen yang sudah dimiliki', 'Hal yang mau diukur atau dikendalikan', 'Koneksi di lokasi: Wi-Fi atau tidak'],
    mulai: 'Rp200 ribu',
    lama: '5–14 hari',
    teknologi: ['ESP32', 'Arduino', 'Raspberry Pi', 'MQTT', 'Blynk'],
  },
  {
    id: 'api',
    tuts: 'API',
    nama: 'Backend dan API',
    ringkas: 'Rancangan database, REST atau GraphQL API, dan pemasangan di server untuk web atau aplikasi yang sudah kamu punya.',
    dapat: ['Rancangan tabel dan relasinya', 'API beserta dokumentasinya', 'Pemasangan di server atau cloud', 'Source code lengkap'],
    siapkan: ['Data yang perlu disimpan', 'Siapa saja yang boleh mengakses', 'Server atau layanan yang dipakai'],
    mulai: 'Rp200 ribu',
    lama: 'Sesuai cakupan',
    teknologi: ['Node.js', 'Express', 'FastAPI', 'PostgreSQL', 'MongoDB'],
  },
];

export interface Gambar {
  src: string;
  alt: string;
  w: number;
  h: number;
}

export interface Karya {
  slug: string;
  nama: string;
  jenis: string;
  lead: string;
  angka: [string, string];
  warna: string;
  /** Kosong berarti memakai peraga dinding layar buatan sendiri. */
  utama?: Gambar;
  hp?: Gambar;
  lain?: Gambar;
  pengantar: string;
  bahasan: [string, string][];
  fakta: [string, string][];
  teknologi: string[];
  tautan: [string, string][];
}

const layar = (n: string, alt: string): Gambar => ({ src: `/karya/${n}.webp`, alt, w: 1600, h: 1000 });
const ponsel = (n: string, alt: string): Gambar => ({ src: `/karya/${n}.webp`, alt, w: 780, h: 1688 });

/** Angka di bawah berasal dari repositori proyek masing-masing. */
export const KARYA: Karya[] = [
  {
    slug: 'marlins-test',
    nama: 'Marlins Test LTE Cruise',
    jenis: 'Website dan sistem ujian',
    lead: 'Platform tes bahasa Inggris untuk calon kru hotel kapal pesiar.',
    angka: ['10 paket', 'ujian, 60 soal per tes'],
    warna: '#C9DDF7',
    utama: layar('marlins-beranda', 'Beranda Marlins Test dengan kapal pesiar dilihat dari udara'),
    hp: ponsel('marlins-hp', 'Beranda Marlins Test di ponsel'),
    lain: layar('marlins-soal', 'Bagian coba lima soal di beranda Marlins Test'),
    pengantar: 'Peserta LTE Cruise berlatih Marlins Test di sini: dari menyambut tamu, melayani meja, sampai prosedur keselamatan. Skor dan level CEFR keluar begitu tes selesai.',
    bahasan: [
      ['Soalnya tidak hanya pilihan ganda', 'Ada soal mendengar audio, mengisi rumpang, menyusun kalimat, memilih gambar, dan melabeli gambar dengan geser dan lepas.'],
      ['Jawaban dinilai di server', 'Bank soal dan penilaiannya hanya ada di server. Skor 70 ke atas menerbitkan sertifikat ber-QR yang bisa diperiksa di halaman verifikasi.'],
      ['Tiga jenis akun', 'Siswa mengerjakan tes dan melihat riwayatnya, instruktur memakai materi, dan admin mengelola soal, pembayaran, serta token akses.'],
    ],
    fakta: [['Jenis', 'Pekerjaan lepas'], ['Bagian', 'Desain, web, dan database'], ['Tahun', '2026']],
    teknologi: ['Next.js', 'TypeScript', 'Supabase', 'Tailwind CSS', 'GSAP', 'Three.js'],
    tautan: [['Buka situs', 'https://marlint-test-lte-eight.vercel.app'], ['Lihat kode', 'https://github.com/hamdanhamidiy/marlint-test-lte']],
  },
  {
    slug: 'eurosat-studio',
    nama: 'EuroSAT Studio',
    jenis: 'Machine learning dan web 3D',
    lead: 'Mengenali jenis lahan dari citra satelit, langsung di browser.',
    angka: ['96,25%', 'akurasi pada 4.050 citra uji'],
    warna: '#CFE3D2',
    utama: layar('eurosat-beranda', 'Beranda EuroSAT Studio dengan diorama petak lahan'),
    hp: ponsel('eurosat-hp', 'Beranda EuroSAT Studio di ponsel'),
    lain: layar('eurosat-petak', 'Diorama petak lahan EuroSAT dilihat dari atas'),
    pengantar: 'Dua model CNN dilatih membedakan sepuluh jenis lahan, dari hutan sampai jalan raya. Keduanya memakai pembagian data yang sama supaya perbandingannya adil.',
    bahasan: [
      ['Model berjalan di perangkat pengguna', 'Bobot model diubah ke ONNX dan dijalankan di browser, jadi gambar yang diunggah tidak perlu dikirim ke server.'],
      ['Pembagian data bisa diulang', '27.000 citra dibagi 70% latih, 15% validasi, dan 15% uji. Daftar pembagiannya disimpan di repositori.'],
      ['Batasnya ditulis juga', 'ResNet-18 unggul tipis dari MobileNetV2 (95,88%). Pengujian memakai satu seed, jadi selisih itu belum diuji signifikansinya.'],
    ],
    fakta: [['Jenis', 'Proyek kampus'], ['Bagian', 'Eksperimen, model, dan web'], ['Tahun', '2026']],
    teknologi: ['PyTorch', 'ONNX Runtime Web', 'Next.js', 'Three.js'],
    tautan: [['Buka demo', 'https://eurosat-studio.vercel.app'], ['Lihat kode', 'https://github.com/hamdanhamidiy/modul-uap-194']],
  },
  {
    slug: 'cms-signage',
    nama: 'CMS Digital Signage',
    jenis: 'Dashboard dan backend',
    lead: 'Mengatur isi dan jadwal semua layar rumah sakit dari satu dashboard.',
    angka: ['2 menit', 'tanpa sinyal, layar ditandai terputus'],
    warna: '#39455A',
    pengantar: 'Dibuat untuk PT Rolas Nusantara Medika. Admin mengunggah media, menyusunnya menjadi playlist, lalu menentukan layar mana yang menayangkannya dan pada jam berapa.',
    bahasan: [
      ['Layar melapor sendiri', 'Setiap pemutar mengirim sinyal berkala. Layar yang tidak terdengar selama dua menit langsung terlihat di dashboard.'],
      ['Satu playlist, banyak jadwal', 'Satu playlist bisa dijadwalkan ke beberapa layar sekaligus, dengan tanggal dan jam tayangnya sendiri.'],
      ['Setiap perubahan tercatat', 'Log aktivitas menyimpan siapa mengubah apa, sehingga mudah ditelusuri kalau ada isi yang keliru.'],
    ],
    fakta: [['Jenis', 'Sistem internal'], ['Bagian', 'Dashboard, API, dan database'], ['Tahun', '2026']],
    teknologi: ['Next.js', 'TypeScript', 'Prisma', 'Tailwind CSS'],
    tautan: [['Lihat kode', 'https://github.com/hamdanhamidiy/CMS-PT-Rolas']],
  },
  {
    slug: 'rimbun',
    nama: 'Rimbun',
    jenis: 'Pencarian teks',
    lead: 'Mesin pencari 350 artikel lingkungan. Satu pohon adalah satu artikel.',
    angka: ['0,84', 'Precision@5 dengan BM25'],
    warna: '#DDE7C7',
    utama: layar('rimbun-beranda', 'Beranda Rimbun, kolom cari di tengah hutan'),
    hp: ponsel('rimbun-hp', 'Beranda Rimbun di ponsel'),
    lain: layar('rimbun-hasil', 'Halaman hasil Rimbun dengan daftar artikel dan peta hutan'),
    pengantar: 'Rimbun membandingkan tiga cara mencari: kata yang sama, makna yang dekat, dan gabungan keduanya. Hasilnya muncul sebagai bunga di peta hutan.',
    bahasan: [
      ['Tiga metode berdampingan', 'BM25, pencarian semantik dengan MiniLM, dan gabungan Reciprocal Rank Fusion ditampilkan dalam satu halaman supaya bedanya terlihat.'],
      ['Letak pohon punya arti', 'Pohon yang berdekatan membahas topik mirip. Bentuk, lebar, dan warna daunnya menandai kategori, panjang, dan tanggal artikel.'],
      ['Batasnya ditulis juga', 'Angkanya rata-rata dari sepuluh kueri dengan label otomatis. Penilaian manusia bisa berbeda.'],
    ],
    fakta: [['Jenis', 'Proyek kampus, kolaborasi'], ['Bagian', 'Mesin pencari dan tampilan'], ['Tahun', '2026']],
    teknologi: ['Python', 'BM25', 'MiniLM', 'JavaScript', 'Streamlit'],
    tautan: [['Buka demo', 'https://rimbun.streamlit.app'], ['Lihat kode', 'https://github.com/hamdanhamidiy/rimbun-ir']],
  },
];

export const ALUR = [
  { judul: 'Ceritakan tugasnya', isi: 'Kirim soal atau kebutuhanmu lewat WhatsApp. Kami baca dulu, lalu memberi perkiraan harga dan waktu. Konsultasi gratis.', dari: 'kamu', pesan: 'Kak, ada tugas klasifikasi gambar pakai Python. Dikumpulkan Jumat, bisa?' },
  { judul: 'Sepakat, bayar DP 50%', isi: 'Cakupan, harga, dan tenggat ditulis di chat sebelum mulai. Pengerjaan dimulai setelah DP masuk.', dari: 'kami', pesan: 'Bisa. Notebook, model, dan penjelasannya selesai Rabu. Ini rincian dan harganya.' },
  { judul: 'Dikerjakan, dikabari', isi: 'Kamu menerima kabar kemajuan selama pengerjaan, jadi kalau ada yang melenceng bisa diluruskan lebih awal.', dari: 'kami', pesan: 'Model pertama sudah jalan. Ini grafik hasilnya, lanjut ke bagian laporan.' },
  { judul: 'Periksa, revisi, terima', isi: 'Coba hasilnya, minta revisi sesuai paket, lalu lunasi sisanya. Source code lengkap jadi milikmu.', dari: 'kamu', pesan: 'Sudah kucoba dan jalan. Bagian augmentasi datanya boleh dijelaskan lagi?' },
] as const;

export const PAKET = [
  { nama: 'Tugas', untuk: 'Tugas coding sederhana', harga: 'Rp50–200 ribu', per: 'per tugas', isi: ['Tugas pemrograman dasar', 'Penjelasan kode', '1x revisi gratis', 'Selesai 1–3 hari'], layanan: 'tugas' },
  { nama: 'Project', untuk: 'Website, aplikasi, ML, atau IoT', harga: 'Rp500 ribu–2 juta', per: 'per project', isi: ['Desain tampilan', 'Source code dan dokumentasi', '3x revisi gratis', 'Selesai 5–14 hari'], layanan: 'website' },
  { nama: 'Sistem', untuk: 'Kebutuhan besar atau jangka panjang', harga: 'Sesuai cakupan', per: 'dihitung setelah konsultasi', isi: ['Sistem lengkap, depan sampai belakang', 'Pemeliharaan setelah jadi', 'Revisi tidak dibatasi', 'Jadwal mengikuti kesepakatan'], layanan: 'api' },
];

export const TANYA: [string, string][] = [
  ['Berapa lama pengerjaannya?', 'Tugas sederhana 1–3 hari. Website, aplikasi, dan IoT 5–14 hari. Untuk yang lebih besar, jadwalnya dibuat bersama saat konsultasi.'],
  ['Apakah saya akan paham kodenya?', 'Itu tujuannya. Setiap hasil disertai penjelasan alur dan bagian pentingnya, dan kamu boleh bertanya sampai jelas sebelum presentasi.'],
  ['Bagaimana dengan aturan kampus?', 'Setiap kampus dan dosen punya aturan sendiri soal bantuan dari luar. Periksa dulu aturannya. Kalau yang kamu butuhkan bimbingan atau contoh untuk dipelajari, bilang saja, pengerjaannya kami sesuaikan.'],
  ['Bagaimana cara bayarnya?', 'DP 50% di awal, sisanya setelah hasil kamu setujui. Bisa lewat transfer BCA, BRI, Mandiri, e-wallet GoPay, OVO, DANA, ShopeePay, atau QRIS.'],
  ['Bagaimana kalau hasilnya belum sesuai?', 'Revisi gratis tersedia di setiap paket: 1x untuk Tugas dan 3x untuk Project. Patokannya kebutuhan yang disepakati di awal.'],
  ['Apakah data saya aman?', 'Identitas dan berkasmu tidak dibagikan ke siapa pun. Untuk project usaha, perjanjian kerahasiaan (NDA) bisa disiapkan.'],
  ['Boleh menentukan teknologinya?', 'Boleh. Sebutkan bahasa, framework, atau versi yang diminta. Kalau belum yakin, kami bantu memilih.'],
];
