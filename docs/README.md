# BỘ TÀI LIỆU THIẾT KẾ HỆ THỐNG
## WEBSITE THƯƠNG MẠI ĐIỆN TỬ ĐỒ GỖ THỦ CÔNG MỸ NGHỆ
### Định hướng: Digital Museum × Luxury Art Commerce

---

> **Mã dự án**: `WOOD-SANCTUARY`  
> **Phiên bản**: `2.0.0` (Bản tinh gọn & chuẩn hóa)  
> **Ngày cập nhật**: `19/08/2026`  
> **Ngôn ngữ triển khai**: 100% Tiếng Việt  
> **Công nghệ chủ đạo**: Next.js (Storefront) + Strapi Headless CMS (Quản trị tách biệt) + PostgreSQL + GSAP ScrollTrigger + Vanilla CSS / TailwindCSS  

---

## 📌 TỔNG QUAN HỆ THỐNG TÀI LIỆU

Bộ tài liệu này đặc tả toàn bộ kiến trúc, quy tắc nghiệp vụ, cơ sở dữ liệu, API, giao diện người dùng (UI/UX), trải nghiệm Bảo tàng số tích hợp Trang chủ, và quy trình quản trị nội dung sản phẩm qua Strapi CMS cho website đồ gỗ mỹ nghệ cao cấp.

Hệ thống được thiết kế theo tiêu chí **tinh gọn, tối ưu vận hành, tách biệt hoàn toàn giữa giao diện khách hàng và trang quản trị**:
- **Storefront (Dành cho Khách hàng)**: Trải nghiệm Trang chủ kết hợp Bảo tàng số liền mạch, Danh mục tác phẩm thống nhất (bao gồm Tượng, Phù điêu, Chạm khắc, Bộ sưu tập), Giỏ hàng & Thanh toán đơn giản, Form tư vấn đặt làm riêng qua Zalo.
- **Admin CMS (Dành cho Quản trị viên)**: Hệ thống quản trị Strapi riêng biệt (subdomain hoặc route bảo mật `web/admin`), tập trung cốt lõi vào: Đăng tải & cập nhật sản phẩm (hình ảnh, mô tả, giá cả, danh mục) và Tiếp nhận đơn hàng/thông tin liên hệ. Không phân quyền rườm rà.

Tài liệu được chia thành **4 Nhóm chính** gồm **10 Chuyên đề chi tiết**:

```
docs/
├── README.md (File này)
├── 01_tong_quan_va_nghiep_vu/
│   ├── 01_tong_quan_du_an.md
│   └── 02_quy_tac_nghiep_vu.md
├── 02_kien_truc_va_du_lieu/
│   ├── 03_data_model_erd.md
│   └── 04_api_specification.md
├── 03_giao_dien_va_trai_nghiem/
│   ├── 05_sitemap_va_luong_nguoi_dung.md
│   ├── 06_thiet_ke_ui_ux.md
│   └── 07_museum_experience_animation.md
└── 04_quan_tri_va_ha_tang/
    ├── 08_strapi_cms_spec.md
    ├── 09_bao_mat_va_seo.md
    └── 10_trien_khai_va_roadmap.md
```

---

## 🗂️ MỤC LỤC ĐIỀU HƯỚNG

### 🟦 Nhóm 1: Tổng quan & Quy tắc Nghiệp vụ
* 📄 [01. Tổng quan dự án](01_tong_quan_va_nghiep_vu/01_tong_quan_du_an.md): Giới thiệu, mục tiêu kinh doanh, phạm vi tinh gọn (In-Scope/Out-of-Scope), tập trung 100% tiếng Việt, lược bỏ đa ngôn ngữ và module vận chuyển tự động.
* 📄 [02. Quy tắc nghiệp vụ](01_tong_quan_va_nghiep_vu/02_quy_tac_nghiep_vu.md): Quy tắc quản lý kho độc bản (`UNIQUE`), khóa giữ hàng 15 phút (`Reservation Lock`), đơn giản hóa vòng đời đơn hàng (4 trạng thái tinh gọn), quy trình tư vấn chế tác riêng qua Zalo, bỏ đặt cọc và chính sách đổi trả tĩnh.

### 🟩 Nhóm 2: Kiến trúc & Cơ sở Dữ liệu
* 📄 [03. Mô hình dữ liệu & ERD](02_kien_truc_va_du_lieu/03_data_model_erd.md): Thiết kế cơ sở dữ liệu PostgreSQL chuẩn hóa, liên kết trực tiếp Bộ sưu tập vào Sản phẩm, loại bỏ bảng giao vận và các trường cọc/giấy chứng nhận, cấu trúc bảng đơn giản và nhất quán.
* 📄 [04. Đặc tả API System](02_kien_truc_va_du_lieu/04_api_specification.md): Đặc tả chi tiết 2 luồng cốt lõi: API Quản trị Sản phẩm (Admin CRUD) và API Đơn hàng & Thanh toán (Storefront Checkout, Transaction Lock, Chuyển khoản/COD).

### 🟧 Nhóm 3: Giao diện & Trải nghiệm Người dùng
* 📄 [05. Sitemap & Luồng người dùng](03_giao_dien_va_trai_nghiem/05_sitemap_va_luong_nguoi_dung.md): Cấu trúc cây Sitemap hợp nhất Trang chủ + Bảo tàng số, Danh mục tác phẩm tích hợp bộ sưu tập & danh mục chạm khắc, luồng mua hàng và form kết nối Zalo. Tách biệt hoàn toàn khu vực Admin.
* 📄 [06. Thiết kế UI/UX & Design Tokens](03_giao_dien_va_trai_nghiem/06_thiet_ke_ui_ux.md): Định hướng thẩm mỹ "Luxury Museum", hệ thống màu sắc than trầm & vàng đồng, Typography, UI Component System, Wireframes Trang chủ, Chi tiết tác phẩm (bỏ chứng nhận PDF) và Giỏ hàng tiện lợi.
* 📄 [07. Bảo tàng số & Animation Spec](03_giao_dien_va_trai_nghiem/07_museum_experience_animation.md): Đặc tả kỹ thuật trải nghiệm Bảo tàng số cuộn trang (Scroll-driven GSAP + Canvas) được nhúng trực tiếp trên Trang chủ.
* 📄 [08. Đặc tả Chuyển động Trang chủ Cinematic (Phục dựng Scheme Engine)](03_giao_dien_va_trai_nghiem/08_dac_ta_chuyen_dong_trang_chu_cinematic.md): Tài liệu giải phẫu từng phân đoạn video mẫu (Hero Framed Media, Multi-speed Parallax, Horizontal Stream, 3D Curved Carousel, Artist Roster).

### 🟪 Nhóm 4: Quản trị, Bảo mật & Hạ tầng
* 📄 [08. Strapi CMS Specification](04_quan_tri_va_ha_tang/08_strapi_cms_spec.md): Cấu hình Strapi CMS tinh gọn, tập trung quản lý tài khoản, đăng tải/chỉnh sửa sản phẩm, giá cả, hình ảnh và câu chuyện nghệ nhân. Không phân quyền đa cấp phức tạp.
* 📄 [09. Bảo mật & SEO System](04_quan_tri_va_ha_tang/09_bao_mat_va_seo.md): Bảo vệ độc lập trang Admin CMS, an toàn giao dịch thanh toán và transaction khóa kho, tối ưu hóa SEO tiếng Việt và Core Web Vitals.
* 📄 [10. Hạ tầng Triển khai & Roadmap](04_quan_tri_va_ha_tang/10_trien_khai_va_roadmap.md): Kiến trúc tách biệt Storefront (Next.js) và Backend Admin (Strapi CMS), CI/CD Pipeline và Lộ trình triển khai MVP tinh gọn.

---

## 🚀 HƯỚNG DẪN SỬ DỤNG TÀI LIỆU CHO CÁC ĐỘI NGŨ

1. **Đội ngũ Quản lý Dự án (PM / PO)**: Tham khảo `01_tong_quan_du_an.md`, `02_quy_tac_nghiep_vu.md` và `10_trien_khai_va_roadmap.md`.
2. **Đội ngũ Thiết kế UI/UX**: Tham khảo `05_sitemap_va_luong_nguoi_dung.md`, `06_thiet_ke_ui_ux.md` và `07_museum_experience_animation.md`.
3. **Đội ngũ Lập trình Frontend (Next.js)**: Tham khảo `04_api_specification.md`, `06_thiet_ke_ui_ux.md` và `07_museum_experience_animation.md`.
4. **Đội ngũ Lập trình Backend & Database (Strapi / Node.js / PostgreSQL)**: Tham khảo `02_quy_tac_nghiep_vu.md`, `03_data_model_erd.md`, `04_api_specification.md`, `08_strapi_cms_spec.md` và `09_bao_mat_va_seo.md`.
