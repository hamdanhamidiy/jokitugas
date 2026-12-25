# hamidiy.dev, jasa tugas coding

Next.js 16, Three.js, GSAP, dan Lenis. Semua halaman dibuat statis saat build.

```
npm install
npm run dev
```

Lalu buka http://localhost:3000.

## Mengubah isi

Teks, harga, kontak, dan proyek ada di `src/isi/situs.ts`. Screenshot proyek ada di `public/karya/`.

## Susunan

- `src/komponen/papan.ts`: keyboard 3D di pembuka
- `src/komponen/Gerak.tsx`: gulir halus, gerak masuk, dan tirai pindah halaman
- `src/app/globals.css`: warna, huruf, dan tata letak

`vercel.json` memberi tahu Vercel bahwa proyek ini memakai Next.js, karena versi sebelumnya HTML statis.
