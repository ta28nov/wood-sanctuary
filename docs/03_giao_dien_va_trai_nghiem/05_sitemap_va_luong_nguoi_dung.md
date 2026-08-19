# CHUYÊN ĐỀ 05: SITEMAP & LUỒNG NGƯỜI DÙNG (USER FLOWS)
## WEBSITE THƯƠNG MẠI ĐIỆN TỬ ĐỒ GỖ THỦ CÔNG MỸ NGHỆ

---

## 1. CẤU TRÚC SITEMAP CÂY HỆ THỐNG

### 1.1 Storefront (Khu vực Dành cho Khách hàng)
Toàn bộ trải nghiệm công khai của khách hàng được tích hợp liền mạch, dễ dàng tìm kiếm và mua sắm:

```
WOOD SANCTUARY STOREFRONT (/)
├── 🏠 Trang Chủ & Bảo Tàng Số (/)
│   ├── 🌟 Hero Section (Lời chào & Tôn vinh nghệ thuật gỗ)
│   ├── 🏛️ Không Gian Bảo Tàng Số Cuộn Trang (Museum Scroll Showcase)
│   ├── 🏺 Bộ Sưu Tập Tiêu Biểu (Featured Collections)
│   └── 🪵 Tác Phẩm Nổi Bật (Featured Artworks)
├── 🪵 Danh Mục Tác Phẩm (/products)
│   ├── 🔍 Bộ lọc đa năng:
│   │   ├── Theo Bộ sưu tập (/products?collection=...)
│   │   ├── Theo Danh mục (/products?category=tuong-go | phu-dieu | cham-khac)
│   │   ├── Theo Loại gỗ (/products?material=tram-huong | sua-do | trac | mun)
│   │   └── Theo Khoảng giá
│   └── 🎨 Trang Chi Tiết Tác Phẩm (/products/[slug])
│       ├── 📸 Thư viện ảnh 4K & Video xoay chi tiết
│       ├── 📜 Câu chuyện Tác phẩm & Ý nghĩa Phong thủy
│       ├── 📏 Thông số kích thước & Loại gỗ quý
│       └── 🛒 Nút Thêm vào giỏ hàng / Mua ngay & Nút Chat Zalo
├── 📐 Đặt Chế Tác Riêng (/custom-inquiry)
│   └── ✍️ Form gửi thông tin liên hệ / Nút kết nối Zalo trực tiếp với nghệ nhân
├── 🛒 Giỏ Hàng Drawer (Bấm icon giỏ hàng trên Header)
│   └── 💳 Nút "Tiến hành Thanh toán" -> Chuyển sang /checkout
├── 💳 Trang Thanh Toán (/checkout)
│   ├── 1️⃣ Nhập Họ tên, SĐT & Địa chỉ giao hàng
│   ├── 2️⃣ Chọn hình thức: Chuyển khoản VietQR hoặc COD
│   └── 3️⃣ Xác nhận đặt hàng & Màn hình Chuyển khoản (Đếm ngược 15:00 giữ kho)
└── 📄 Trang Thông Tin & Điều Khoản
    ├── 📖 Câu chuyện Thương hiệu (/about)
    └── ❓ Điều khoản & Câu hỏi thường gặp FAQ (/faq-terms)
```

### 1.2 Admin Backoffice (Khu vực Quản trị - Tách biệt hoàn toàn)
Hệ thống quản trị được đặt trên subdomain riêng (`cms.woodsanctuary.art`) hoặc route bảo vệ bí mật (`/admin`), hoàn toàn tách biệt với giao diện khách hàng:

```
ADMIN BACKOFFICE (/admin)
├── 📦 Quản Lý Sản Phẩm
│   ├── ➕ Đăng tải tác phẩm mới (Ảnh, Giá, Mô tả, Loại gỗ, Bộ sưu tập)
│   ├── ✏️ Chỉnh sửa thông tin & Cập nhật giá bán
│   └── 🗑️ Xóa / Ẩn tác phẩm
├── 🏺 Quản Lý Bộ Sưu Tập (Tạo mới, Sắp xếp thứ tự hiển thị)
├── 🛒 Quản Lý Đơn Hàng (Xem danh sách đơn mới, Cập nhật trạng thái PENDING -> PAID -> COMPLETED)
├── 💬 Danh Sách Yêu Cầu Tư Vấn Zalo (Tiếp nhận thông tin khách đặt chế tác riêng)
└── ⚙️ Tài Khoản Quản Trị (Quản lý đăng nhập Admin)
```

---

## 2. SƠ ĐỒ LUỒNG NGƯỜI DÙNG CHÍNH (USER FLOWS)

### 2.1 Luồng 1: Khám phá Trang chủ tích hợp Bảo tàng số

```mermaid
flowchart TD
    A[Khách truy cập Trang Chủ /] --> B[Xem Hero Section chào mừng]
    B --> C[Cuộn chuột Scroll xuống]
    C --> D[Kích hoạt trải nghiệm Bảo tàng số GSAP Canvas]
    D --> E[Dừng tại Cảnh Tác phẩm Nghệ thuật]
    E --> F[Hiển thị bảng thông tin tác phẩm nổi bật]
    F --> G{Khách muốn xem chi tiết?}
    G -- Có --> H[Bấm xem chi tiết -> Chuyển tới /products/slug]
    G -- Không --> I[Tiếp tục cuộn xuống xem Danh mục & Bộ sưu tập]
```

---

### 2.2 Luồng 2: Mua hàng, Giỏ hàng & Thanh toán (Checkout Flow)

```mermaid
flowchart TD
    A[Khách xem Trang Danh Mục / Chi Tiết Tác Phẩm] --> B[Bấm 'Thêm vào giỏ hàng' hoặc 'Mua ngay']
    B --> C[Mở Giỏ hàng Drawer từ góc phải]
    C --> D[Khách bấm nút 'Tiến hành Thanh toán']
    D --> E[Chuyển tới trang /checkout]
    E --> F[Điền Họ tên, SĐT, Địa chỉ & Chọn Phương thức Chuyển khoản / COD]
    F --> G[Bấm 'Hoàn tất Đặt hàng']
    G --> H[Hệ thống khóa giữ kho sản phẩm độc bản 15 phút]
    H --> I[Hiển thị Mã đơn hàng + Mã QR Chuyển khoản VietQR]
    I --> J{Khách cần hỗ trợ tức thì?}
    J -- Có --> K[Bấm nút 'Chat Zalo với CSKH' kèm mã đơn]
    J -- Không --> L[Hoàn tất chuyển khoản -> Admin xác nhận & giao hàng]
```

---

### 2.3 Luồng 3: Đặt Chế Tác Tượng Riêng qua Zalo (Custom Inquiry Flow)

```mermaid
flowchart TD
    A[Khách truy cập trang /custom-inquiry hoặc bấm nút Chế tác riêng] --> B{Khách chọn phương thức liên hệ}
    B -- Chat trực tiếp --> C[Bấm nút 'Chat Zalo ngay' -> Mở Zalo nghệ nhân]
    B -- Để lại thông tin --> D[Điền Form: Tên, SĐT, Yêu cầu loại gỗ & kích thước]
    D --> E[Bấm 'Gửi thông tin tư vấn']
    E --> F[Hệ thống ghi nhận thông tin vào CMS]
    F --> G[Admin / Nghệ nhân kết bạn Zalo và gọi điện tư vấn chi tiết cho khách]
```
