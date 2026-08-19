'use client';

import React, { useEffect, useRef, useState } from 'react';

const TOTAL_FRAMES = 240;
const LRU_WINDOW = 30;
const INITIAL_BURST = 20;

// IDs of artisan fixed elements to hide during hero phase
const ARTISAN_IDS = [
  'artisan-webgl-bg',
  'artisan-film-grain',
  'artisan-gallery-3d',
  'artisan-header',
  'artisan-home-wrapper',
];

function setArtisanVisibility(visible: boolean) {
  for (const id of ARTISAN_IDS) {
    const el = document.getElementById(id);
    if (!el) continue;
    if (visible) {
      el.style.opacity = '';
      el.style.visibility = '';
      el.style.pointerEvents = '';
    } else {
      el.style.opacity = '0';
      el.style.visibility = 'hidden';
      el.style.pointerEvents = 'none';
    }
  }
}

export function CanvasScrollHero() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const blobCache = useRef<Map<number, Blob>>(new Map());
  const bmpCache = useRef<Map<number, ImageBitmap>>(new Map());
  const pending = useRef<Set<number>>(new Set());
  const curFrame = useRef(0);
  const tgtFrame = useRef(0);
  const lastDrawn = useRef(-1);
  const lastBmp = useRef<ImageBitmap | null>(null);
  const raf = useRef<number | null>(null);
  const artisanHidden = useRef(true); // track state to avoid redundant DOM writes
  const [ready, setReady] = useState(false);

  // -- Tải Blob nhị phân --
  const loadBlob = async (i: number) => {
    if (blobCache.current.has(i)) return blobCache.current.get(i)!;
    try {
      const r = await fetch(`/scroll_frames/frame_${String(i).padStart(4, '0')}.webp`);
      if (!r.ok) return null;
      const b = await r.blob();
      blobCache.current.set(i, b);
      return b;
    } catch { return null; }
  };

  // -- Giải mã ImageBitmap bất đồng bộ --
  const decode = async (i: number) => {
    if (bmpCache.current.has(i) || pending.current.has(i)) return bmpCache.current.get(i) ?? null;
    pending.current.add(i);
    try {
      const blob = await loadBlob(i);
      if (!blob) { pending.current.delete(i); return null; }
      const bmp = await createImageBitmap(blob);
      bmpCache.current.set(i, bmp);
      pending.current.delete(i);
      return bmp;
    } catch { pending.current.delete(i); return null; }
  };

  // -- LRU: Thu hồi + prefetch --
  const manageLRU = (center: number) => {
    const lo = Math.max(0, center - LRU_WINDOW);
    const hi = Math.min(TOTAL_FRAMES - 1, center + LRU_WINDOW);
    for (const [k, v] of bmpCache.current) {
      if (k < lo || k > hi) { v.close(); bmpCache.current.delete(k); }
    }
    for (let i = Math.max(0, center - 15); i <= Math.min(TOTAL_FRAMES - 1, center + 15); i++) {
      if (!bmpCache.current.has(i) && blobCache.current.has(i)) decode(i);
    }
  };

  // -- Priority Loading + ẩn artisan khi khởi tạo --
  useEffect(() => {
    let dead = false;

    // Ẩn artisan ngay khi mount (hero đang ở đầu trang)
    setArtisanVisibility(false);
    artisanHidden.current = true;

    (async () => {
      const ps = [];
      for (let i = 0; i < INITIAL_BURST; i++) ps.push(decode(i));
      await Promise.all(ps);
      if (!dead) setReady(true);
      for (let i = INITIAL_BURST; i < TOTAL_FRAMES; i += 25) {
        if (dead) break;
        const batch = [];
        for (let j = i; j < Math.min(TOTAL_FRAMES, i + 25); j++) batch.push(loadBlob(j));
        await Promise.all(batch);
      }
    })();
    return () => {
      dead = true;
      // Phục hồi artisan khi unmount
      setArtisanVisibility(true);
      bmpCache.current.forEach(b => b.close());
      bmpCache.current.clear();
      blobCache.current.clear();
    };
  }, []);

  // -- Canvas Render Loop --
  useEffect(() => {
    if (!ready || !canvasRef.current || !trackRef.current) return;
    const cvs = canvasRef.current;
    const ctx = cvs.getContext('2d', { alpha: false });
    if (!ctx) return;
    let w = window.innerWidth, h = window.innerHeight;

    const resize = () => {
      w = window.innerWidth; h = window.innerHeight;
      cvs.width = w; cvs.height = h;
      lastDrawn.current = -1;
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = (bmp: ImageBitmap) => {
      const ir = bmp.width / bmp.height, sr = w / h;
      let dw = w, dh = h, ox = 0, oy = 0;
      if (sr > ir) { dh = w / ir; oy = (h - dh) / 2; } else { dw = h * ir; ox = (w - dw) / 2; }
      ctx.drawImage(bmp, ox, oy, dw, dh);
      lastBmp.current = bmp;
    };

    const loop = () => {
      const track = trackRef.current!;
      const rect = track.getBoundingClientRect();
      const scrollLen = track.offsetHeight - window.innerHeight;
      const heroFinished = rect.bottom <= window.innerHeight;

      // -- Toggle artisan visibility (no display:none, GPU-safe) --
      if (heroFinished) {
        if (artisanHidden.current) {
          setArtisanVisibility(true);
          artisanHidden.current = false;
        }
      } else {
        if (!artisanHidden.current) {
          setArtisanVisibility(false);
          artisanHidden.current = true;
        }
      }

      // -- Compute target frame --
      const prog = scrollLen > 0 ? Math.max(0, Math.min(1, -rect.top / scrollLen)) : 0;
      tgtFrame.current = Math.floor(prog * (TOTAL_FRAMES - 1));

      // -- Lerp --
      const diff = tgtFrame.current - curFrame.current;
      if (Math.abs(diff) > 0.02) curFrame.current += diff * 0.35;
      else curFrame.current = tgtFrame.current;
      const fi = Math.min(TOTAL_FRAMES - 1, Math.max(0, Math.round(curFrame.current)));

      if (!bmpCache.current.has(fi)) decode(fi);

      if (fi !== lastDrawn.current) {
        let bmp = bmpCache.current.get(fi);
        if (!bmp) {
          let best = Infinity;
          bmpCache.current.forEach((b, k) => { const d = Math.abs(k - fi); if (d < best) { best = d; bmp = b; } });
        }
        if (bmp) { draw(bmp); lastDrawn.current = fi; }
        else if (lastBmp.current) { draw(lastBmp.current); }
        manageLRU(fi);

        // -- Text overlays --
        const p = fi / (TOTAL_FRAMES - 1);
        const t1 = document.getElementById('hero-seq-t1');
        const t2 = document.getElementById('hero-seq-t2');

        if (t1) {
          if (p <= 0.25) {
            const a = p < 0.05 ? p / 0.05 : p > 0.18 ? Math.max(0, 1 - (p - 0.18) / 0.07) : 1;
            t1.style.opacity = `${a}`;
            t1.style.transform = `translate3d(0, ${(1 - a) * 25}px, 0)`;
          } else { t1.style.opacity = '0'; }
        }
        if (t2) {
          if (p >= 0.40 && p <= 0.75) {
            const rel = (p - 0.40) / 0.35;
            const a = rel < 0.15 ? rel / 0.15 : rel > 0.80 ? Math.max(0, 1 - (rel - 0.80) / 0.20) : 1;
            t2.style.opacity = `${a}`;
            t2.style.transform = `translate3d(0, ${(1 - a) * 25}px, 0)`;
          } else { t2.style.opacity = '0'; }
        }
      }
      raf.current = requestAnimationFrame(loop);
    };
    raf.current = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('resize', resize);
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, [ready]);

  return (
    <div
      ref={trackRef}
      className="scroll-track relative w-full"
      style={{ height: '500vh' }}
    >
      <div
        className="sticky top-0 left-0 w-screen h-screen overflow-hidden bg-black"
        style={{ zIndex: 200 }}
      >
        <canvas
          ref={canvasRef}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block' }}
        />

        {/* Text 1 */}
        <div
          id="hero-seq-t1"
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-8 pointer-events-none z-20 opacity-0"
        >
          <h1 className="font-sans font-black text-3xl sm:text-5xl md:text-6xl text-white uppercase tracking-tight leading-none max-w-3xl drop-shadow-[0_10px_30px_rgba(0,0,0,0.9)]">
            TUYỆT TÁC TỪ PHÔI GỖ NGHÌN NĂM
          </h1>
        </div>

        {/* Text 2 */}
        <div
          id="hero-seq-t2"
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-8 pointer-events-none z-20 opacity-0"
        >
          <h2 className="font-sans font-black text-2xl sm:text-4xl md:text-5xl text-white uppercase tracking-tight leading-tight max-w-2xl drop-shadow-[0_10px_30px_rgba(0,0,0,0.9)]">
            HỘI TỤ LINH KHÍ ĐẤT TRỜI
          </h2>
          <p className="font-sans font-light text-base sm:text-xl text-[#D4AF37] mt-3 max-w-md leading-relaxed">
            Mỗi tác phẩm là độc bản di sản.
          </p>
        </div>
      </div>
    </div>
  );
}
