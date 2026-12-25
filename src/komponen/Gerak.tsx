'use client';

import { useEffect, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Lenis from 'lenis';
import { gsap, ScrollTrigger, SplitText, BERGERAK } from './gsap';

/**
 * Semua gerak umum di satu tempat: gulir halus, judul naik per baris, isi yang
 * masuk bergantian, dan tirai tuts saat berpindah halaman. Tanpa JavaScript atau
 * dengan gerak dikurangi, seluruh isi tetap tampil biasa.
 */
export default function Gerak({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const router = useRouter();
  const lenis = useRef<Lenis | null>(null);
  const tirai = useRef<HTMLDivElement>(null);
  const menutup = useRef(false);
  const penjaga = useRef(0);

  useEffect(() => {
    if (!matchMedia(BERGERAK).matches || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const l = new Lenis({ lerp: 0.12, autoRaf: false });
    lenis.current = l;
    l.on('scroll', ScrollTrigger.update);
    const detak = (t: number) => l.raf(t * 1000);
    gsap.ticker.add(detak);
    return () => {
      gsap.ticker.remove(detak);
      l.destroy();
      lenis.current = null;
    };
  }, []);

  // Gerak masuk, dipasang ulang di setiap halaman.
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(BERGERAK, () => {
      gsap.utils.toArray<HTMLElement>('[data-judul]').forEach((el) => {
        SplitText.create(el, {
          type: 'lines',
          mask: 'lines',
          linesClass: 'baris',
          autoSplit: true,
          onSplit: (s) => gsap.from(s.lines, { yPercent: 115, duration: 1.05, ease: 'expo.out', stagger: 0.09, scrollTrigger: { trigger: el, start: 'top 90%', once: true } }),
        });
      });
      gsap.utils.toArray<HTMLElement>('[data-masuk]').forEach((el) => {
        const isi = el.dataset.masuk === 'grup' ? Array.from(el.children) : [el];
        gsap.from(isi, { autoAlpha: 0, y: 28, duration: 0.8, ease: 'power3.out', stagger: Math.min(0.09, 0.5 / isi.length), clearProps: 'transform,opacity,visibility', scrollTrigger: { trigger: el, start: 'top 94%', once: true } });
      });
      gsap.utils.toArray<HTMLElement>('[data-kata]').forEach((el) => {
        const s = SplitText.create(el, { type: 'words' });
        gsap.fromTo(s.words, { opacity: 0.16 }, { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 48%', scrub: true } });
      });
    });
    document.fonts?.ready.then(() => ScrollTrigger.refresh()).catch(() => {});
    return () => mm.revert();
  }, [path]);

  const buka = useRef(() => {});
  buka.current = () => {
    if (!menutup.current) return;
    menutup.current = false;
    clearTimeout(penjaga.current);
    lenis.current?.start();
    gsap.to(tirai.current!.children, { yPercent: -101, duration: 0.6, ease: 'power3.inOut', stagger: 0.045, delay: 0.05, overwrite: true, onComplete: () => gsap.set(tirai.current, { visibility: 'hidden' }) });
  };
  useEffect(() => {
    const f = requestAnimationFrame(() => requestAnimationFrame(() => buka.current()));
    return () => cancelAnimationFrame(f);
  }, [path]);

  useEffect(() => {
    const tenang = !matchMedia(BERGERAK).matches;
    const klik = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.('a[href]');
      if (!(a instanceof HTMLAnchorElement) || a.target === '_blank') return;
      const url = new URL(a.href);
      if (url.origin !== location.origin) return;
      if (url.pathname === location.pathname) {
        const tujuan = url.hash.length > 1 ? document.getElementById(url.hash.slice(1)) : null;
        if (!tujuan) return;
        e.preventDefault();
        e.stopPropagation();
        if (lenis.current) lenis.current.scrollTo(tujuan, { offset: -72, duration: 1.1 });
        else tujuan.scrollIntoView({ behavior: tenang ? 'auto' : 'smooth' });
        history.pushState(null, '', url.hash);
        tujuan.setAttribute('tabindex', '-1');
        tujuan.focus({ preventScroll: true });
        return;
      }
      if (tenang || menutup.current) return;
      e.preventDefault();
      e.stopPropagation();
      menutup.current = true;
      lenis.current?.stop();
      gsap.set(tirai.current, { visibility: 'visible' });
      gsap.fromTo(tirai.current!.children, { yPercent: 101 }, { yPercent: 0, duration: 0.5, ease: 'power3.inOut', stagger: 0.045, overwrite: true, onComplete: () => router.push(url.pathname + url.search + url.hash) });
      // Layar tidak boleh terkunci kalau halaman tujuan gagal dimuat.
      penjaga.current = window.setTimeout(() => buka.current(), 5000);
    };
    document.addEventListener('click', klik, true);
    return () => document.removeEventListener('click', klik, true);
  }, [router]);

  return (
    <>
      {children}
      <div ref={tirai} className="tirai" aria-hidden="true">
        {[...'tugas'].map((h, i) => (
          <span key={i}>
            <kbd>{h}</kbd>
          </span>
        ))}
      </div>
    </>
  );
}
