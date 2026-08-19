'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { CanvasScrollHero } from './components/CanvasScrollHero';
import { WebGLShaderBackground } from './components/WebGLShaderBackground';
import { Css3dCurvedGallery } from './components/Css3dCurvedGallery';
import { Phase8_LightContact } from './components/Phase8_LightContact';
import './schemeengine.css';

export function HomeModule() {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const lenis = new Lenis({
      duration: 0.9,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.35,
      touchMultiplier: 1.8,
    });

    lenis.on('scroll', ScrollTrigger.update);
    const tickerCb = (time: number) => { lenis.raf(time * 1000); };
    gsap.ticker.add(tickerCb);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerCb);
      lenis.destroy();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <div className="relative w-full bg-black text-[#FEF9EF] select-none">
      {/* ================================================================= */}
      {/* SECTION 1: HERO — 240-Frame Canvas Scroll Sequence (500vh)        */}
      {/* ================================================================= */}
      <CanvasScrollHero />

      {/* ================================================================= */}
      {/* SECTION 2: ARTISAN — Tất cả fixed elements có id để toggle        */}
      {/* CanvasScrollHero sẽ ẩn chúng bằng opacity/visibility khi active   */}
      {/* ================================================================= */}

      {/* Tầng nền WebGL Shader (id trực tiếp trên fixed div bên trong component) */}
      <WebGLShaderBackground />

      {/* Lớp Phủ Film Grain */}
      <div
        id="artisan-film-grain"
        className="fixed inset-0 pointer-events-none z-[5] opacity-25 mix-blend-overlay"
        style={{
          transition: 'opacity 0.4s ease',
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* CSS 3D Spiral Gallery (id trực tiếp trên fixed div bên trong component) */}
      <Css3dCurvedGallery />

      {/* Header */}
      <header id="artisan-header" className="header" style={{ opacity: 1, transition: 'opacity 0.4s ease' }}>
        <div className="container mx-auto px-6 sm:px-12">
          <nav className="nav flex items-center justify-between py-6">
            <div className="left-nav flex items-center gap-8">
              <a href="#pin-track" className="nav-link">
                <div className="nav-t text-sm tracking-[0.25em] hover:text-[#D4AF37] transition-colors font-mono">NGHỆ NHÂN</div>
              </a>
              <a href="#pin-track" className="nav-link">
                <div className="nav-t text-sm tracking-[0.25em] hover:text-[#D4AF37] transition-colors font-mono">KIỆT TÁC</div>
              </a>
            </div>

            <Link href="/" className="brand-logo">
              <div className="home-logo-container flex items-center gap-1">
                <span className="text-[#D4AF37] font-mono text-base">[</span>
                <span className="font-black text-xl tracking-tighter uppercase text-white font-['Neuepower_Ultra']">WOOD SANCTUARY</span>
                <span className="text-[#D4AF37] font-mono text-base">]</span>
              </div>
            </Link>

            <div className="right-nav flex items-center gap-8">
              <a href="#pin-track" className="nav-link">
                <div className="nav-t text-sm tracking-[0.25em] hover:text-[#D4AF37] transition-colors font-mono">BỘ SƯU TẬP</div>
              </a>
              <a href="#contact-section" className="nav-link text-[#D4AF37] border border-[#D4AF37]/50 hover:border-white hover:text-white px-4 py-1.5 rounded transition-all shadow-sm">
                <div className="nav-t text-xs tracking-[0.25em] font-mono font-semibold">TƯ VẤN ZALO</div>
              </a>
            </div>
          </nav>
        </div>
      </header>

      {/* Track cuộn ảo 11.800px Nghệ Nhân & Bộ Sưu Tập */}
      <main id="main" data-namespace="home" className="page-wrapper transition-main">
        <div className="page-content" style={{ opacity: 1 }}>
          <section className="section">
            <div id="pin-track" className="pin-spacer" style={{ width: '100%', height: '11800px' }}>
              <div id="artisan-home-wrapper" className="home-wrapper w-dyn-list fixed inset-0 w-full h-screen pointer-events-none" style={{ transition: 'opacity 0.4s ease' }}>
                <div className="home-footer fixed bottom-0 inset-x-0 z-[4] pb-8 px-8 pointer-events-none">
                  <div className="container mx-auto flex flex-col items-center">
                    <div id="home-scroll-indicator" className="scroll-indicator flex flex-col items-center gap-1 text-[11px] font-mono tracking-[0.3em] text-neutral-400 uppercase mb-4 animate-bounce">
                      <span>CUỘN ĐỂ THƯỞNG LÃM</span>
                      <span className="text-[#D4AF37] text-base">↓</span>
                    </div>
                    <div className="home-footer-grid w-full flex items-center justify-between text-xs font-mono text-neutral-500 uppercase tracking-widest border-t border-white/10 pt-4">
                      <div className="clip left">GỖ QUÝ NGHÌN NĂM</div>
                      <div className="clip left">ĐIÊU KHẮC THỦ CÔNG</div>
                      <div className="clip right text-[#D4AF37] font-semibold">[ ĐỘC BẢN ]</div>
                      <div className="clip right">DI SẢN TRƯỜNG TỒN</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Section Liên Hệ */}
      <Phase8_LightContact />
    </div>
  );
}
