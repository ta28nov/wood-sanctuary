'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { ARTWORKS, CATEGORIES } from '@/data/mockData';

// =============================================================================
// HÀM TÍNH TOÁN QUỸ ĐẠO XOẮN ỐC 3D MỞ RỘNG & RÕ NÉT (EXPANSIVE 3D SPIRAL CYLINDER)
// =============================================================================
function getSpiralTransform(dist: number) {
  // dist = 0: Tiêu điểm trung tâm (Phóng lớn chính diện, Z dương, không xoay)
  // dist = -1: Góc Dưới - Trái (Thoát ra ngoài, xoay nghiêng 3D rõ nét)
  // dist = +1: Góc Trên - Phải (Vị trí đón nhận, xoay nghiêng 3D rõ nét)
  // dist > 1: Vòng xoắn ốc uốn sâu vào hậu cảnh

  let x = 0;
  let y = 0;
  let z = 0;
  let rotY = 0;
  let rotX = 0;
  let scale = 1.0;
  let opacity = 0;
  let labelOpacity = 0;
  let glowOpacity = 0;

  if (dist >= -1.6 && dist <= 3.8) {
    if (dist < 0) {
      // Từ Trung tâm (0) trôi mạnh về Góc Dưới - Trái (-1.0 -> -1.6)
      const t = -dist; // 0.0 -> 1.6
      x = -36 * t;
      y = 22 * t;
      z = 100 - 220 * t;
      rotY = 24 * t;
      rotX = -8 * t;
      scale = Math.max(0.3, 1.15 - 0.38 * t);
      opacity = Math.max(0, 1 - t * 0.75);
      labelOpacity = Math.max(0, 1 - t * 2.2);
      glowOpacity = Math.max(0, 1 - t * 2.0);
    } else if (dist <= 1.0) {
      // Từ Trung tâm (0) ngược lên Góc Trên - Phải (1.0)
      const t = dist; // 0.0 -> 1.0
      x = 36 * t;
      y = -22 * t;
      z = 100 - 260 * t;
      rotY = -24 * t;
      rotX = 8 * t;
      scale = 1.15 - 0.32 * t;
      opacity = 1.0 - t * 0.15;
      labelOpacity = Math.max(0, 1 - t * 2.2);
      glowOpacity = Math.max(0, 1 - t * 2.0);
    } else {
      // Vòng xoắn ốc uốn cong mạnh lùi sâu vào không gian 3D (1.0 -> 3.8)
      const t = dist - 1.0; // 0.0 -> 2.8
      x = 36 - 24 * Math.sin(t * 0.9);
      y = -22 - 10 * t;
      z = -160 - 130 * t;
      rotY = -24 - 12 * Math.sin(t * 0.85);
      rotX = 8 - 4 * t;
      scale = Math.max(0.18, 0.83 - 0.24 * t);
      opacity = Math.max(0, 0.85 - t * 0.32);
      labelOpacity = 0;
      glowOpacity = 0;
    }
  }

  return { x, y, z, rotY, rotX, scale, opacity, labelOpacity, glowOpacity };
}

export function Css3dCurvedGallery() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !containerRef.current) return;

    const ctx = gsap.context(() => {
      // DOM Elements
      const heroCard = document.getElementById('hero-card');
      const heroTop = document.getElementById('hero-top-text');
      const heroBot = document.getElementById('hero-bot-text');

      const statement1 = document.getElementById('statement-1');
      const statement2 = document.getElementById('statement-2');
      const statement3 = document.getElementById('statement-3');

      const floatTL = document.getElementById('float-tl');
      const floatBR = document.getElementById('float-br');
      const floatTC = document.getElementById('float-tc');
      const floatBL = document.getElementById('float-bl');
      const floatTR = document.getElementById('float-tr');
      const bottomStack = document.getElementById('bottom-mini-stack');

      const catItems = document.querySelectorAll('.category-rail-item');
      const projectItems = document.querySelectorAll('.cascade-project-card');
      const manifesto = document.getElementById('closing-manifesto-3d');
      const scrollIndicator = document.getElementById('home-scroll-indicator');
      const headerEl = document.querySelector('.header');

      // TƯƠNG TÁC CHUỘT 3D PARALLAX (Mouse Parallax Micro-Tilt)
      let mouseX = 0;
      let mouseY = 0;
      const handleMouseMove = (e: MouseEvent) => {
        mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
      };
      window.addEventListener('mousemove', handleMouseMove);

      // MASTER TIMELINE SCROLLTRIGGER (Tốc độ nhanh, phản hồi tức thì scrub: 0.6)
      ScrollTrigger.create({
        trigger: '#pin-track',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.6, // Tăng tốc độ cuộn và phản hồi nhanh nhạy
        onUpdate: (self) => {
          const p = self.progress; // 0.000 -> 1.000

          // Đổi màu Header sang Tối khi chạm nền Giấy Dó ở đáy trang
          if (headerEl) {
            if (p > 0.95) {
              headerEl.classList.add('header-light-mode');
            } else {
              headerEl.classList.remove('header-light-mode');
            }
          }

          // =========================================================================
          // [GIAI ĐOẠN 1] HERO CINEMATIC (0.00 -> 0.11) - THEO ẢNH 01-03
          // =========================================================================
          if (p < 0.13) {
            const t = p / 0.11; // 0.0 -> 1.0
            if (heroCard) {
              heroCard.style.display = 'block';
              heroCard.style.transform = `translate3d(${-t * 75}vw, 0, ${-t * 220}px) rotateY(${t * 18 + mouseX * 3}deg) rotateX(${-mouseY * 3}deg) scale(${1 - t * 0.35})`;
              heroCard.style.opacity = `${Math.max(0, 1 - t * 1.25)}`;
            }
            if (heroTop) {
              heroTop.style.transform = `translate3d(${-t * 25}vw, ${-t * 70}px, 0) scale(${1 + t * 0.25})`;
              heroTop.style.opacity = `${Math.max(0, 1 - t * 1.5)}`;
            }
            if (heroBot) {
              heroBot.style.transform = `translate3d(${-t * 25}vw, ${t * 70}px, 0) scale(${1 + t * 0.25})`;
              heroBot.style.opacity = `${Math.max(0, 1 - t * 1.5)}`;
            }
          } else {
            if (heroCard) { heroCard.style.display = 'none'; heroCard.style.opacity = '0'; }
          }

          if (scrollIndicator) {
            scrollIndicator.style.opacity = `${Math.max(0, 1 - p * 25)}`;
          }

          // =========================================================================
          // [GIAI ĐOẠN 2] TUYÊN NGÔN 3 BƯỚC (0.11 -> 0.38) - THEO ẢNH 04-14
          // =========================================================================

          // --- Bước 1: Statement 1 + 2 Video Góc (Ảnh 04-06) (0.11 -> 0.20) ---
          if (p >= 0.10 && p < 0.21) {
            const t1 = (p - 0.10) / 0.10;
            const op1 = Math.sin(t1 * Math.PI);
            if (statement1) {
              statement1.style.display = 'block';
              statement1.style.opacity = `${op1}`;
              statement1.style.transform = `translate3d(0, ${(1 - op1) * 30}px, 0)`;
            }
            if (floatTL) {
              floatTL.style.display = 'block';
              floatTL.style.opacity = `${op1 * 0.95}`;
              floatTL.style.transform = `translate3d(0, ${(t1 - 0.5) * 60}px, 0) rotateY(${14 + mouseX * 4}deg) rotateX(${-6 - mouseY * 4}deg)`;
            }
            if (floatBR) {
              floatBR.style.display = 'block';
              floatBR.style.opacity = `${op1 * 0.95}`;
              floatBR.style.transform = `translate3d(0, ${-(t1 - 0.5) * 60}px, 0) rotateY(${-14 + mouseX * 4}deg) rotateX(${6 - mouseY * 4}deg)`;
            }
          } else {
            if (statement1) { statement1.style.display = 'none'; statement1.style.opacity = '0'; }
            if (floatTL) { floatTL.style.display = 'none'; floatTL.style.opacity = '0'; }
            if (floatBR) { floatBR.style.display = 'none'; floatBR.style.opacity = '0'; }
          }

          // --- Bước 2: Statement 2 + Video Trung Tâm Phía Trên (Ảnh 10) (0.20 -> 0.30) ---
          if (p >= 0.20 && p < 0.31) {
            const t2 = (p - 0.20) / 0.10;
            const op2 = Math.sin(t2 * Math.PI);
            if (statement2) {
              statement2.style.display = 'block';
              statement2.style.opacity = `${op2}`;
              statement2.style.transform = `translate3d(0, ${(1 - op2) * 30}px, 0)`;
            }
            if (floatTC) {
              floatTC.style.display = 'block';
              floatTC.style.opacity = `${op2 * 0.95}`;
              floatTC.style.transform = `translate3d(-50%, ${(t2 - 0.5) * 40}px, 0) rotateX(${10 - mouseY * 4}deg)`;
            }
            if (floatBL) {
              floatBL.style.display = 'block';
              floatBL.style.opacity = `${op2 * 0.9}`;
              floatBL.style.transform = `translate3d(0, ${(t2 - 0.5) * 50}px, 0) rotateY(${12 + mouseX * 4}deg)`;
            }
            if (floatTR) {
              floatTR.style.display = 'block';
              floatTR.style.opacity = `${op2 * 0.9}`;
              floatTR.style.transform = `translate3d(0, ${-(t2 - 0.5) * 50}px, 0) rotateY(${-12 + mouseX * 4}deg)`;
            }
          } else {
            if (statement2) { statement2.style.display = 'none'; statement2.style.opacity = '0'; }
            if (floatTC) { floatTC.style.display = 'none'; floatTC.style.opacity = '0'; }
            if (floatBL) { floatBL.style.display = 'none'; floatBL.style.opacity = '0'; }
            if (floatTR) { floatTR.style.display = 'none'; floatTR.style.opacity = '0'; }
          }

          // --- Bước 3: Statement 3 + Cụm thẻ mini nhô lên từ đáy (Ảnh 14) (0.30 -> 0.39) ---
          if (p >= 0.30 && p < 0.40) {
            const t3 = (p - 0.30) / 0.09;
            const op3 = Math.sin(t3 * Math.PI);
            if (statement3) {
              statement3.style.display = 'block';
              statement3.style.opacity = `${op3}`;
              statement3.style.transform = `translate3d(0, ${(1 - op3) * 30}px, 0)`;
            }
            if (bottomStack) {
              bottomStack.style.display = 'flex';
              bottomStack.style.opacity = `${op3}`;
              bottomStack.style.transform = `translate3d(-50%, ${70 - op3 * 70}px, 0)`;
            }
          } else {
            if (statement3) { statement3.style.display = 'none'; statement3.style.opacity = '0'; }
            if (bottomStack) { bottomStack.style.display = 'none'; bottomStack.style.opacity = '0'; }
          }

          // =========================================================================
          // [GIAI ĐOẠN 3] BỘ SƯU TẬP QUỸ ĐẠO XOẮN ỐC 3D MỞ RỘNG (0.39 -> 0.88)
          // =========================================================================
          const streamStart = 0.39;
          const streamEnd = 0.88;

          if (p >= streamStart && p <= streamEnd) {
            const streamProgress = (p - streamStart) / (streamEnd - streamStart); // 0.0 -> 1.0
            const totalCards = projectItems.length;

            projectItems.forEach((item, idx) => {
              const el = item as HTMLElement;
              const cardSlot = idx / Math.max(1, totalCards - 1);
              // Khoảng cách cuộn nới rộng để hiển thị tách bạch từng tác phẩm
              const dist = (cardSlot - streamProgress) * 3.2;

              const { x, y, z, rotY, rotX, scale, opacity, labelOpacity, glowOpacity } = getSpiralTransform(dist);

              if (opacity > 0.02) {
                el.style.display = 'block';
                el.style.transform = `translate3d(${x + mouseX * 2}vw, ${y + mouseY * 2}vh, ${z}px) rotateY(${rotY + mouseX * 4}deg) rotateX(${rotX - mouseY * 4}deg) scale(${scale})`;
                el.style.opacity = `${opacity}`;

                // Hiệu ứng phát sáng quầng vàng khi thẻ ở vị trí trung tâm Active
                const frame = el.querySelector('.artwork-frame') as HTMLElement | null;
                if (frame) {
                  frame.style.boxShadow = `0 25px 70px rgba(0,0,0,0.95), 0 0 ${glowOpacity * 60}px rgba(212,175,55,${glowOpacity * 0.35})`;
                  frame.style.borderColor = `rgba(212,175,55,${0.2 + glowOpacity * 0.5})`;
                }

                const label = el.querySelector('.project-labels') as HTMLElement | null;
                if (label) {
                  label.style.opacity = `${labelOpacity}`;
                }
              } else {
                el.style.display = 'none';
                el.style.opacity = '0';
              }
            });

            // Tiêu đề 4 Danh mục lớn trên ray trái (Tuyệt đối không có số thừa)
            catItems.forEach((item, idx) => {
              const el = item as HTMLElement;
              const catSlot = idx / 4;
              const activeStart = catSlot;
              const activeEnd = activeStart + 0.25;

              if (streamProgress >= activeStart && streamProgress < activeEnd) {
                const catT = (streamProgress - activeStart) / 0.25;
                const catOp = Math.sin(catT * Math.PI);
                el.style.display = 'block';
                el.style.opacity = `${catOp}`;
                el.style.transform = `translate3d(0, ${(1 - catOp) * 20}px, 0)`;
              } else {
                el.style.display = 'none';
                el.style.opacity = '0';
              }
            });
          } else {
            projectItems.forEach((item) => {
              (item as HTMLElement).style.display = 'none';
              (item as HTMLElement).style.opacity = '0';
            });
            catItems.forEach((item) => {
              (item as HTMLElement).style.display = 'none';
              (item as HTMLElement).style.opacity = '0';
            });
          }

          // =========================================================================
          // [GIAI ĐOẠN 4] CLOSING MANIFESTO 3D (0.88 -> 0.96)
          // =========================================================================
          if (manifesto) {
            if (p >= 0.88 && p <= 0.96) {
              const tMan = (p - 0.88) / 0.08;
              const manOp = Math.sin(tMan * Math.PI);
              manifesto.style.display = 'flex';
              manifesto.style.opacity = `${manOp}`;
              manifesto.style.transform = `translate3d(0, 0, ${-60 + tMan * 60}px) scale(${0.92 + tMan * 0.12})`;
            } else {
              manifesto.style.display = 'none';
              manifesto.style.opacity = '0';
            }
          }
        },
      });

      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
      };
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-10 overflow-hidden"
      id="artisan-gallery-3d"
      style={{ perspective: '1400px', transformStyle: 'preserve-3d', transition: 'opacity 0.4s ease' }}
    >
      {/* ===================================================================== */}
      {/* 1. HERO MEDIA & TEXT OVERLAY                                          */}
      {/* ===================================================================== */}
      <div
        id="hero-card"
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[72vw] max-w-[900px] aspect-video z-20"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div
          id="hero-top-text"
          className="absolute -top-16 inset-x-0 text-center font-['Neuepower_Ultra'] text-3xl sm:text-5xl md:text-6xl text-white uppercase tracking-tight leading-none pointer-events-none drop-shadow-[0_10px_35px_rgba(0,0,0,0.95)]"
        >
          TUYỆT TÁC TỪ NHỮNG PHÔI GỖ
        </div>

        <div className="artwork-frame relative w-full h-full rounded-lg border border-white/20 overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.95)] bg-neutral-950 card-3d-reflect transition-all duration-300">
          <Image
            src="/images/artworks/artwork_1.webp"
            alt="Hero Artwork"
            fill
            priority
            className="object-cover"
            sizes="80vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
        </div>

        <div
          id="hero-bot-text"
          className="absolute -bottom-16 inset-x-0 text-center font-['Neuepower_Ultra'] text-3xl sm:text-5xl md:text-6xl text-white uppercase tracking-tight leading-none pointer-events-none drop-shadow-[0_10px_35px_rgba(0,0,0,0.95)]"
        >
          NGHÌN NĂM NGUYÊN BẢN.
        </div>
      </div>

      {/* ===================================================================== */}
      {/* 2. TUYÊN NGÔN 3 BƯỚC TRUNG TÂM (Chữ Lớn, Tương Phản Vàng/Trắng)        */}
      {/* ===================================================================== */}
      <div className="absolute inset-0 flex items-center justify-center px-6 pointer-events-none z-20">
        {/* Tuyên ngôn 1 */}
        <div
          id="statement-1"
          className="text-center max-w-3xl hidden opacity-0"
        >
          <p className="font-sans font-light text-2xl sm:text-4xl md:text-5xl text-white leading-[1.35] drop-shadow-[0_12px_35px_rgba(0,0,0,0.95)]">
            <strong className="text-[#D4AF37] font-semibold">Wood Sanctuary</strong> là không gian quy tụ những pho tượng và phù điêu gỗ quý độc bản bậc nhất Việt Nam.
          </p>
        </div>

        {/* Tuyên ngôn 2 */}
        <div
          id="statement-2"
          className="text-center max-w-3xl hidden opacity-0"
        >
          <p className="font-sans font-light text-2xl sm:text-4xl md:text-5xl text-white leading-[1.35] drop-shadow-[0_12px_35px_rgba(0,0,0,0.95)]">
            Mỗi tác phẩm là sự kết tinh giữa linh khí ngàn năm của <span className="text-[#D4AF37] font-medium">phôi gỗ tự nhiên</span> và bàn tay tài hoa của các <span className="text-[#D4AF37] font-medium">Nghệ nhân Ưu tú</span>.
          </p>
        </div>

        {/* Tuyên ngôn 3 */}
        <div
          id="statement-3"
          className="text-center max-w-3xl hidden opacity-0"
        >
          <p className="font-sans font-light text-2xl sm:text-4xl md:text-5xl text-white leading-[1.35] drop-shadow-[0_12px_35px_rgba(0,0,0,0.95)]">
            Chúng tôi cam kết gìn giữ giá trị thủ công trường tồn, kiến tạo nên những tác phẩm nghệ thuật <span className="text-[#D4AF37] font-medium">xứng tầm di sản</span>.
          </p>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* 3. CÁC THẺ FLOATING VIDEO THEO ẢNH 05 - 14                           */}
      {/* ===================================================================== */}
      <div
        id="float-tl"
        className="absolute left-[6vw] top-[16vh] w-[22vw] max-w-[320px] aspect-video rounded-lg border border-white/15 overflow-hidden shadow-2xl hidden opacity-0 z-10"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <Image src="/images/artworks/artwork_2.webp" alt="Thumb 1" fill className="object-cover" sizes="25vw" />
      </div>

      <div
        id="float-br"
        className="absolute right-[6vw] bottom-[18vh] w-[24vw] max-w-[360px] aspect-video rounded-lg border border-white/15 overflow-hidden shadow-2xl hidden opacity-0 z-10"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <Image src="/images/artworks/artwork_3.webp" alt="Thumb 2" fill className="object-cover" sizes="25vw" />
      </div>

      <div
        id="float-tc"
        className="absolute left-1/2 top-[10vh] -translate-x-1/2 w-[34vw] max-w-[480px] aspect-video rounded-lg border border-white/20 overflow-hidden shadow-2xl hidden opacity-0 z-10"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <Image src="/images/artworks/artwork_4.webp" alt="Thumb Top" fill className="object-cover" sizes="35vw" />
      </div>

      <div
        id="float-bl"
        className="absolute left-[6vw] bottom-[18vh] w-[22vw] max-w-[320px] aspect-video rounded-lg border border-white/15 overflow-hidden shadow-2xl hidden opacity-0 z-10"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <Image src="/images/artworks/artwork_5.webp" alt="Thumb 3" fill className="object-cover" sizes="25vw" />
      </div>

      <div
        id="float-tr"
        className="absolute right-[6vw] top-[16vh] w-[22vw] max-w-[320px] aspect-video rounded-lg border border-white/15 overflow-hidden shadow-2xl hidden opacity-0 z-10"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <Image src="/images/artworks/artwork_6.webp" alt="Thumb 4" fill className="object-cover" sizes="25vw" />
      </div>

      <div
        id="bottom-mini-stack"
        className="absolute left-1/2 bottom-8 -translate-x-1/2 hidden opacity-0 items-end gap-3 z-10"
      >
        {[7, 8, 9, 10, 11].map((num, i) => (
          <div
            key={num}
            className="relative w-16 sm:w-24 aspect-video rounded-sm overflow-hidden border border-white/25 shadow-lg"
            style={{ transform: `translateY(${i * 6}px)` }}
          >
            <Image src={`/images/artworks/artwork_${num}.webp`} alt="Mini" fill className="object-cover" sizes="15vw" />
          </div>
        ))}
      </div>

      {/* ===================================================================== */}
      {/* 4. TIÊU ĐỀ DANH MỤC TRÊN RAY TRÁI                                     */}
      {/* ===================================================================== */}
      <div className="absolute left-[5vw] top-[14vh] z-30 pointer-events-none max-w-[34vw]">
        {CATEGORIES.map((cat) => (
          <div
            key={cat.id}
            className="category-rail-item absolute top-0 left-0 hidden opacity-0"
          >
            <div className="font-mono text-xs sm:text-sm text-[#D4AF37] uppercase tracking-[0.25em] mb-2 font-medium">
              {cat.subtitle}
            </div>
            <h2 className="font-['Neuepower_Ultra'] text-3xl sm:text-5xl md:text-6xl text-white uppercase tracking-tight leading-none drop-shadow-[0_10px_30px_rgba(0,0,0,0.95)]">
              {cat.title}
            </h2>
          </div>
        ))}
      </div>

      {/* ===================================================================== */}
      {/* 5. BỘ SƯU TẬP QUỸ ĐẠO XOẮN ỐC 3D MỞ RỘNG (ẢNH 58vw, TÁCH BIỆT RÕ RÀNG)*/}
      {/* ===================================================================== */}
      <div
        className="absolute inset-0 pointer-events-auto"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {ARTWORKS.map((art, idx) => (
          <div
            key={art.id}
            className="cascade-project-card absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[58vw] max-w-[820px] aspect-video cursor-pointer hidden opacity-0"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* Khung Kiệt Tác Phóng Lớn Cao Cấp Có Glow Viền Vàng */}
            <div className="artwork-frame relative w-full h-full rounded-lg border border-white/20 overflow-hidden bg-neutral-950 group card-3d-reflect transition-all duration-300">
              <Image
                src={`/images/artworks/artwork_${(idx % 16) + 1}.webp`}
                alt={art.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="65vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-50 group-hover:opacity-20 transition-opacity" />
            </div>

            {/* 3 Dòng Nhãn Chữ Nghệ Nhân (Tách biệt, khoảng cách thoáng đãng mt-6) */}
            <div className="project-labels mt-6 text-center pointer-events-none transition-opacity duration-300 opacity-0">
              <div className="font-['Neuepower_Ultra'] text-base sm:text-xl text-white uppercase tracking-wide drop-shadow-md">
                {art.artistName}
              </div>
              <div className="font-mono text-sm sm:text-base text-[#D4AF37] uppercase tracking-widest mt-1 font-medium">
                {art.name}
              </div>
              <div className="font-mono text-xs text-neutral-400 uppercase tracking-widest mt-1">
                {art.material} · {art.woodAge || 'NGUYÊN BẢN'}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ===================================================================== */}
      {/* 6. CLOSING MANIFESTO 3D                                               */}
      {/* ===================================================================== */}
      <div
        id="closing-manifesto-3d"
        className="absolute inset-0 hidden flex-col items-center justify-center text-center px-6 z-30 opacity-0 pointer-events-none"
      >
        <h1 className="font-['Neuepower_Ultra'] text-3xl sm:text-6xl md:text-7xl text-white uppercase tracking-tight leading-[1.1] max-w-4xl drop-shadow-[0_15px_40px_rgba(0,0,0,0.95)]">
          MỖI TÁC PHẨM LÀ MỘT DI SẢN.
        </h1>
        <h2 className="font-['Neuepower_Ultra'] text-2xl sm:text-5xl md:text-6xl text-[#D4AF37] uppercase tracking-tight leading-[1.1] max-w-4xl mt-3 drop-shadow-[0_15px_40px_rgba(0,0,0,0.95)]">
          ĐỘC BẢN &amp; TRƯỜNG TỒN.
        </h2>
        <p className="font-mono text-xs sm:text-base text-neutral-300 uppercase tracking-[0.3em] mt-8 max-w-lg">
          CHÚNG TÔI KIẾN TẠO GIÁ TRỊ VƯỢT THỜI GIAN
        </p>
      </div>
    </div>
  );
}
