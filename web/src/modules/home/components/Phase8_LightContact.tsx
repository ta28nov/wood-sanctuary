'use client';

import React from 'react';

export function Phase8_LightContact() {
  return (
    <section
      id="contact-section"
      className="relative w-full min-h-screen bg-[#F5F3EF] text-[#1C1917] z-30 py-28 px-6 sm:px-12 flex flex-col justify-between select-none"
    >
      <div className="max-w-7xl mx-auto w-full flex flex-col gap-16">
        
        {/* Header Liên Hệ Vòng Cung Điển Hình Của Scheme Engine */}
        <div className="text-center flex flex-col items-center">
          <span className="font-mono text-xs uppercase tracking-[0.35em] text-neutral-500 mb-2">
            [ KHÔNG GIAN THƯỞNG LÃM &amp; TƯ VẤN ]
          </span>

          <h2 className="font-['Neuepower_Ultra'] text-3xl sm:text-5xl md:text-6xl text-[#1C1917] uppercase tracking-tight">
            KẾT NỐI TƯ VẤN
          </h2>

          {/* Dải Dấu Chấm Vòng Cung Typographic (Hà Nội ... Sài Gòn) */}
          <div className="mt-4 flex items-center justify-center gap-3 font-mono text-xs text-neutral-600 tracking-widest max-w-lg w-full">
            <span className="font-bold text-[#1C1917]">HÀ NỘI</span>
            <span className="flex-1 border-b border-dotted border-neutral-400 h-0" />
            <span className="font-bold text-[#1C1917]">SÀI GÒN</span>
          </div>
        </div>

        {/* Danh Bạ Phân Cột Thông Tin Chuyên Sâu */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 pt-8 border-t border-neutral-300">
          
          {/* Cột 1: Nghệ Nhân Trưởng */}
          <div className="flex flex-col gap-2.5">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500 font-semibold">
              [ NGHỆ NHÂN TRƯỞNG ]
            </h4>
            <div className="flex flex-col text-sm text-[#1C1917]">
              <span className="font-bold text-base font-['Neuepower_Ultra'] tracking-tight">
                Nguyễn Văn Triết
              </span>
              <span className="text-neutral-600 text-xs mt-0.5">Hội đồng Cố vấn Điêu khắc</span>
              <a href="tel:0988123456" className="font-mono text-xs mt-2 text-[#8B5A2B] hover:underline">
                0988.123.456
              </a>
              <span className="text-neutral-500 text-[11px]">triet.nguyen@woodsanctuary.art</span>
            </div>
          </div>

          {/* Cột 2: Ban Giám Định Gỗ */}
          <div className="flex flex-col gap-2.5">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500 font-semibold">
              [ GIÁM ĐỊNH GỖ QUÝ ]
            </h4>
            <div className="flex flex-col text-sm text-[#1C1917]">
              <span className="font-bold text-base font-['Neuepower_Ultra'] tracking-tight">
                Ban Giám Định Độc Bản
              </span>
              <span className="text-neutral-600 text-xs mt-0.5">Thẩm định tuổi phôi &amp; nguồn gốc</span>
              <a href="tel:0912345678" className="font-mono text-xs mt-2 text-[#8B5A2B] hover:underline">
                0912.345.678
              </a>
              <span className="text-neutral-500 text-[11px]">giamdinh@woodsanctuary.art</span>
            </div>
          </div>

          {/* Cột 3: Trực Tuyến Zalo CSKH */}
          <div className="flex flex-col gap-2.5">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500 font-semibold">
              [ HỖ TRỢ TRỰC TIẾP ZALO ]
            </h4>
            <div className="flex flex-col text-sm text-[#1C1917]">
              <span className="font-bold text-base font-['Neuepower_Ultra'] tracking-tight">
                CSKH &amp; Tư Vấn 1-1
              </span>
              <span className="text-neutral-600 text-xs mt-0.5">Tiếp nhận yêu cầu đẽo gọt riêng</span>
              <a
                href="https://zalo.me"
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-block font-mono text-[11px] uppercase tracking-wider px-4 py-2 rounded bg-[#1C1917] text-white hover:bg-[#8B5A2B] transition-colors text-center font-bold"
              >
                [ NHẮN TIN QUA ZALO ]
              </a>
            </div>
          </div>

          {/* Cột 4: Showroom Bảo Tàng */}
          <div className="flex flex-col gap-2.5">
            <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500 font-semibold">
              [ KHÔNG GIAN TRƯNG BÀY ]
            </h4>
            <div className="flex flex-col text-xs text-neutral-700 gap-2">
              <div>
                <strong className="text-[#1C1917] block font-semibold">BẢO TÀNG HÀ NỘI:</strong>
                <span>Khu Đô Thị Ecopark, Văn Giang, Hưng Yên</span>
              </div>
              <div>
                <strong className="text-[#1C1917] block font-semibold">SHOWROOM SÀI GÒN:</strong>
                <span>Thảo Điền, Thành Phố Thủ Đức, TP. HCM</span>
              </div>
            </div>
          </div>

        </div>

        {/* Footer Bản Quyền Minimalist */}
        <div className="pt-10 border-t border-neutral-300 flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono text-neutral-500 gap-4">
          <span>© 2026 WOOD SANCTUARY ART. ALL RIGHTS RESERVED.</span>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-[#1C1917] transition-colors">[ ĐIỀU KHOẢN ]</a>
            <a href="#" className="hover:text-[#1C1917] transition-colors">[ BẢO MẬT ]</a>
            <a href="#" className="hover:text-[#1C1917] transition-colors">[ CÂU HỎI THƯỜNG GẶP ]</a>
          </div>
        </div>

      </div>
    </section>
  );
}
