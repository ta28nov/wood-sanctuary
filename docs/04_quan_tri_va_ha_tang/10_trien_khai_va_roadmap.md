# CHUYÊN ĐỀ 10: HẠ TẦNG TRIỂN KHAI & LỘ TRÌNH PHÁT TRIỂN
## WEBSITE THƯƠNG MẠI ĐIỆN TỬ ĐỒ GỖ THỦ CÔNG MỸ NGHỆ

---

## 1. SƠ ĐỒ HẠ TẦNG TRIỂN KHAI (INFRASTRUCTURE ARCHITECTURE)

Hệ thống được thiết kế theo kiến trúc tách biệt hoàn toàn giữa Storefront cho khách hàng và Backend CMS dành cho Quản trị viên:

```
                                  ┌──────────────────────────┐
                                  │   KHÁCH HÀNG / CLIENTS   │
                                  └────────────┬─────────────┘
                                               │
                                               ▼
                                  ┌──────────────────────────┐
                                  │   CLOUDFLARE CDN & WAF   │
                                  └────────────┬─────────────┘
                                               │
                       ┌───────────────────────┴───────────────────────┐
                       ▼                                               ▼
         ┌───────────────────────────┐                   ┌───────────────────────────┐
         │   STOREFRONT CHO KHÁCH    │                   │   STRAPI ADMIN CMS        │
         │   (https://woodsanctuary) │                   │   (https://cms.woodsanct..)│
         │   Next.js App (Vercel)    │                   │   Node.js (VPS / Railway) │
         └─────────────┬─────────────┘                   └─────────────┬─────────────┘
                       │                                               │
                       └───────────────────────┬───────────────────────┘
                                               │
                       ┌───────────────────────┴───────────────────────┐
                       ▼                                               ▼
         ┌───────────────────────────┐                   ┌───────────────────────────┐
         │   POSTGRESQL DATABASE     │                   │   CLOUDFLARE R2 / S3 CDN  │
         │   (Managed Cloud DB)      │                   │   (Lưu trữ Ảnh 4K & Media)│
         └───────────────────────────┘                   └───────────────────────────┘
```

### 1.1 Chi tiết các Thành phần
- **Storefront (Next.js)**: Triển khai trên **Vercel Edge Network** giúp tốc độ phản hồi trang cực nhanh, hỗ trợ Server-Side Rendering (SSR) tối ưu SEO tiếng Việt.
- **Backend Admin (Strapi CMS)**: Triển khai container hóa trên **VPS Cloud (Ubuntu 24.04)** hoặc **Railway** với domain riêng biệt, độc lập hoàn toàn với storefront.
- **Cơ sở Dữ liệu**: **PostgreSQL Managed Instance** đảm bảo tính toàn vẹn dữ liệu và hỗ trợ transaction khóa kho.
- **Lưu trữ Hình ảnh & Video**: **Cloudflare R2 / AWS S3** phục vụ tải ảnh 4K và chuỗi ảnh WebP của Bảo tàng số với băng thông không giới hạn.

---

## 2. QUY TRÌNH CI/CD & TỰ ĐỘNG HÓA

```
[ Developer Push Code ] ──► [ GitHub Actions ]
                                  │
                                  ├── Kiểm tra TypeScript & ESLint
                                  ├── Kiểm tra Build Next.js & Strapi
                                  │
                                  └──► Tự động Deploy lên môi trường Production
```

---

## 3. LỘ TRÌNH PHÁT TRIỂN TINH GỌN (MVP ROADMAP)

Lộ trình được tinh giản, tập trung vào giá trị cốt lõi phục vụ kinh doanh trực tiếp:

```
  GIAI ĐOẠN 1: MVP CORE LAUNCH        GIAI ĐOẠN 2: TỐI ƯU VẬN HÀNH
  (Tháng 1 - Tháng 2)                 (Tháng 3 trở đi)
  ├── 1. Storefront tiếng Việt        ├── 1. Tối ưu hóa chuyển đổi & SEO
  ├── 2. Trang chủ + Bảo tàng số      ├── 2. Thống kê nâng cao trong CMS
  ├── 3. Giỏ hàng & Thanh toán QR/COD └── 3. Mở rộng thêm các bộ sưu tập mới
  ├── 4. Form tư vấn Zalo
  └── 5. Strapi CMS Đăng tải SP
```

### 3.1 Giai đoạn 1: Ra mắt MVP Core (Tháng 1 - Tháng 2)
- **Storefront Next.js**: Giao diện sang trọng tông than trầm & vàng đồng, 100% tiếng Việt.
- **Trang chủ tích hợp Bảo tàng số**: Khách cuộn trang thưởng lãm không gian triển lãm với GSAP ScrollTrigger và Canvas.
- **Danh mục Tác phẩm Thống nhất**: Kết nối toàn bộ bộ sưu tập, tượng gỗ, phù điêu, đồ phong thủy vào một danh mục chung.
- **Thanh toán & Khóa kho 15 phút**: Đặt mua mượt mà, hiển thị mã VietQR chuyển khoản và hỗ trợ COD.
- **Tư vấn Chế tác qua Zalo**: Form để lại thông tin và nút kết nối Zalo 1-1 với nghệ nhân.
- **Strapi CMS Tinh gọn**: Quản trị viên dễ dàng thêm mới, sửa giá, tải ảnh 4K, soạn bài viết câu chuyện và xóa sản phẩm.

### 3.2 Giai đoạn 2: Tối ưu Vận hành & Nâng cấp (Tháng 3 trở đi)
- Thu thập phản hồi từ khách hàng và nhà sưu tầm để tinh chỉnh giao diện.
- Bổ sung các bộ sưu tập tác phẩm độc bản mới theo từng mùa.
- Tối ưu hóa chuyển đổi và tốc độ tải trang trên các thiết bị di động phổ thông.
