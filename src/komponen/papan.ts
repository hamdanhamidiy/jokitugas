import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

/**
 * Keyboard mekanikal untuk pembuka halaman. Tutsnya ikut turun saat pengunjung
 * mengetik, hurufnya muncul di layar kecil, dan enam tuts koral membuka layanan.
 * Semua tuts selebar sama digambar dalam satu perintah (InstancedMesh).
 */

interface Tuts {
  kode: string;
  label: string;
  lebar: number;
  jenis: 'huruf' | 'mod' | 'layanan';
  layanan: number;
  x: number;
  z: number;
  /** Kedalaman tekan, kecepatan, dan apakah sedang ditahan. */
  y: number;
  v: number;
  tahan: number;
  sorot: number;
  grup: number;
  indeks: number;
}

export interface OpsiPapan {
  layanan: string[];
  huruf: string;
  pilih: (i: number) => void;
  siap: () => void;
}

const BARIS: [string, string, number?][][] = [
  [['Escape', 'esc'], ['Digit1', '1', 2], ['Digit2', '2', 2], ['Digit3', '3', 2], ['Digit4', '4', 2], ['Digit5', '5', 2], ['Digit6', '6', 2], ['Backspace', 'hapus', 2]],
  [['Tab', 'tab', 1.5], ...[...'QWERTYUIOP'].map((h): [string, string] => ['Key' + h, h]), ['BracketLeft', '['], ['BracketRight', ']'], ['Backslash', '\\', 1.5]],
  [['CapsLock', 'caps', 1.75], ...[...'ASDFGHJKL'].map((h): [string, string] => ['Key' + h, h]), ['Semicolon', ';'], ['Quote', "'"], ['Enter', 'enter', 2.25]],
  [['ShiftLeft', 'shift', 2.25], ...[...'ZXCVBNM'].map((h): [string, string] => ['Key' + h, h]), ['Comma', ','], ['Period', '.'], ['Slash', '/'], ['ShiftRight', 'shift', 2.75]],
  [['ControlLeft', 'ctrl', 1.25], ['MetaLeft', 'fn', 1.25], ['AltLeft', 'alt', 1.25], ['Space', '', 6.25], ['AltRight', 'alt', 1.25], ['ContextMenu', '{ }', 1.25], ['ControlRight', 'ctrl', 1.25], ['ArrowRight', '→', 1.25]],
];
const HURUF = new Set(BARIS.flat().map(([k]) => k).filter((k) => /^Key|Comma|Period|Slash|Semicolon|Quote|Bracket|Backslash|Space/.test(k)));
const FRASA = ['tugas beres', 'web tayang', 'sensor nyala', 'model jalan', 'kode dijelaskan'];
const WARNA = { huruf: '#f1f3f6', mod: '#4d5b73', layanan: '#ff5a6e', kotak: '#1c222e', tinta: '#12151c' };
const T = 0.62;

/** Tuts mengecil ke atas, seperti tuts sungguhan. */
function bentukTuts(lebar: number) {
  const g = new RoundedBoxGeometry(lebar - 0.07, T, 0.93, 4, 0.1);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i += 1) {
    const naik = (p.getY(i) + T / 2) / T;
    p.setX(i, p.getX(i) - Math.sign(p.getX(i)) * naik * 0.085);
    p.setZ(i, p.getZ(i) - Math.sign(p.getZ(i)) * naik * 0.085 - naik * 0.02);
  }
  return g;
}

export function buatPapan(kanvas: HTMLCanvasElement, opsi: OpsiPapan) {
  let tenang = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const kecil = matchMedia('(max-width: 760px)').matches;
  const renderer = new THREE.WebGLRenderer({ canvas: kanvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 0.92;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const adegan = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const ruang = new RoomEnvironment();
  const env = pmrem.fromScene(ruang, 0.05);
  adegan.environment = env.texture;
  adegan.environmentIntensity = 0.62;
  pmrem.dispose();
  ruang.dispose();

  const cahaya = new THREE.DirectionalLight('#ffffff', 2.3);
  cahaya.position.set(-7, 12, 5);
  cahaya.castShadow = true;
  cahaya.shadow.mapSize.setScalar(kecil ? 1024 : 2048);
  Object.assign(cahaya.shadow.camera, { left: -11, right: 11, top: 8, bottom: -8, near: 1, far: 30 });
  cahaya.shadow.radius = 4;
  cahaya.shadow.normalBias = 0.03;
  adegan.add(cahaya);

  const kamera = new THREE.PerspectiveCamera(26, 1, 1, 80);
  const papan = new THREE.Group();
  adegan.add(papan);
  const buang: { dispose(): void }[] = [env, renderer];
  const simpan = <D extends { dispose(): void }>(d: D) => (buang.push(d), d);

  // Daftar tuts dan letaknya.
  const tuts: Tuts[] = [];
  BARIS.forEach((baris, r) => {
    let x = -7.5;
    baris.forEach(([kode, label, lebar = 1]) => {
      const n = /^Digit([1-6])$/.exec(kode);
      const layanan = n ? Number(n[1]) - 1 : -1;
      const jenis = layanan >= 0 || kode === 'Enter' ? 'layanan' : HURUF.has(kode) ? 'huruf' : 'mod';
      tuts.push({ kode, label: layanan >= 0 ? opsi.layanan[layanan] : label, lebar, jenis, layanan, x: x + lebar / 2, z: r - 2, y: tenang ? 0 : 1.3 + Math.random() * 1.3, v: 0, tahan: 0, sorot: 0, grup: 0, indeks: 0 });
      x += lebar;
    });
  });
  const perKode = new Map(tuts.map((t) => [t.kode, t]));

  // Rangka.
  const bahanKotak = simpan(new THREE.MeshStandardMaterial({ color: WARNA.kotak, roughness: 0.42, metalness: 0.35 }));
  const kotak = new THREE.Mesh(simpan(new RoundedBoxGeometry(15.9, 0.9, 7.35, 6, 0.34)), bahanKotak);
  kotak.position.set(0, -0.62, -0.6);
  kotak.castShadow = kotak.receiveShadow = true;
  papan.add(kotak);

  // Tuts per lebar.
  const bahanTuts = simpan(new THREE.MeshStandardMaterial({ roughness: 0.58, metalness: 0 }));
  const lebar2 = [...new Set(tuts.map((t) => t.lebar))];
  const kelompok = lebar2.map((lebar, g) => {
    const isi = tuts.filter((t) => t.lebar === lebar);
    const mesh = new THREE.InstancedMesh(simpan(bentukTuts(lebar)), bahanTuts, isi.length);
    mesh.castShadow = mesh.receiveShadow = true;
    mesh.frustumCulled = false;
    isi.forEach((t, i) => {
      t.grup = g;
      t.indeks = i;
      mesh.setColorAt(i, new THREE.Color(WARNA[t.jenis]));
    });
    papan.add(mesh);
    buang.push(mesh);
    return { mesh, isi };
  });

  // Tulisan semua tuts dalam satu tekstur.
  const KOLOM = 4;
  const jumlahBaris = Math.ceil(tuts.length / KOLOM);
  const atlas = document.createElement('canvas');
  atlas.width = 1024;
  atlas.height = jumlahBaris * 96;
  const c = atlas.getContext('2d')!;
  c.textBaseline = 'middle';
  c.textAlign = 'center';
  const geser = new Float32Array(tuts.length * 2);
  tuts.forEach((t, i) => {
    const kx = i % KOLOM;
    const ky = Math.floor(i / KOLOM);
    c.fillStyle = t.jenis === 'mod' ? '#e9edf4' : WARNA.tinta;
    c.font = `${t.label.length > 1 ? 650 : 600} ${t.label.length > 1 ? 50 : 62}px ${opsi.huruf}`;
    c.fillText(t.label, kx * 256 + 128, ky * 96 + 50);
    geser.set([kx / KOLOM, 1 - (ky + 1) / jumlahBaris], i * 2);
  });
  const peta = simpan(new THREE.CanvasTexture(atlas));
  peta.colorSpace = THREE.SRGBColorSpace;
  peta.anisotropy = 8;
  const bidang = simpan(new THREE.PlaneGeometry(1.7, 0.6375).rotateX(-Math.PI / 2));
  bidang.setAttribute('geser', new THREE.InstancedBufferAttribute(geser, 2));
  const bahanTulisan = simpan(new THREE.MeshBasicMaterial({ map: peta, transparent: true, depthWrite: false, toneMapped: false }));
  bahanTulisan.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec2 geser;')
      .replace('#include <uv_vertex>', `#include <uv_vertex>\nvMapUv = uv * vec2(${(1 / KOLOM).toFixed(6)}, ${(1 / jumlahBaris).toFixed(6)}) + geser;`);
  };
  const tulisan = new THREE.InstancedMesh(bidang, bahanTulisan, tuts.length);
  tulisan.frustumCulled = false;
  tulisan.renderOrder = 2;
  papan.add(tulisan);
  buang.push(tulisan);

  // Layar kecil di atas tuts.
  const lcd = document.createElement('canvas');
  lcd.width = 1536;
  lcd.height = 128;
  const l = lcd.getContext('2d')!;
  const petaLcd = simpan(new THREE.CanvasTexture(lcd));
  petaLcd.colorSpace = THREE.SRGBColorSpace;
  petaLcd.anisotropy = 8;
  const layar = new THREE.Mesh(simpan(new THREE.PlaneGeometry(15, 1.25).rotateX(-Math.PI / 2)), simpan(new THREE.MeshBasicMaterial({ map: petaLcd, toneMapped: false })));
  layar.position.set(0, -0.155, -3.42);
  papan.add(layar);
  let teks = tenang ? FRASA[0] : '';
  let kedip = true;
  const gambarLcd = () => {
    l.fillStyle = '#0a0d13';
    l.fillRect(0, 0, 1536, 128);
    l.font = `500 66px "JetBrains Mono", monospace`;
    l.textBaseline = 'middle';
    l.fillStyle = '#ff7d8c';
    l.fillText('$', 40, 68);
    l.fillStyle = '#f1f3f6';
    l.fillText(teks, 104, 68);
    if (kedip) {
      l.fillStyle = '#ff5a6e';
      l.fillRect(112 + l.measureText(teks).width, 34, 34, 62);
    }
    petaLcd.needsUpdate = true;
  };
  gambarLcd();

  // Bayangan di meja.
  const meja = new THREE.Mesh(simpan(new THREE.PlaneGeometry(60, 40).rotateX(-Math.PI / 2)), simpan(new THREE.ShadowMaterial({ opacity: 0.2, color: '#1b2540' })));
  meja.position.y = -1.08;
  meja.receiveShadow = true;
  papan.add(meja);

  // Gerak.
  const boneka = new THREE.Object3D();
  const warna = new THREE.Color();
  const putih = new THREE.Color('#ffffff');
  let lepas = 0;
  let arahX = 0;
  let arahY = 0;
  let mx = 0;
  let my = 0;
  let sorot = -1;

  /** Pegas tiap tuts. */
  const hitung = (langkah: number) => {
    for (const t of tuts) {
      const sasaran = t.tahan > 0 ? -0.26 : 0;
      if (tenang) t.y = sasaran;
      else {
        t.v += ((sasaran - t.y) * (t.y > 0.35 ? 60 : 720) - t.v * (t.y > 0.35 ? 11 : 30)) * langkah;
        t.y += t.v * langkah;
      }
      t.tahan = Math.max(0, t.tahan - langkah);
    }
  };

  const susun = (langkah: number) => {
    tuts.forEach((t, i) => {
      t.sorot += ((sorot === i ? 1 : 0) - t.sorot) * Math.min(1, langkah * 14);
      // Saat digulir, tuts terangkat seperti gelombang dari kiri ke kanan.
      const mulai = (t.x + 7.5) / 26 + (t.z + 2) * 0.03;
      const naik = THREE.MathUtils.smoothstep(lepas, mulai, mulai + 0.55);
      const { mesh } = kelompok[t.grup];
      boneka.position.set(t.x, 0.12 + t.y + t.sorot * 0.12 + naik * (3.4 + ((i * 7) % 5) * 0.5), t.z);
      boneka.rotation.set(naik * (((i * 3) % 7) / 7 - 0.35) * 2.2, naik * (((i * 5) % 9) / 9 - 0.5) * 1.6, naik * (((i * 11) % 8) / 8 - 0.5) * 1.8);
      boneka.updateMatrix();
      mesh.setMatrixAt(t.indeks, boneka.matrix);
      boneka.translateY(T / 2 + 0.006);
      boneka.translateZ(-0.02);
      boneka.updateMatrix();
      tulisan.setMatrixAt(i, boneka.matrix);
      if (t.jenis === 'layanan') mesh.setColorAt(t.indeks, warna.set(WARNA.layanan).lerp(putih, t.sorot * 0.35));
    });
    kelompok.forEach(({ mesh }) => {
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    });
    tulisan.instanceMatrix.needsUpdate = true;

    mx += (arahX - mx) * Math.min(1, langkah * 4);
    my += (arahY - my) * Math.min(1, langkah * 4);
    papan.rotation.set(my * 0.05 + lepas * 0.35, sudut + mx * 0.09 + lepas * 0.3, 0);
  };

  let sudut = -0.42;
  const ukur = () => {
    const w = kanvas.clientWidth;
    const h = kanvas.clientHeight;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio, kecil ? 1.5 : 1.75) * mutu);
    renderer.setSize(w, h, false);
    kamera.aspect = w / h;
    const sempit = w < 900;
    sudut = sempit ? -0.5 : -0.42;
    // Jarak dihitung supaya papan selalu selebar bagian layar yang diinginkan.
    const lebarPapan = sempit ? 14.2 : 21.4;
    const jarak = Math.max(lebarPapan / (2 * Math.tan(THREE.MathUtils.degToRad(13)) * kamera.aspect), sempit ? 22 : 30);
    kamera.position.set(0, jarak * 0.72, jarak * 0.7);
    kamera.lookAt(0, 0, 0);
    // Papan digeser ke kanan bawah; judul memakai ruang di kiri atas.
    if (sempit) kamera.setViewOffset(w, h, 0, 0, w, h);
    else kamera.setViewOffset(w, h, -w * 0.225, -h * 0.19, w, h);
    kamera.updateProjectionMatrix();
    renderer.render(adegan, kamera);
  };

  // Mengetik sendiri sampai pengunjung mengambil alih.
  let frasa = 0;
  let posisi = 0;
  let jeda = 1.7;
  let ambilAlih = 0;
  const kodeUntuk = (h: string) => (h === ' ' ? 'Space' : 'Key' + h.toUpperCase());
  const ketikSendiri = (dt: number) => {
    if (ambilAlih > 0) {
      ambilAlih -= dt;
      if (ambilAlih <= 0) {
        teks = '';
        posisi = 0;
        gambarLcd();
      }
      return;
    }
    jeda -= dt;
    if (jeda > 0) return;
    const kata = FRASA[frasa];
    if (posisi < kata.length) {
      const t = perKode.get(kodeUntuk(kata[posisi]));
      if (t) t.tahan = 0.09;
      posisi += 1;
      teks = kata.slice(0, posisi);
      jeda = 0.1 + Math.random() * 0.09;
      if (posisi === kata.length) {
        jeda = 0.4;
      }
    } else if (posisi === kata.length) {
      perKode.get('Enter')!.tahan = 0.14;
      posisi += 1;
      jeda = 1.9;
    } else {
      frasa = (frasa + 1) % FRASA.length;
      posisi = 0;
      teks = '';
      jeda = 0.35;
    }
    gambarLcd();
  };

  // Perangkat yang tidak sanggup mendapat resolusi lebih rendah, lalu gambar diam.
  let lambat = 0;
  let mutu = 1;
  const jaga = (dt: number) => {
    lambat = dt > 0.04 ? lambat + 1 : Math.max(0, lambat - 0.5);
    if (lambat < 14) return;
    lambat = 0;
    if (mutu === 1) {
      mutu = 0.6;
      cahaya.shadow.mapSize.setScalar(512);
      cahaya.shadow.map?.dispose();
      cahaya.shadow.map = null;
      ukur();
    } else {
      tenang = true;
      tampak = false;
      cancelAnimationFrame(bingkai);
      mutu = 1;
      lepas = 0;
      teks = FRASA[0];
      tuts.forEach((t) => (t.tahan = 0));
      gambarLcd();
      ukur();
      gambarSekali();
    }
  };

  let bingkai = 0;
  let tampak = false;
  let lalu = 0;
  let detik = 0;
  const putar = (waktu: number) => {
    if (!tampak) return;
    bingkai = requestAnimationFrame(putar);
    const dt = lalu ? Math.min((waktu - lalu) / 1000, 0.25) : 0.016;
    lalu = waktu;
    detik += dt;
    if (detik > 0.53) {
      detik = 0;
      kedip = !kedip;
      gambarLcd();
    }
    lepas = Math.min(1, Math.max(0, scrollY / (kanvas.clientHeight * 0.95)));
    ketikSendiri(dt);
    // Langkah kecil supaya pegas tetap stabil dan lamanya sama di semua perangkat.
    const langkah = Math.max(1, Math.ceil(dt / 0.012));
    for (let i = 0; i < langkah; i += 1) hitung(dt / langkah);
    susun(dt);
    renderer.render(adegan, kamera);
    jaga(dt);
  };
  const gambarSekali = () => {
    if (tenang) hitung(0.016);
    susun(0.033);
    renderer.render(adegan, kamera);
  };

  // Masukan.
  const kontrol = new AbortController();
  const dengar = { signal: kontrol.signal, passive: true } as const;
  const mengisi = (e: Event) => (e.target as HTMLElement | null)?.closest?.('input, textarea, select, [contenteditable]');
  addEventListener('keydown', (e) => {
    if (!tampak && !tenang) return;
    if (mengisi(e) || e.repeat) return;
    const t = perKode.get(e.code);
    if (!t) return;
    t.tahan = 4;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key.length === 1 || e.key === 'Backspace') {
      if (ambilAlih <= 0) teks = '';
      ambilAlih = 5;
      teks = e.key === 'Backspace' ? teks.slice(0, -1) : (teks + e.key.toLowerCase()).slice(-26);
      gambarLcd();
    }
    if (tenang) gambarSekali();
  }, dengar);
  addEventListener('keyup', (e) => {
    const t = perKode.get(e.code);
    if (t) t.tahan = Math.min(t.tahan, 0.05);
    if (tenang) {
      if (t) t.tahan = 0;
      gambarSekali();
    }
  }, dengar);
  addEventListener('blur', () => tuts.forEach((t) => (t.tahan = 0)), dengar);

  const sinar = new THREE.Raycaster();
  const titik = new THREE.Vector2();
  const cari = (e: PointerEvent) => {
    const b = kanvas.getBoundingClientRect();
    titik.set(((e.clientX - b.left) / b.width) * 2 - 1, -((e.clientY - b.top) / b.height) * 2 + 1);
    sinar.setFromCamera(titik, kamera);
    for (const g of kelompok) g.mesh.computeBoundingSphere();
    const kena = sinar.intersectObjects(kelompok.map((g) => g.mesh), false)[0];
    if (!kena || kena.instanceId === undefined) return null;
    return kelompok.find((g) => g.mesh === kena.object)!.isi[kena.instanceId];
  };
  kanvas.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    arahX = (e.clientX / innerWidth) * 2 - 1;
    arahY = (e.clientY / innerHeight) * 2 - 1;
    const t = cari(e);
    sorot = t ? tuts.indexOf(t) : -1;
    kanvas.style.cursor = t ? 'pointer' : '';
    if (tenang) gambarSekali();
  }, dengar);
  kanvas.addEventListener('pointerleave', () => {
    sorot = -1;
    arahX = arahY = 0;
  }, dengar);
  kanvas.addEventListener('click', (e) => {
    const t = cari(e as PointerEvent);
    if (!t) return;
    t.tahan = 0.14;
    if (t.layanan >= 0) setTimeout(() => opsi.pilih(t.layanan), tenang ? 0 : 190);
    else if (/^Key|Space/.test(t.kode)) {
      if (ambilAlih <= 0) teks = '';
      ambilAlih = 5;
      teks = (teks + (t.kode === 'Space' ? ' ' : t.label.toLowerCase())).slice(-26);
      gambarLcd();
    }
    if (tenang) gambarSekali();
  }, dengar);

  const besar = new ResizeObserver(ukur);
  besar.observe(kanvas);
  const lihat = new IntersectionObserver(([e]) => {
    if (tenang) return gambarSekali();
    const mulai = e.isIntersecting && !tampak;
    tampak = e.isIntersecting;
    if (mulai) {
      lalu = 0;
      cancelAnimationFrame(bingkai);
      bingkai = requestAnimationFrame(putar);
    }
  });
  ukur();
  gambarSekali();
  lihat.observe(kanvas);
  opsi.siap();

  return () => {
    tampak = false;
    cancelAnimationFrame(bingkai);
    kontrol.abort();
    besar.disconnect();
    lihat.disconnect();
    buang.reverse().forEach((d) => d.dispose());
  };
}
