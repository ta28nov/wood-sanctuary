# CHUYÊN ĐỀ 07: BẢO TÀNG SỐ & ANIMATION SPECIFICATION
## WEBSITE THƯƠNG MẠI ĐIỆN TỬ ĐỒ GỖ THỦ CÔNG MỸ NGHỆ

---

## 1. TỔNG QUAN TÍCH HỢP TRÊN TRANG CHỦ

Trải nghiệm **Bảo tàng số (Digital Museum Experience)** không phân tách thành trang riêng mà được **tích hợp trực tiếp vào Trang chủ** (`/`). Khi khách hàng truy cập Trang chủ và cuộn chuột xuống, hệ thống kích hoạt hiệu ứng cuộn điện ảnh (Scroll-driven Frame Animation) dẫn dắt người xem qua các không gian trưng bày tác phẩm đồ gỗ nghệ thuật.

```
 ┌──────────────────┐    FFmpeg Frame    ┌──────────────────┐    GSAP ScrollTrigger    ┌──────────────────┐
 │ Master Video MP4 │ ─────────────────► │ WebP Image Sequence│ ───────────────────────► │ HTML5 Canvas     │
 │ (Full HD 30fps)  │   Extract 15fps    │ (150 - 300 Frames) │   Render trên Trang chủ  │ Tương tác mượt mà│
 └──────────────────┘                    └──────────────────┘                          └──────────────────┘
```

---

## 2. PIPELINE XỬ LÝ ẢNH & TỐI ƯU HIỆU NĂNG

Để đảm bảo website tải nhanh, không giật lag trên thiết bị di động và máy tính:
1. Video quay không gian bảo tàng được xuất thành chuỗi ảnh định dạng **WebP** chất lượng cao (nén < 35KB/frame).
2. Các đoạn lia máy chuyển động xuất 15 frames/giây; các điểm dừng xem tác phẩm (Hold Scenes) chỉ giữ 1 frame và hiển thị bảng thông tin tác phẩm (Overlay card).

### 2.1 Lệnh trích xuất Frame bằng FFmpeg:
```bash
# Trích xuất chuỗi khung hình WebP Full HD 1920x1080
ffmpeg -i museum-master.mp4 -vf "fps=15,scale=1920:1080" -vcodec libwebp -lossless 0 -q:v 80 public/museum-frames/frame_%04d.webp
```

### 2.2 Ma trận Thời gian các Cảnh trên Trang chủ:

| Cảnh (Scene) | Khung hình (Frames) | Tác phẩm gắn liền | Hành vi khi Cuộn chuột |
| :--- | :--- | :--- | :--- |
| **Cảnh 1: Bước vào Không gian** | `001 - 060` | Khung cảnh chung | Mở cửa bước vào sảnh gỗ trầm hương. |
| **Cảnh 2: Tượng Phật Di Lặc** | `061 - 120` | Tượng Phật Di Lặc Trầm Hương | Dừng hình, hiện bảng thông tin tác phẩm + nút xem chi tiết. |
| **Cảnh 3: Tác phẩm Quan Công** | `121 - 180` | Tượng Quan Công Gỗ Trắc | Lia góc quay sang gian phong thủy, hiện thông số và nút mua. |
| **Cảnh 4: Kết thúc Triển lãm** | `181 - 240` | Toàn cảnh bộ sưu tập | Chuyển mượt xuống khu vực Danh mục tác phẩm nổi bật của Trang chủ. |

---

## 3. MÃ NGUỒN MẪU GSAP SCROLLTRIGGER & CANVAS

Component React nhúng trực tiếp vào Trang chủ Next.js:

```tsx
// components/home/HomeMuseumCanvas.tsx
"use client";
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 240;

export default function HomeMuseumCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const images: HTMLImageElement[] = [];

    // Preload chuỗi ảnh WebP
    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      const num = String(i).padStart(4, "0");
      img.src = `/museum-frames/frame_${num}.webp`;
      images.push(img);
    }

    function render(index: number) {
      const img = images[index];
      if (img && ctx && canvas) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const hRatio = canvas.width / img.width;
        const vRatio = canvas.height / img.height;
        const ratio = Math.max(hRatio, vRatio);
        const shiftX = (canvas.width - img.width * ratio) / 2;
        const shiftY = (canvas.height - img.height * ratio) / 2;

        ctx.drawImage(img, 0, 0, img.width, img.height, shiftX, shiftY, img.width * ratio, img.height * ratio);
      }
    }

    images[0].onload = () => render(0);

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "#museum-section",
        start: "top top",
        end: "+=300%", // Độ dài cuộn tương ứng 300vh
        scrub: 0.5,
        pin: true,
        onUpdate: (self) => {
          const frameIndex = Math.min(TOTAL_FRAMES - 1, Math.floor(self.progress * TOTAL_FRAMES));
          render(frameIndex);
        },
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section id="museum-section" className="relative w-full h-screen bg-black overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full object-cover" />
    </section>
  );
}
```

---

## 4. PHƯƠNG ÁN DỰ PHÒNG CHO THIẾT BỊ YẾU (FALLBACK)

1. **Chế độ Giảm chuyển động (`prefers-reduced-motion`)**: Tự động hiển thị slider ảnh tĩnh 4K thông thường nếu thiết bị yêu cầu tắt hiệu ứng động.
2. **Thiết bị Di động**: Giảm số lượng frames xuống 120 frames và giảm độ phân giải xuống 720p để tiết kiệm 3G/4G và bộ nhớ máy.
